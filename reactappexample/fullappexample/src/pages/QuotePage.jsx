import { useState } from 'react'
import { useFetch } from '../hooks/useFetch'

const QUOTE_URL = 'https://api.quotable.io/random'

export default function QuotePage() {
  // Changing the URL key forces useFetch to re-fetch (pattern: URL as trigger)
  const [seed, setSeed] = useState(0)
  const { data, loading, error } = useFetch(seed > 0 ? `${QUOTE_URL}?seed=${seed}` : null)

  return (
    <section className="quote-page">
      <h2>Random Quote</h2>
      <p className="hint">Demonstrates <code>useFetch</code> (useEffect + AbortController)</p>
      <button className="btn btn-primary" onClick={() => setSeed(s => s + 1)}>
        {seed === 0 ? 'Fetch a quote' : 'New quote'}
      </button>
      {loading && seed > 0 && <p className="loading">Loading…</p>}
      {error && <p className="error">Error: {error}</p>}
      {data && !loading && (
        <blockquote className="quote">
          <p>"{data.content}"</p>
          <footer>— {data.author}</footer>
        </blockquote>
      )}
    </section>
  )
}
