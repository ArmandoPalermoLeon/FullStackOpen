import { useState } from 'react'
import { TaskProvider } from './context/TaskContext'
import { ThemeProvider } from './context/ThemeContext'
import ThemeToggle from './components/ThemeToggle'
import TaskPage from './pages/TaskPage'
import QuotePage from './pages/QuotePage'
import './App.css'

const TABS = [
  { id: 'tasks', label: 'Tasks' },
  { id: 'quotes', label: 'Quote Fetch' },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('tasks')

  return (
    // Multiple providers compose here — each owns a slice of global state
    <ThemeProvider>
      <TaskProvider>
        <div className="app">
          <header className="app-header">
            <h1>React Patterns Demo</h1>
            <ThemeToggle />
          </header>
          <nav className="tab-nav" role="tablist">
            {TABS.map(tab => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
          <main className="app-main">
            {activeTab === 'tasks' && <TaskPage />}
            {activeTab === 'quotes' && <QuotePage />}
          </main>
        </div>
      </TaskProvider>
    </ThemeProvider>
  )
}
