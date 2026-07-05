'use client'

import Image from 'next/image'
import {
  CheckCircle,
  Broadcast,
  PauseCircle,
  Sparkle,
  MagicWand,
  Pause,
  Play,
  Trash,
  CalendarDots,
  Clock,
  Users,
  Lightning,
} from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import { RESTAURANTS } from '@/lib/data'
import { timeLabel, ago } from '@/lib/utils'
import { Toggle } from '@/components/ui/Toggle'

const STATUS_META = {
  checking: { label: 'Watching', color: '#2C7BE5', bg: '#EAF2FE', Icon: Broadcast, spin: true },
  found: { label: 'Found!', color: '#B57A00', bg: '#FDF3D6', Icon: Sparkle, spin: false },
  booked: { label: 'Booked', color: '#1E9E6A', bg: '#E4F7EE', Icon: CheckCircle, spin: false },
  paused: { label: 'Paused', color: '#8B97AE', bg: '#EEF1F7', Icon: PauseCircle, spin: false },
}

export function SearchDetail() {
  const { state, toggleSearchAuto, togglePause, deleteSearch } = useApp()
  const { detailId, searches, freq } = state

  const search = searches.find((x) => x.id === detailId) ?? searches[0]
  if (!search) return null

  const r = RESTAURANTS.find((x) => x.id === search.rid)!
  const m = STATUS_META[search.status]
  const { Icon: StatusIcon } = m

  const heroSub =
    search.status === 'booked'
      ? `Confirmed for ${search.bookedTime} · Conf# ${search.conf}`
      : search.status === 'paused'
      ? 'Watching is paused'
      : `Last checked ${ago(search.lastChecked)} · checking every ${freq} min`

  const log: Array<{ Icon: typeof MagicWand; color: string; text: string; sub: string; when: string }> = []
  if (search.status === 'booked') {
    log.push({
      Icon: CheckCircle,
      color: '#1E9E6A',
      text: `Booked · party of ${search.party}`,
      sub: `${search.dates[0]} at ${search.bookedTime ?? ''} · Conf# ${search.conf ?? ''}`,
      when: '2 hr ago',
    })
  }
  log.push({
    Icon: Broadcast,
    color: '#2C7BE5',
    text: 'Checked availability',
    sub: 'No open tables in your window',
    when: search.status === 'booked' ? '2 hr ago' : ago(search.lastChecked),
  })
  log.push({
    Icon: Broadcast,
    color: '#2C7BE5',
    text: 'Checked availability',
    sub: 'No open tables in your window',
    when: '18 min ago',
  })
  log.push({
    Icon: MagicWand,
    color: '#7A4DD6',
    text: 'Search started',
    sub: `${search.dates.join(', ')} · party of ${search.party}`,
    when: '2 days ago',
  })

  const canTogglePause = search.status === 'checking' || search.status === 'paused'

  return (
    <div className="max-w-[900px]" style={{ animation: 'pmRise 0.4s ease both' }}>
      {/* Hero card */}
      <div className="bg-white rounded-[24px] overflow-hidden mb-[18px]" style={{ boxShadow: '0 12px 34px rgba(30,60,130,.08)', border: '1px solid #EEF2FB' }}>
        <div className="flex items-center gap-[18px] p-[26px_30px]">
          {/* Photo */}
          <div className="w-[70px] h-[70px] rounded-[18px] overflow-hidden flex-shrink-0" style={{ background: r.thumb, boxShadow: '0 8px 20px rgba(124,90,200,.3)' }}>
            <Image src={r.img} alt={r.name} width={70} height={70} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <div className="font-fredoka font-semibold text-[24px]">{r.name}</div>
            <div className="text-[13.5px] mt-[2px]" style={{ color: '#8B97AE' }}>{r.park} · {r.type}</div>
          </div>
          {/* Status chip */}
          <div
            className="flex items-center gap-2 font-fredoka font-semibold text-[18px] px-5 py-[14px] rounded-[16px]"
            style={{ background: m.bg, color: m.color }}
          >
            <StatusIcon
              weight="fill"
              size={20}
              style={m.spin ? { animation: 'pmSpin 3s linear infinite' } : {}}
            />
            {m.label}
          </div>
        </div>
        <div className="px-[30px] pb-[22px] text-[13.5px]" style={{ color: '#5A6A86' }}>{heroSub}</div>

        {/* Stat strip */}
        <div className="grid grid-cols-4" style={{ borderTop: '1px solid #F0F3FB' }}>
          {[
            { label: 'Dates', value: search.dates.join(', ') },
            { label: 'Time', value: timeLabel(search.timeStart, search.timeEnd) },
            { label: 'Party', value: `${search.party} guests` },
            { label: 'Checks', value: search.checks.toLocaleString() },
          ].map((stat, i, arr) => (
            <div
              key={stat.label}
              className="p-[18px_24px]"
              style={{ borderRight: i < arr.length - 1 ? '1px solid #F0F3FB' : 'none' }}
            >
              <div className="text-[11.5px] font-[800] uppercase" style={{ color: '#9AA7C0' }}>{stat.label}</div>
              <div className="font-fredoka font-semibold text-[16px] mt-[5px]">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity + Manage */}
      <div className="grid gap-[18px]" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        {/* Activity */}
        <div className="bg-white rounded-[20px] p-[22px_24px]" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
          <div className="font-fredoka font-semibold text-[16px] mb-4">Activity</div>
          <div className="flex flex-col gap-[2px]">
            {log.map((entry, i) => (
              <div key={i} className="flex gap-[13px] py-[9px]">
                <entry.Icon weight="fill" size={19} style={{ color: entry.color, marginTop: '2px', flexShrink: 0 }} />
                <div className="flex-1">
                  <div className="font-[800] text-[14px]">{entry.text}</div>
                  <div className="text-[12.5px] mt-[1px]" style={{ color: '#8B97AE' }}>{entry.sub}</div>
                </div>
                <div className="text-[12px] whitespace-nowrap" style={{ color: '#A6B1C8' }}>{entry.when}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Manage */}
        <div className="bg-white rounded-[20px] p-[22px_24px] flex flex-col gap-[14px]" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
          <div className="font-fredoka font-semibold text-[16px]">Manage</div>

          {/* Auto-book toggle */}
          <div className="flex items-center gap-3 p-[14px_16px] rounded-[14px]" style={{ background: '#F7F9FF', border: '1px solid #E9EFFA' }}>
            <div className="flex-1">
              <div className="font-[800] text-[14px]">Auto-book</div>
              <div className="text-[12px]" style={{ color: '#8B97AE' }}>Grab it automatically</div>
            </div>
            <Toggle on={search.autoBook} onChange={() => toggleSearchAuto(search.id)} />
          </div>

          {/* Pause/Resume */}
          {canTogglePause && (
            <button
              onClick={() => togglePause(search.id)}
              className="flex items-center justify-center gap-2 h-[46px] rounded-[13px] cursor-pointer font-nunito font-[800] text-[14px] bg-white transition-colors"
              style={{ border: '1.5px solid #DCE4F5', color: '#5A6A86' }}
            >
              {search.status === 'paused' ? (
                <><Play weight="fill" size={16} /> Resume watching</>
              ) : (
                <><Pause weight="fill" size={16} /> Pause watching</>
              )}
            </button>
          )}

          {/* Delete */}
          <button
            onClick={() => deleteSearch(search.id)}
            className="flex items-center justify-center gap-2 h-[46px] rounded-[13px] cursor-pointer font-nunito font-[800] text-[14px] bg-white transition-colors"
            style={{ border: '1.5px solid #F6D5DC', color: '#C4384A' }}
          >
            <Trash weight="fill" size={16} /> Delete search
          </button>
        </div>
      </div>
    </div>
  )
}
