import { useState } from 'react'

interface Props {
  selectedDate: string
  onDateSelect: (date: string) => void
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
]

function pad(n: number) { return String(n).padStart(2, '0') }

export default function Calendar({ selectedDate, onDateSelect }: Props) {
  const today = new Date()
  const minDate = new Date(today)
  minDate.setDate(today.getDate() + 2) // 2 business days min

  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1) }
    else setViewMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1) }
    else setViewMonth(m => m + 1)
  }

  // Disable navigating to past months
  const isPrevDisabled =
    viewYear < today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth <= today.getMonth())

  const isDateSelectable = (day: number) => {
    const date = new Date(viewYear, viewMonth, day)
    const dow = date.getDay()
    if (dow === 0 || dow === 6) return false // weekends
    return date >= minDate
  }

  const formatDate = (day: number) =>
    `${viewYear}-${pad(viewMonth + 1)}-${pad(day)}`

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  return (
    <div className="bg-white rounded-xl border border-navy-100 p-4 shadow-sm select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          disabled={isPrevDisabled}
          className="p-2 rounded-md hover:bg-navy-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous month"
        >
          <svg className="w-4 h-4 text-navy-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <span className="font-semibold text-navy-900 text-sm">
          {MONTHS[viewMonth]} {viewYear}
        </span>

        <button
          onClick={nextMonth}
          className="p-2 rounded-md hover:bg-navy-50 transition-colors"
          aria-label="Next month"
        >
          <svg className="w-4 h-4 text-navy-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map(d => (
          <div key={d} className="text-center text-xs font-medium text-navy-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} />

          const dateStr = formatDate(day)
          const selectable = isDateSelectable(day)
          const isSelected = dateStr === selectedDate
          const isToday =
            day === today.getDate() &&
            viewMonth === today.getMonth() &&
            viewYear === today.getFullYear()

          return (
            <button
              key={day}
              onClick={() => selectable && onDateSelect(dateStr)}
              disabled={!selectable}
              className={`
                relative h-9 w-full rounded-md text-sm font-medium transition-all duration-150
                ${isSelected
                  ? 'bg-gold-500 text-navy-950 shadow-md font-bold'
                  : selectable
                    ? 'hover:bg-navy-50 text-navy-800 cursor-pointer'
                    : 'text-navy-300 cursor-not-allowed'
                }
                ${isToday && !isSelected ? 'ring-1 ring-navy-300' : ''}
              `}
            >
              {day}
              {isToday && (
                <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${isSelected ? 'bg-navy-950' : 'bg-gold-500'}`} />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
