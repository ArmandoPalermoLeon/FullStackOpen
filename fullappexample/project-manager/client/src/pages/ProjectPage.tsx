import { useState, useEffect, type FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsApi } from '../api/projects';
import { tasksApi } from '../api/tasks';
import { ApiError } from '../api/client';
import type { Project, Task, TaskStatus } from '../types';

const COLUMNS: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'DONE'];
const LABEL: Record<TaskStatus, string> = {
  TODO: 'Todo',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done',
};
const NEXT: Partial<Record<TaskStatus, TaskStatus>> = {
  TODO: 'IN_PROGRESS',
  IN_PROGRESS: 'DONE',
};

export function ProjectPage() {
  const { projectId } = useParams<{ projectId: string }>();

  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!projectId) return;
    Promise.all([projectsApi.get(projectId), tasksApi.list(projectId)])
      .then(([proj, taskList]) => {
        setProject(proj);
        setTasks(taskList);
      })
      .catch((err) => setError(err instanceof ApiError ? err.message : 'Failed to load'))
      .finally(() => setLoading(false));
  }, [projectId]);

  const handleCreateTask = async (e: FormEvent) => {
    e.preventDefault();
    if (!projectId) return;
    setCreating(true);
    try {
      const task = await tasksApi.create(projectId, {
        title: newTitle,
        description: newDesc || undefined,
      });
      setTasks((prev) => [task, ...prev]);
      setNewTitle('');
      setNewDesc('');
      setShowForm(false);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to create task');
    } finally {
      setCreating(false);
    }
  };

  const handleAdvance = async (task: Task) => {
    const nextStatus = NEXT[task.status];
    if (!nextStatus || !projectId) return;
    try {
      const updated = await tasksApi.update(projectId, task.id, { status: nextStatus });
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to update task');
    }
  };

  const handleDelete = async (taskId: string) => {
    if (!projectId || !confirm('Delete this task?')) return;
    try {
      await tasksApi.delete(projectId, taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Failed to delete task');
    }
  };

  if (loading) return <p className="muted page">Loading…</p>;
  if (!project) return <p className="error page">Project not found.</p>;

  const byStatus = (status: TaskStatus) => tasks.filter((t) => t.status === status);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <Link to="/" className="back-link">← Dashboard</Link>
          <h1>{project.name}</h1>
          {project.description && <p className="muted">{project.description}</p>}
        </div>
        {project.stats && (
          <div className="stats-bar">
            {COLUMNS.map((s) => (
              <span key={s} className={`stat stat-${s.toLowerCase()}`}>
                {LABEL[s]}: <strong>{project.stats![s]}</strong>
              </span>
            ))}
          </div>
        )}
      </header>

      {error && <p className="error">{error}</p>}

      <div className="toolbar">
        <button onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Cancel' : '+ New Task'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreateTask} className="inline-form">
          <input
            placeholder="Task title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />
          <input
            placeholder="Description (optional)"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button type="submit" disabled={creating}>
            {creating ? 'Creating…' : 'Create'}
          </button>
        </form>
      )}

      <div className="kanban">
        {COLUMNS.map((status) => (
          <div key={status} className="kanban-col">
            <h3 className={`kanban-heading kanban-${status.toLowerCase()}`}>
              {LABEL[status]}
              <span className="badge">{byStatus(status).length}</span>
            </h3>
            {byStatus(status).map((task) => (
              <div key={task.id} className="task-card">
                <p className="task-title">{task.title}</p>
                {task.description && <p className="muted task-desc">{task.description}</p>}
                {task.assignee && (
                  <p className="muted task-assignee">@ {task.assignee.name}</p>
                )}
                <div className="task-actions">
                  {NEXT[task.status] && (
                    <button className="btn-small" onClick={() => handleAdvance(task)}>
                      → {LABEL[NEXT[task.status]!]}
                    </button>
                  )}
                  <button className="btn-danger btn-small" onClick={() => handleDelete(task.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {byStatus(status).length === 0 && (
              <p className="muted kanban-empty">Empty</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
