export const PRIORITY_COLORS = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#22c55e',
}

export function applyFilter(tasks, filter) {
  if (filter === 'active') return tasks.filter(t => !t.done)
  if (filter === 'done') return tasks.filter(t => t.done)
  return tasks
}

export function applySearch(tasks, query) {
  if (!query) return tasks
  const q = query.toLowerCase()
  return tasks.filter(t => t.text.toLowerCase().includes(q))
}
