import { useState } from 'react'
import { useDebounce } from '../hooks/useDebounce'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import FilterBar from '../components/FilterBar'
import SearchBar from '../components/SearchBar'
import StatsBar from '../components/StatsBar'

export default function TaskPage() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 250) // avoids filtering on every keystroke

  return (
    <section className="task-page">
      <TaskForm />
      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} />
        <FilterBar />
      </div>
      <StatsBar />
      <TaskList searchQuery={debouncedQuery} />
    </section>
  )
}
