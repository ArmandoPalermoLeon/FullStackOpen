import { useState, useRef, useEffect } from 'react'
import { useTaskContext } from '../context/TaskContext'
import { ACTIONS } from '../reducers/taskReducer'
import { PRIORITY_COLORS } from '../utils/filters'

export default function TaskItem({ task }) {
  const { dispatch } = useTaskContext()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)
  const inputRef = useRef(null) // useRef to imperatively focus the edit input

  // Focus the input whenever we enter edit mode
  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  function commitEdit() {
    const trimmed = draft.trim()
    if (trimmed && trimmed !== task.text) {
      dispatch({ type: ACTIONS.EDIT, payload: { id: task.id, text: trimmed } })
    }
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') {
      setDraft(task.text) // revert draft on escape
      setEditing(false)
    }
  }

  return (
    <li className={`task-item ${task.done ? 'done' : ''}`}>
      <span
        className="priority-dot"
        style={{ background: PRIORITY_COLORS[task.priority] }}
        title={task.priority}
      />
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => dispatch({ type: ACTIONS.TOGGLE, payload: task.id })}
        aria-label={`Mark "${task.text}" as ${task.done ? 'active' : 'done'}`}
      />
      {editing ? (
        <input
          ref={inputRef}
          className="task-edit-input"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span
          className="task-text"
          onDoubleClick={() => setEditing(true)} // double-click event
          title="Double-click to edit"
        >
          {task.text}
        </span>
      )}
      <button
        className="btn btn-danger"
        onClick={() => dispatch({ type: ACTIONS.DELETE, payload: task.id })}
        aria-label={`Delete "${task.text}"`}
      >
        ✕
      </button>
    </li>
  )
}
