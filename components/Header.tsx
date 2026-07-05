'use client'

import { MagicWand } from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import type { Screen } from '@/lib/types'

const PAGE_META: Record<string, [string, string]> = {
  dashboard: ['Good evening, Harper ✨', "Here's what the pixies are watching for you"],
  new: ['Cast a new search', "Tell us where and when — we'll watch for openings"],
  restaurants: ['Browse restaurants', 'Find a hard-to-book table worth watching'],
  detail: ['Search details', 'Live status and history for this watch'],
  alerts: ['Alerts', 'Everything the pixies have found for you'],
  settings: ['Settings', 'Notifications, account, and check frequency'],
}

export function Header() {
  const { state, goNew } = useApp()
  const [title, sub] = PAGE_META[state.screen] ?? PAGE_META.dashboard

  return (
    <header
      className="relative z-[2] flex-shrink-0 h-[76px] px-[34px] flex items-center gap-[18px]"
      style={{
        background: 'rgba(255,255,255,.62)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,.6)',
        boxShadow: '0 2px 20px rgba(124,90,200,.06)',
      }}
    >
      <div className="flex-1">
        <div className="gradient-text-shimmer font-fredoka text-[23px] font-semibold leading-[1.1]">
          {title}
        </div>
        <div className="text-[13px] mt-[1px]" style={{ color: '#7A6A9E' }}>
          {sub}
        </div>
      </div>

      <button
        onClick={goNew}
        className="relative overflow-hidden flex items-center gap-[9px] h-[46px] px-[22px] border-none cursor-pointer rounded-[14px] text-white font-fredoka text-[15px] font-semibold"
        style={{
          background: 'linear-gradient(120deg,#2C7BE5,#7A4DD6,#E85B9E)',
          boxShadow: '0 8px 24px rgba(124,77,214,.4)',
        }}
      >
        <span
          className="absolute top-0 left-0 w-[40%] h-full pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent)',
            animation: 'pmSweep 3.5s ease-in-out infinite',
          }}
        />
        <MagicWand weight="fill" size={16} />
        New search
      </button>

      <div
        className="flex items-center gap-[10px] pl-[18px]"
        style={{ borderLeft: '1px solid #E1E8F7' }}
      >
        <div
          className="w-[42px] h-[42px] rounded-full flex items-center justify-center text-white font-fredoka font-semibold text-[16px]"
          style={{ background: 'linear-gradient(150deg,#E85B9E,#F19A3E)' }}
        >
          HQ
        </div>
      </div>
    </header>
  )
}
