'use client'

import { UserCircle, CheckCircle } from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import { Toggle } from '@/components/ui/Toggle'
import type { Frequency } from '@/lib/types'

const FREQ_OPTIONS: { v: Frequency; label: string; note: string }[] = [
  { v: 30, label: 'Relaxed', note: 'every 30 min' },
  { v: 15, label: 'Balanced', note: 'every 15 min' },
  { v: 5, label: 'Turbo', note: 'every 5 min' },
]

export function Settings() {
  const { state, setNotifEmail, setFlag } = useApp()
  const { notifEmail, quietHours, autoDefault, smsBackup, freq } = state

  return (
    <div className="max-w-[680px] flex flex-col gap-[18px]" style={{ animation: 'pmRise 0.4s ease both' }}>
      {/* Connected account */}
      <div className="bg-white rounded-[20px] p-[24px_26px]" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
        <div className="flex items-center gap-[14px]">
          <div
            className="w-11 h-11 flex-shrink-0 rounded-[12px] flex items-center justify-center text-white"
            style={{ background: 'linear-gradient(150deg,#2C7BE5,#1C3E90)' }}
          >
            <UserCircle weight="fill" size={24} />
          </div>
          <div className="flex flex-col gap-[3px]">
            <div className="font-fredoka font-semibold text-[17px] leading-[1.2]">My Disney Experience</div>
            <div className="text-[12.5px] font-[800] leading-[1.2] flex items-center gap-1" style={{ color: '#1E9E6A' }}>
              <CheckCircle weight="fill" size={14} /> Connected as Harper Q.
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-[20px] p-[24px_26px]" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
        <div className="font-fredoka font-semibold text-[16px] mb-4">Notifications</div>
        <label className="text-[13px] font-[800]" style={{ color: '#7C8AA5' }}>Email for alerts</label>
        <input
          type="email"
          value={notifEmail}
          onChange={(e) => setNotifEmail(e.target.value)}
          className="w-full mt-[7px] h-12 px-[15px] rounded-[13px] font-nunito text-[14.5px] outline-none block"
          style={{ border: '1.5px solid #DCE4F5', background: '#F7F9FF' }}
        />
        <div className="flex items-center gap-[14px] mt-[18px]">
          <div className="flex-1">
            <div className="font-[800] text-[14px]">Text me too</div>
            <div className="text-[12.5px]" style={{ color: '#8B97AE' }}>Send an SMS backup when a table is booked.</div>
          </div>
          <Toggle on={smsBackup} onChange={() => setFlag('smsBackup', !smsBackup)} />
        </div>
        <div className="flex items-center gap-[14px] mt-4">
          <div className="flex-1">
            <div className="font-[800] text-[14px]">Quiet hours (11pm–7am)</div>
            <div className="text-[12.5px]" style={{ color: '#8B97AE' }}>Hold non-urgent alerts overnight.</div>
          </div>
          <Toggle on={quietHours} onChange={() => setFlag('quietHours', !quietHours)} />
        </div>
      </div>

      {/* Check frequency */}
      <div className="bg-white rounded-[20px] p-[24px_26px]" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
        <div className="font-fredoka font-semibold text-[16px] mb-1">How often should we check?</div>
        <div className="text-[13px] mb-4" style={{ color: '#8B97AE' }}>More frequent checks catch cancellations faster.</div>
        <div className="flex gap-3">
          {FREQ_OPTIONS.map((f) => (
            <button
              key={f.v}
              onClick={() => setFlag('freq', f.v)}
              className="flex-1 cursor-pointer text-center py-4 px-2 rounded-[15px] font-nunito transition-colors"
              style={{
                border: `2px solid ${freq === f.v ? '#2C7BE5' : '#E7ECF7'}`,
                background: freq === f.v ? '#EAF2FE' : '#fff',
                color: freq === f.v ? '#1C3E90' : '#5A6A86',
              }}
            >
              <div className="font-fredoka text-[18px] font-semibold">{f.label}</div>
              <div className="text-[12px] opacity-85 mt-[2px]">{f.note}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Auto-book default */}
      <div className="bg-white rounded-[20px] p-[24px_26px]" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
        <div className="flex items-center gap-[14px]">
          <div className="flex-1">
            <div className="font-[800] text-[14px]">Auto-book by default</div>
            <div className="text-[12.5px]" style={{ color: '#8B97AE' }}>Pre-select auto-book on every new search.</div>
          </div>
          <Toggle on={autoDefault} onChange={() => setFlag('autoDefault', !autoDefault)} />
        </div>
      </div>
    </div>
  )
}
