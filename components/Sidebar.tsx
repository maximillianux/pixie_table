'use client'

import {
  SquaresFour,
  MagicWand,
  ForkKnife,
  BellRinging,
  GearSix,
  Sparkle,
  Star,
  StarFour,
} from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import type { Screen } from '@/lib/types'

const NAV_ITEMS = [
  { key: 'dashboard' as Screen, label: 'Dashboard', Icon: SquaresFour },
  { key: 'new' as Screen, label: 'New search', Icon: MagicWand },
  { key: 'restaurants' as Screen, label: 'Restaurants', Icon: ForkKnife },
  { key: 'alerts' as Screen, label: 'Alerts', Icon: BellRinging, badge: 2 },
  { key: 'settings' as Screen, label: 'Settings', Icon: GearSix },
]

export function Sidebar() {
  const { state, go, goNew } = useApp()
  const { screen, searches, alerts } = state

  const watching = searches.filter((x) => x.status === 'checking').length
  const totalChecks = searches.reduce((a, x) => a + x.checks, 0)
  const alertBadge = alerts.filter((a) => a.kind === 'booked' || a.kind === 'found').length

  const isActive = (key: string) =>
    screen === key ||
    (key === 'dashboard' && screen === 'detail')

  return (
    <aside
      className="w-[264px] flex-shrink-0 relative overflow-hidden flex flex-col text-[#EAF1FF]"
      style={{
        background:
          'linear-gradient(200deg,#1A0F45 0%,#132A67 45%,#20347F 80%,#3A1D6E 100%)',
      }}
    >
      {/* Starfield */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(1.4px 1.4px at 22px 30px,rgba(255,255,255,.7),transparent),
            radial-gradient(1.4px 1.4px at 120px 80px,rgba(255,255,255,.55),transparent),
            radial-gradient(1px 1px at 190px 40px,rgba(255,255,255,.7),transparent),
            radial-gradient(1.6px 1.6px at 70px 150px,rgba(255,255,255,.5),transparent),
            radial-gradient(1px 1px at 210px 190px,rgba(255,255,255,.6),transparent),
            radial-gradient(1.3px 1.3px at 40px 240px,rgba(255,255,255,.5),transparent),
            radial-gradient(1px 1px at 160px 300px,rgba(255,255,255,.6),transparent)
          `,
        }}
      />

      {/* Color orbs */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: '-70px',
          left: '-40px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(232,91,158,.4),transparent 70%)',
          filter: 'blur(24px)',
        }}
      />
      <div
        className="absolute pointer-events-none"
        style={{
          top: '-40px',
          right: '-50px',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(53,182,240,.35),transparent 70%)',
          filter: 'blur(22px)',
        }}
      />

      {/* Moon */}
      <div
        className="absolute pointer-events-none animate-pm-glow"
        style={{
          top: '36px',
          right: '28px',
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%,#FFF6D6,#F5C33B)',
          boxShadow: '0 0 24px rgba(245,195,59,.7)',
        }}
      />

      {/* Twinkling stars */}
      <Star
        weight="fill"
        size={12}
        className="absolute text-[#8FD3FF]"
        style={{ top: '100px', right: '44px', animation: 'pmTwinkle 3s ease-in-out infinite', filter: 'drop-shadow(0 0 4px rgba(143,211,255,.8))' }}
      />
      <Star
        weight="fill"
        size={9}
        className="absolute text-[#F5A8D0]"
        style={{ top: '210px', left: '30px', animation: 'pmTwinkle 2.4s ease-in-out 0.6s infinite' }}
      />
      <Sparkle
        weight="fill"
        size={14}
        className="absolute text-[#F5C33B]"
        style={{ bottom: '220px', right: '40px', animation: 'pmTwinkle 3.5s ease-in-out 1s infinite' }}
      />
      <StarFour
        weight="fill"
        size={11}
        className="absolute text-[#B58BF0]"
        style={{ top: '300px', right: '60px', animation: 'pmTwinkle 4s ease-in-out 1.6s infinite' }}
      />
      <Sparkle
        weight="fill"
        size={9}
        className="absolute text-[#5FE0A8]"
        style={{ top: '150px', left: '60px', animation: 'pmTwinkle 3.2s ease-in-out 2s infinite' }}
      />

      {/* Brand */}
      <div className="relative flex items-center gap-[11px] px-6 pt-[26px] pb-[18px]">
        <div
          className="w-[42px] h-[42px] rounded-[14px] flex items-center justify-center animate-pm-float flex-shrink-0"
          style={{
            background: 'linear-gradient(150deg,#F5C33B,#F19A3E)',
            boxShadow: '0 6px 18px rgba(245,195,59,.4)',
          }}
        >
          <MagicWand weight="fill" size={22} color="#122A67" />
        </div>
        <div>
          <div className="font-fredoka font-semibold text-[20px] leading-none tracking-[0.2px]">
            Pixie Table
          </div>
          <div
            className="text-[11px] font-[700] uppercase mt-[3px]"
            style={{ color: '#9EB6E8', letterSpacing: '0.14em' }}
          >
            Reservation Magic
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="relative flex-1 flex flex-col gap-1 px-4 py-[14px]">
        {NAV_ITEMS.map(({ key, label, Icon, badge }) => {
          const active = isActive(key)
          return (
            <button
              key={key}
              onClick={() => {
                if (key === 'new') goNew()
                else go(key)
              }}
              className="flex items-center gap-[13px] w-full border-none cursor-pointer text-left h-[46px] px-[15px] rounded-[13px] transition-all duration-[180ms] group"
              style={{
                fontFamily: 'var(--font-nunito)',
                fontSize: '14.5px',
                fontWeight: active ? 800 : 700,
                color: active ? '#0A1B45' : '#C6D6F7',
                background: active
                  ? 'linear-gradient(120deg,#F5C33B,#F0902E)'
                  : 'transparent',
                boxShadow: active ? '0 6px 18px rgba(240,144,46,.4)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  ;(e.currentTarget as HTMLButtonElement).style.background =
                    'rgba(255,255,255,.12)'
                  ;(e.currentTarget as HTMLButtonElement).style.color = '#fff'
                  ;(e.currentTarget as HTMLButtonElement).style.transform =
                    'translateX(3px)'
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  ;(e.currentTarget as HTMLButtonElement).style.background = 'transparent'
                  ;(e.currentTarget as HTMLButtonElement).style.color = '#C6D6F7'
                  ;(e.currentTarget as HTMLButtonElement).style.transform = 'none'
                }
              }}
            >
              <Icon weight="fill" size={19} className="w-[22px] text-center flex-shrink-0" />
              <span className="flex-1 text-left">{label}</span>
              {key === 'alerts' && alertBadge > 0 && (
                <span
                  className="min-w-[20px] h-5 px-[6px] rounded-[10px] text-[11px] font-[800] flex items-center justify-center"
                  style={{ background: '#F5C33B', color: '#122A67' }}
                >
                  {alertBadge}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Watching now card */}
      <div
        className="relative m-4 p-4 rounded-[18px]"
        style={{
          background: 'rgba(255,255,255,.08)',
          border: '1px solid rgba(255,255,255,.12)',
          backdropFilter: 'blur(4px)',
        }}
      >
        <div
          className="flex items-center gap-2 text-[12px] font-[700] uppercase"
          style={{ color: '#9EB6E8', letterSpacing: '0.06em' }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: '#5FE0A8',
              boxShadow: '0 0 8px #5FE0A8',
              animation: 'pmPulse 2s ease-in-out infinite',
            }}
          />
          Watching Now
        </div>
        <div className="font-fredoka text-[26px] font-semibold mt-[6px]">
          {watching} searches
        </div>
        <div className="text-[12.5px] mt-[2px]" style={{ color: '#C6D6F7' }}>
          {totalChecks.toLocaleString()} checks today · 3 snagged
        </div>
      </div>
    </aside>
  )
}
