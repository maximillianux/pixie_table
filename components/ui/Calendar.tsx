'use client'

import { useState } from 'react'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { getCalendarCells, MONTH_NAMES } from '@/lib/utils'

const DOW = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

interface CalendarProps {
  selectedDates: string[]
  onToggle: (iso: string) => void
}

export function Calendar({ selectedDates, onToggle }: CalendarProps) {
  const now = new Date()
  const [calYear, setCalYear] = useState(now.getFullYear())
  const [calMonth, setCalMonth] = useState(now.getMonth())

  const todayYear = now.getFullYear()
  const todayMonth = now.getMonth()
  const todayDay = now.getDate()

  const cells = getCalendarCells(
    calYear,
    calMonth,
    calYear === todayYear && calMonth === todayMonth ? todayDay : 1
  )

  const isCurrentMonth = calYear === todayYear && calMonth === todayMonth

  const prevMonth = () => {
    if (isCurrentMonth) return
    if (calMonth === 0) { setCalYear(y => y - 1); setCalMonth(11) }
    else setCalMonth(m => m - 1)
  }

  const nextMonth = () => {
    if (calMonth === 11) { setCalYear(y => y + 1); setCalMonth(0) }
    else setCalMonth(m => m + 1)
  }

  return (
    <div className="max-w-[380px]">
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={prevMonth}
          disabled={isCurrentMonth}
          className="w-8 h-8 flex items-center justify-center rounded-lg border-none bg-transparent cursor-pointer text-[#9AA7C0] hover:bg-[#F0F3FB] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <CaretLeft weight="bold" size={14} />
        </button>
        <span className="font-fredoka font-semibold text-[15px] text-[#16233F]">
          {MONTH_NAMES[calMonth]} {calYear}
        </span>
        <button
          onClick={nextMonth}
          className="w-8 h-8 flex items-center justify-center rounded-lg border-none bg-transparent cursor-pointer text-[#9AA7C0] hover:bg-[#F0F3FB] transition-colors"
        >
          <CaretRight weight="bold" size={14} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-[5px] mb-[5px]">
        {DOW.map((d, i) => (
          <div key={i} className="text-center text-[11px] font-[800] text-[#A6B1C8]">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-[5px]">
        {cells.map((c) =>
          c.empty ? (
            <div key={c.key} />
          ) : (
            <button
              key={c.key}
              onClick={() => !c.past && onToggle(c.iso)}
              disabled={c.past}
              className="aspect-square rounded-[11px] border-none font-nunito text-[14px] font-[700] transition-all duration-150"
              style={{
                background: selectedDates.includes(c.iso)
                  ? 'linear-gradient(150deg,#2C7BE5,#1C3E90)'
                  : c.past
                  ? 'transparent'
                  : '#F3F6FD',
                color: selectedDates.includes(c.iso)
                  ? '#fff'
                  : c.past
                  ? '#C3CCE0'
                  : '#2A3958',
                fontWeight: selectedDates.includes(c.iso) ? '800' : '700',
                boxShadow: selectedDates.includes(c.iso)
                  ? '0 6px 14px rgba(28,62,144,.3)'
                  : 'none',
                cursor: c.past ? 'default' : 'pointer',
              }}
            >
              {c.day}
            </button>
          )
        )}
      </div>
    </div>
  )
}
