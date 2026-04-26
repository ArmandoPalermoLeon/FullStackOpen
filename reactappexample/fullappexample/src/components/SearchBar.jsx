// SearchBar is a controlled uncontrolled hybrid:
// the raw value lives in the parent (App) and is passed down;
// debouncing happens in the parent via useDebounce.
export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="task-input search-bar"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder="Search tasks…"
      aria-label="Search tasks"
    />
  )
}
