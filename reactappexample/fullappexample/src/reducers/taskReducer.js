export const ACTIONS = {
  ADD: 'ADD',
  TOGGLE: 'TOGGLE',
  DELETE: 'DELETE',
  SET_FILTER: 'SET_FILTER',
  EDIT: 'EDIT',
}

export const initialState = {
  tasks: [
    { id: 1, text: 'Read the React docs', done: false, priority: 'high' },
    { id: 2, text: 'Build a sample app', done: false, priority: 'medium' },
    { id: 3, text: 'Review useReducer', done: true, priority: 'low' },
  ],
  filter: 'all', // 'all' | 'active' | 'done'
}

export function taskReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return {
        ...state,
        tasks: [
          ...state.tasks,
          { id: Date.now(), text: action.payload.text, done: false, priority: action.payload.priority },
        ],
      }
    case ACTIONS.TOGGLE:
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload ? { ...t, done: !t.done } : t
        ),
      }
    case ACTIONS.DELETE:
      return { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) }
    case ACTIONS.EDIT:
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.id ? { ...t, text: action.payload.text } : t
        ),
      }
    case ACTIONS.SET_FILTER:
      return { ...state, filter: action.payload }
    default:
      return state
  }
}
