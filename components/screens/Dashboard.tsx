'use client'

import Image from 'next/image'
import {
  Broadcast,
  CheckCircle,
  Lightning,
  Trophy,
  Sparkle,
  PauseCircle,
  CaretRight,
  CalendarDots,
  Clock,
  Users,
} from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import { RESTAURANTS, GLOW_MAP } from '@/lib/data'
import { timeLabel, ago } from '@/lib/utils'
import type { Search } from '@/lib/types'

const STATUS_META = {
  checking: { label: 'Watching', color: '#2C7BE5', bg: '#EAF2FE', Icon: Broadcast, spin: true },
  found: { label: 'Found!', color: '#B57A00', bg: '#FDF3D6', Icon: Sparkle, spin: false },
  booked: { label: 'Booked', color: '#1E9E6A', bg: '#E4F7EE', Icon: CheckCircle, spin: false },
  paused: { label: 'Paused', color: '#8B97AE', bg: '#EEF1F7', Icon: PauseCircle, spin: false },
}

const STAT_CARDS = [
  {
    label: 'Watching',
    icon: Broadcast,
    grad: 'linear-gradient(150deg,#3FA9F5,#2C7BE5)',
    tint: 'linear-gradient(160deg,#FFFFFF,#EAF4FE)',
    ring: '#CFE4FB',
    glow: 'rgba(44,123,229,.22)',
    getValue: (s: Search[]) => s.filter((x) => x.status === 'checking').length,
    note: 'searches active now',
  },
  {
    label: 'Booked',
    icon: CheckCircle,
    grad: 'linear-gradient(150deg,#5FE0A8,#1E9E6A)',
    tint: 'linear-gradient(160deg,#FFFFFF,#E7F8EF)',
    ring: '#C7EDD8',
    glow: 'rgba(30,158,106,.2)',
    getValue: (s: Search[]) => s.filter((x) => x.status === 'booked').length,
    note: 'tables secured for you',
  },
  {
    label: 'Checks today',
    icon: Lightning,
    grad: 'linear-gradient(150deg,#F5C33B,#F0902E)',
    tint: 'linear-gradient(160deg,#FFFFFF,#FEF5DE)',
    ring: '#F6E4B0',
    glow: 'rgba(240,164,41,.24)',
    getValue: (s: Search[]) => s.reduce((a, x) => a + x.checks, 0),
    format: (v: number) => v.toLocaleString(),
    note: 'availability pings sent',
  },
  {
    label: 'Success rate',
    icon: Trophy,
    grad: 'linear-gradient(150deg,#E85B9E,#B458C4)',
    tint: 'linear-gradient(160deg,#FFFFFF,#FCEBF4)',
    ring: '#F3D3E4',
    glow: 'rgba(232,91,158,.22)',
    getValue: () => '68%',
    note: 'of watches snagged',
  },
]

export function Dashboard() {
  const { state, setDetailId } = useApp()
  const { searches } = state

  return (
    <div style={{ animation: 'pmRise 0.4s ease both' }}>
      {/* Stat row */}
      <div className="grid grid-cols-4 gap-4 mb-[26px]">
        {STAT_CARDS.map((card) => {
          const raw = card.getValue(searches)
          const value =
            typeof raw === 'number' && card.format ? card.format(raw) : String(raw)
          const { icon: Icon } = card
          return (
            <div
              key={card.label}
              className="relative overflow-hidden rounded-[20px] p-[18px_20px]"
              style={{
                background: card.tint,
                border: `1.5px solid ${card.ring}`,
                boxShadow: `0 10px 26px ${card.glow}`,
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-[12.5px] font-[800] uppercase tracking-[.06em]"
                  style={{ color: '#7C7A9E' }}
                >
                  {card.label}
                </span>
                <div
                  className="w-[38px] h-[38px] rounded-[12px] flex items-center justify-center text-white"
                  style={{
                    background: card.grad,
                    boxShadow: `0 6px 14px ${card.glow}`,
                  }}
                >
                  <Icon weight="fill" size={19} />
                </div>
              </div>
              <div className="font-fredoka text-[34px] font-semibold mt-[10px] leading-none">
                {value}
              </div>
              <div className="text-[12.5px] mt-[5px]" style={{ color: '#948FB0' }}>
                {card.note}
              </div>
            </div>
          )
        })}
      </div>

      {/* Section header */}
      <div className="flex items-center justify-between mb-[14px]">
        <div className="gradient-text-pink-purple font-fredoka text-[18px] font-semibold">
          Your active searches
        </div>
        <div className="text-[13px]" style={{ color: '#64748B' }}>
          Auto-checking every {state.freq} min
        </div>
      </div>

      {/* Search cards */}
      <div className="flex flex-col gap-[14px]">
        {searches.map((search) => {
          const r = RESTAURANTS.find((x) => x.id === search.rid)!
          const m = STATUS_META[search.status]
          const { Icon: StatusIcon } = m
          const lastCheckedLabel =
            search.status === 'booked'
              ? 'Confirmed'
              : search.status === 'paused'
              ? 'Paused'
              : 'Checked ' + ago(search.lastChecked)

          return (
            <div
              key={search.id}
              onClick={() => setDetailId(search.id)}
              className="cursor-pointer rounded-[22px] p-[18px_20px] flex items-center gap-[18px] relative overflow-hidden transition-all duration-[250ms] group"
              style={{
                background: 'rgba(255,255,255,.9)',
                backdropFilter: 'blur(4px)',
                boxShadow: '0 10px 28px rgba(124,90,200,.12)',
                border: '1.5px solid rgba(181,139,240,.16)',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'
                ;(e.currentTarget as HTMLDivElement).style.boxShadow =
                  '0 18px 40px rgba(124,90,200,.24)'
                ;(e.currentTarget as HTMLDivElement).style.borderColor =
                  'rgba(232,91,158,.4)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLDivElement).style.transform = 'none'
                ;(e.currentTarget as HTMLDivElement).style.boxShadow =
                  '0 10px 28px rgba(124,90,200,.12)'
                ;(e.currentTarget as HTMLDivElement).style.borderColor =
                  'rgba(181,139,240,.16)'
              }}
            >
              {/* Thumbnail */}
              <div
                className="w-[62px] h-[62px] flex-shrink-0 rounded-[18px] overflow-hidden animate-pm-float"
                style={{
                  background: r.thumb,
                  boxShadow: `0 8px 20px ${GLOW_MAP[search.rid] ?? 'rgba(124,90,200,.4)'}`,
                }}
              >
                <Image
                  src={r.img}
                  alt={r.name}
                  width={62}
                  height={62}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="leading-[1.3]">
                  <span className="font-fredoka text-[17px] font-semibold">{r.name}</span>
                  <span
                    className="text-[11.5px] font-[700] ml-[9px] whitespace-nowrap"
                    style={{ color: '#8B97AE' }}
                  >
                    {r.park}
                  </span>
                </div>
                <div
                  className="flex items-center gap-4 mt-[6px] text-[13px] flex-wrap"
                  style={{ color: '#5A6A86' }}
                >
                  <span>
                    <CalendarDots weight="regular" size={13} className="inline mr-[5px]" style={{ color: '#9AA7C0' }} />
                    {search.dates.join(', ')}
                  </span>
                  <span>
                    <Clock weight="regular" size={13} className="inline mr-[5px]" style={{ color: '#9AA7C0' }} />
                    {timeLabel(search.timeStart, search.timeEnd)}
                  </span>
                  <span>
                    <Users weight="regular" size={13} className="inline mr-[5px]" style={{ color: '#9AA7C0' }} />
                    Party of {search.party}
                  </span>
                </div>
              </div>

              {/* Status */}
              <div className="flex flex-col items-end gap-2">
                <span
                  className="inline-flex items-center gap-[6px] h-7 px-3 rounded-[14px] text-[12.5px] font-[800]"
                  style={{ background: m.bg, color: m.color }}
                >
                  <StatusIcon
                    weight="fill"
                    size={14}
                    style={m.spin ? { animation: 'pmSpin 3s linear infinite' } : {}}
                  />
                  {m.label}
                </span>
                <span className="text-[12px]" style={{ color: '#9AA7C0' }}>
                  {lastCheckedLabel}
                </span>
              </div>

              <CaretRight weight="regular" size={18} style={{ color: '#C3CCE0' }} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
