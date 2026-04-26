import { useState } from 'react'
import { useTaskContext } from '../context/TaskContext'
import { ACTIONS } from '../reducers/taskReducer'

export default function TaskForm() {
  const { dispatch } = useTaskContext()
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')

  function handleSubmit(e) {
    e.preventDefault() // synthetic event — React's SyntheticEvent wrapper
    const trimmed = text.trim()
    if (!trimmed) return
    dispatch({ type: ACTIONS.ADD, payload: { text: trimmed, priority } })
    setText('')
    setPriority('medium')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="task-input"
        value={text}
        onChange={e => setText(e.target.value)} // controlled input
        placeholder="What needs to be done?"
        aria-label="New task"
      />
      <select
        className="priority-select"
        value={priority}
        onChange={e => setPriority(e.target.value)}
        aria-label="Priority"
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button type="submit" className="btn btn-primary" disabled={!text.trim()}>
        Add
      </button>
    </form>
  )
}
