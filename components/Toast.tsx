'use client'

import { CheckCircle, X } from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'

export function Toast() {
  const { state, dismissToast } = useApp()
  if (!state.toast) return null

  return (
    <div
      className="fixed bottom-7 right-7 z-[60] w-[360px] bg-white rounded-[18px] p-[16px_18px] flex gap-[14px] items-start"
      style={{
        boxShadow: '0 20px 50px rgba(9,20,52,.28)',
        border: '1px solid #EEF2FB',
        animation: 'pmToast 0.4s cubic-bezier(0.2, 0.9, 0.3, 1.2) both',
      }}
    >
      <div
        className="w-11 h-11 flex-shrink-0 rounded-[13px] flex items-center justify-center text-white"
        style={{ background: 'linear-gradient(150deg,#5FE0A8,#2FB37A)' }}
      >
        <CheckCircle weight="fill" size={24} />
      </div>
      <div className="flex-1">
        <div className="font-fredoka font-semibold text-[15px]">{state.toast.title}</div>
        <div className="text-[13px] mt-[2px] leading-[1.4]" style={{ color: '#5A6A86' }}>
          {state.toast.body}
        </div>
      </div>
      <button
        onClick={dismissToast}
        className="border-none bg-transparent cursor-pointer text-[18px] p-0 flex-shrink-0"
        style={{ color: '#B4BFD4' }}
      >
        <X weight="regular" size={18} />
      </button>
    </div>
  )
}
