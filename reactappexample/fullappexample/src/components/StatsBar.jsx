import { useMemo } from 'react'
import { useTaskContext } from '../context/TaskContext'

export default function StatsBar() {
  const { state } = useTaskContext()

  const stats = useMemo(() => {
    const total = state.tasks.length
    const done = state.tasks.filter(t => t.done).length
    return { total, done, active: total - done }
  }, [state.tasks])

  return (
    <div className="stats-bar">
      <span>{stats.total} total</span>
      <span>{stats.active} active</span>
      <span>{stats.done} done</span>
    </div>
  )
}
