'use client'

import { MagicWand, EnvelopeSimpleOpen, Broadcast, ArrowRight } from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'

const STEPS = [
  {
    Icon: MagicWand,
    title: 'Welcome to Pixie Table',
    body: 'We watch My Disney Experience around the clock and grab hard-to-book reservations the moment someone cancels.',
    cta: 'Get started',
    showEmail: false,
    showFreq: false,
  },
  {
    Icon: EnvelopeSimpleOpen,
    title: 'Where should we reach you?',
    body: "When we snag a table we'll send an instant email so you never miss it.",
    cta: 'Continue',
    showEmail: true,
    showFreq: false,
  },
  {
    Icon: Broadcast,
    title: 'How often should we check?',
    body: 'More frequent checks catch cancellations faster. You can change this anytime.',
    cta: 'Start finding tables',
    showEmail: false,
    showFreq: true,
  },
]

const FREQ_OPTIONS = [
  { v: 30 as const, label: 'Relaxed', note: 'every 30 min' },
  { v: 15 as const, label: 'Balanced', note: 'every 15 min' },
  { v: 5 as const, label: 'Turbo', note: 'every 5 min' },
]

export function OnboardingModal() {
  const { state, nextOnboard, skipOnboard, setEmail, setFlag } = useApp()
  const { onboardStep, email, freq } = state
  const step = STEPS[onboardStep]
  const { Icon } = step

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(9,20,52,.62)', backdropFilter: 'blur(6px)' }}
    >
      <div
        className="w-[520px] max-w-full bg-white rounded-[26px] overflow-hidden"
        style={{
          boxShadow: '0 30px 80px rgba(9,20,52,.5)',
          animation: 'pmPop 0.45s ease both',
        }}
      >
        {/* Header */}
        <div
          className="relative h-[150px] flex items-center justify-center overflow-hidden"
          style={{ background: 'linear-gradient(200deg,#0A1B45,#1C3E90)' }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(1.4px 1.4px at 60px 40px,rgba(255,255,255,.7),transparent),
                radial-gradient(1.4px 1.4px at 200px 70px,rgba(255,255,255,.6),transparent),
                radial-gradient(1px 1px at 340px 50px,rgba(255,255,255,.7),transparent),
                radial-gradient(1.6px 1.6px at 420px 100px,rgba(255,255,255,.5),transparent),
                radial-gradient(1px 1px at 120px 110px,rgba(255,255,255,.6),transparent)
              `,
            }}
          />
          <Icon
            weight="fill"
            size={60}
            className="relative"
            style={{
              color: '#F5C33B',
              filter: 'drop-shadow(0 0 12px rgba(245,195,59,.6))',
              animation: 'pmFloat 4s ease-in-out infinite',
            }}
          />
        </div>

        {/* Body */}
        <div className="px-[34px] pb-8 pt-[30px]">
          <div
            className="text-[12px] font-[800] uppercase tracking-[.12em]"
            style={{ color: '#2C7BE5' }}
          >
            Step {onboardStep + 1} of 3
          </div>
          <h2 className="font-fredoka text-[25px] font-semibold mt-2 mb-2">
            {step.title}
          </h2>
          <p className="text-[15px] leading-[1.55]" style={{ color: '#5A6A86' }}>
            {step.body}
          </p>

          {step.showEmail && (
            <div className="mt-5">
              <label className="text-[13px] font-[700]" style={{ color: '#5A6A86' }}>
                Notify me at
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="block w-full mt-[7px] h-[50px] px-4 rounded-[13px] font-nunito text-[15px] outline-none"
                style={{
                  border: '1.5px solid #DCE4F5',
                  background: '#F7F9FF',
                }}
              />
            </div>
          )}

          {step.showFreq && (
            <div className="mt-5 flex gap-[10px]">
              {FREQ_OPTIONS.map((f) => (
                <button
                  key={f.v}
                  onClick={() => setFlag('freq', f.v)}
                  className="flex-1 cursor-pointer text-center px-2 py-[14px] rounded-[15px] font-nunito transition-colors"
                  style={{
                    border: `2px solid ${freq === f.v ? '#2C7BE5' : '#E4EAF6'}`,
                    background: freq === f.v ? '#EAF2FE' : '#fff',
                    color: freq === f.v ? '#1C3E90' : '#5A6A86',
                  }}
                >
                  <div className="font-fredoka text-[18px] font-semibold">{f.label}</div>
                  <div className="text-[11.5px] opacity-80 mt-[2px]">{f.note}</div>
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3 mt-7">
            <button
              onClick={skipOnboard}
              className="border-none bg-transparent cursor-pointer font-nunito font-[700] text-[14px]"
              style={{ color: '#94A2BC' }}
            >
              Skip for now
            </button>
            <div className="flex-1" />
            <button
              onClick={nextOnboard}
              className="flex items-center gap-2 h-12 px-[26px] border-none cursor-pointer rounded-[14px] text-white font-fredoka text-[15px] font-semibold"
              style={{
                background: 'linear-gradient(150deg,#2C7BE5,#1C3E90)',
                boxShadow: '0 8px 20px rgba(28,62,144,.3)',
              }}
            >
              {step.cta} <ArrowRight weight="bold" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
