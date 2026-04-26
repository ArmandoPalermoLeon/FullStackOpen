import { useTaskContext } from '../context/TaskContext'
import { ACTIONS } from '../reducers/taskReducer'

const FILTERS = ['all', 'active', 'done']

export default function FilterBar() {
  const { state, dispatch } = useTaskContext()

  return (
    <div className="filter-bar" role="group" aria-label="Filter tasks">
      {FILTERS.map(f => (
        <button
          key={f}
          className={`btn filter-btn ${state.filter === f ? 'active' : ''}`}
          onClick={() => dispatch({ type: ACTIONS.SET_FILTER, payload: f })}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  )
}
