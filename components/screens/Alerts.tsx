'use client'

import { CheckCircle, Sparkle, Broadcast, MagicWand } from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import { RESTAURANTS } from '@/lib/data'
import type { AlertKind } from '@/lib/types'

const ALERT_META: Record<AlertKind, { Icon: typeof CheckCircle; grad: string }> = {
  booked: { Icon: CheckCircle, grad: 'linear-gradient(150deg,#5FE0A8,#1E9E6A)' },
  found: { Icon: Sparkle, grad: 'linear-gradient(150deg,#F5C33B,#F0B429)' },
  checking: { Icon: Broadcast, grad: 'linear-gradient(150deg,#67A6F5,#2C7BE5)' },
  started: { Icon: MagicWand, grad: 'linear-gradient(150deg,#B58BF0,#7A4DD6)' },
}

export function Alerts() {
  const { state } = useApp()
  const { alerts } = state

  return (
    <div className="max-w-[720px] flex flex-col gap-3" style={{ animation: 'pmRise 0.4s ease both' }}>
      {alerts.map((alert) => {
        const r = RESTAURANTS.find((x) => x.id === alert.rid)
        const meta = ALERT_META[alert.kind] ?? ALERT_META.checking
        const { Icon } = meta

        return (
          <div
            key={alert.id}
            className="bg-white rounded-[18px] p-[16px_18px] flex items-center gap-[15px]"
            style={{
              boxShadow: '0 8px 22px rgba(30,60,130,.07)',
              border: `1px solid ${alert.kind === 'booked' ? '#CDEEDD' : '#EEF2FB'}`,
            }}
          >
            <div
              className="w-[50px] h-[50px] flex-shrink-0 rounded-[14px] flex items-center justify-center text-white"
              style={{ background: meta.grad }}
            >
              <Icon weight="fill" size={24} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="leading-[1.3]">
                <span className="font-fredoka font-semibold text-[16px]">{alert.text}</span>
                {r && (
                  <span className="text-[12px] font-[800] ml-[9px]" style={{ color: '#8B97AE' }}>
                    {r.name}
                  </span>
                )}
              </div>
              <div className="text-[13px] mt-[3px]" style={{ color: '#5A6A86' }}>
                {alert.detail}
              </div>
            </div>
            <div className="text-[12.5px] whitespace-nowrap flex-shrink-0" style={{ color: '#A6B1C8' }}>
              {alert.when}
            </div>
          </div>
        )
      })}

      {alerts.length === 0 && (
        <div className="text-center py-[70px]" style={{ color: '#9AA7C0' }}>
          <Broadcast weight="regular" size={44} />
          <div className="font-fredoka text-[17px] mt-3">No alerts yet — the pixies are watching.</div>
        </div>
      )}
    </div>
  )
}
