import { useState, useRef, useEffect } from 'react'
import { Search } from 'lucide-react'
import { medicines } from '../data/mockData'

// Autocomplete medicine input. Filters the medicines list live as the
// user types and calls onSelect(name) when an option is chosen.
export default function MedicineSearch({ value, onChange, onSelect }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  // Case-insensitive filter; hide dropdown when input is empty.
  const matches = value
    ? medicines.filter((m) => m.toLowerCase().includes(value.toLowerCase()))
    : []

  // Close dropdown on outside click.
  useEffect(() => {
    function handler(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div className="relative" ref={wrapRef}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        <input
          className="cf-input pl-9"
          placeholder="Search medicine..."
          value={value}
          onChange={(e) => {
            onChange(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
        />
      </div>

      {/* Live results dropdown */}
      {open && matches.length > 0 && (
        <ul className="cf-scroll absolute z-20 mt-1 max-h-52 w-full overflow-auto rounded-lg
                       border border-gray-200 bg-white py-1 shadow-lg">
          {matches.map((m) => (
            <li key={m}>
              <button
                type="button"
                onClick={() => {
                  onSelect(m)
                  setOpen(false)
                }}
                className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm
                           text-[#1E293B] hover:bg-[#CCFBF1]"
              >
                <Search size={14} className="text-gray-400" />
                {m}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
