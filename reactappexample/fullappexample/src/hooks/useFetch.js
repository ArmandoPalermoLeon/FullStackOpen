import { useState, useEffect, useRef } from 'react'

// Generic fetch hook with abort-on-unmount and loading/error state
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // useRef keeps the controller stable across re-renders without triggering one
  const controllerRef = useRef(null)

  useEffect(() => {
    if (!url) return
    controllerRef.current = new AbortController()

    setLoading(true)
    setError(null)

    fetch(url, { signal: controllerRef.current.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then(setData)
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message)
      })
      .finally(() => setLoading(false))

    return () => controllerRef.current.abort()
  }, [url])

  return { data, loading, error }
}
