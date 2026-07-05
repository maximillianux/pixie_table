'use client'

interface ToggleProps {
  on: boolean
  onChange: () => void
}

export function Toggle({ on, onChange }: ToggleProps) {
  return (
    <button
      onClick={onChange}
      aria-pressed={on}
      className="relative flex-shrink-0 w-12 h-7 rounded-full border-none cursor-pointer transition-colors duration-200 outline-none"
      style={{ background: on ? '#2C7BE5' : '#CBD5E8' }}
    >
      <span
        className="absolute top-[3px] w-[22px] h-[22px] rounded-full bg-white transition-all duration-200"
        style={{
          left: on ? '23px' : '3px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
        }}
      />
    </button>
  )
}
