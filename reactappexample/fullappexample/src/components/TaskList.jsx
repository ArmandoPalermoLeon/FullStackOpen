import { useMemo } from 'react'
import { useTaskContext } from '../context/TaskContext'
import { applyFilter, applySearch } from '../utils/filters'
import TaskItem from './TaskItem'

// searchQuery is drilled down as a prop (shows prop drilling vs context tradeoff)
export default function TaskList({ searchQuery }) {
  const { state } = useTaskContext()

  // useMemo avoids re-running filter+search on every render if inputs haven't changed
  const visible = useMemo(
    () => applySearch(applyFilter(state.tasks, state.filter), searchQuery),
    [state.tasks, state.filter, searchQuery]
  )

  if (visible.length === 0) {
    return <p className="empty-state">No tasks match your criteria.</p>
  }

  return (
    <ul className="task-list">
      {visible.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
