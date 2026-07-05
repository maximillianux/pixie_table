'use client'

import Image from 'next/image'
import {
  MagicWand,
  Lightning,
  ForkKnife,
  CalendarDots,
  Clock,
  MagnifyingGlass,
  ArrowLeft,
  ArrowRight,
  Check,
  Egg,
  Hamburger,
  Wine,
  Steps,
  ListChecks,
} from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import { RESTAURANTS } from '@/lib/data'
import { DIFF_COLOR, timeLabel } from '@/lib/utils'
import { Calendar } from '@/components/ui/Calendar'
import { Toggle } from '@/components/ui/Toggle'
import type { MealPeriod } from '@/lib/types'

const VARIANT_TABS = [
  { v: 'wizard' as const, label: 'Step-by-step', Icon: Steps },
  { v: 'onepage' as const, label: 'All on one page', Icon: ListChecks },
  { v: 'quick' as const, label: 'Quick add', Icon: Lightning },
]

const WIZ_STEPS = ['Restaurant', 'Dates', 'Time & party', 'Review']

const MEAL_PERIODS: { m: MealPeriod; ts: string; te: string; Icon: typeof Egg }[] = [
  { m: 'Breakfast', ts: '08:00', te: '10:30', Icon: Egg },
  { m: 'Lunch', ts: '11:30', te: '14:00', Icon: Hamburger },
  { m: 'Dinner', ts: '17:30', te: '20:30', Icon: Wine },
]

const TIME_OPTS = [
  '08:00','08:30','09:00','09:30','10:00','11:00','11:30','12:00','12:30',
  '13:00','13:30','14:00','15:00','15:30','16:00','16:30','17:00','17:30',
  '18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30',
]

function fmtTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  const ap = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return (m ? `${h12}:${String(m).padStart(2, '0')}` : `${h12}:00`) + ' ' + ap
}

function RestaurantPicker({ compact = false }: { compact?: boolean }) {
  const { state, pickRestaurant, setPickerSearch } = useApp()
  const { form, pickerSearch } = state
  const pq = pickerSearch.trim().toLowerCase()
  const filtered = RESTAURANTS.filter(
    (r) =>
      !pq ||
      r.name.toLowerCase().includes(pq) ||
      r.park.toLowerCase().includes(pq) ||
      r.cuisine.toLowerCase().includes(pq)
  )

  return (
    <>
      <div className="relative mb-3">
        <MagnifyingGlass
          weight="regular"
          size={16}
          className="absolute left-[15px] top-1/2 -translate-y-1/2"
          style={{ color: '#B58BF0' }}
        />
        <input
          value={pickerSearch}
          onChange={(e) => setPickerSearch(e.target.value)}
          placeholder="Search by name, park, or cuisine…"
          className="w-full h-[46px] pl-[42px] pr-4 rounded-[13px] font-nunito text-[14.5px] outline-none"
          style={{ border: '1.5px solid #E4DCF5', background: '#FBF9FF' }}
        />
      </div>
      {filtered.length === 0 ? (
        <div className="text-center py-9" style={{ color: '#B0A9C8' }}>
          <div className="font-fredoka text-[15px] mt-2">No restaurants match that search.</div>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 gap-3 overflow-y-auto pr-1"
          style={{ maxHeight: compact ? '230px' : '320px' }}
        >
          {filtered.map((r) => (
            <button
              key={r.id}
              onClick={() => pickRestaurant(r.id)}
              className="text-left cursor-pointer rounded-[16px] p-[14px] flex gap-[13px] items-center transition-colors"
              style={{
                border: `2px solid ${form.restaurant === r.id ? '#2C7BE5' : '#EDF1FB'}`,
                background: form.restaurant === r.id ? '#F5F9FF' : '#fff',
              }}
            >
              <div
                className={`${compact ? 'w-10 h-10' : 'w-12 h-12'} flex-shrink-0 rounded-[13px] overflow-hidden`}
                style={{ background: r.thumb }}
              >
                <Image src={r.img} alt={r.name} width={48} height={48} className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <div className="font-fredoka font-semibold text-[14px] truncate">{r.name}</div>
                <div className="text-[12px] mt-[2px]" style={{ color: '#8B97AE' }}>{r.park}</div>
                <div className="text-[11px] font-[800] mt-1" style={{ color: DIFF_COLOR[r.difficulty] }}>
                  {r.difficulty} to book
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </>
  )
}

function TimePartyPanel() {
  const { state, setMeal, setTimeStart, setTimeEnd, setParty, toggleFormAuto } = useApp()
  const { form } = state

  return (
    <>
      <div className="flex gap-3 mb-5">
        {MEAL_PERIODS.map(({ m, ts, te, Icon }) => (
          <button
            key={m}
            onClick={() => setMeal(m, ts, te)}
            className="flex-1 flex flex-col items-center gap-[5px] cursor-pointer py-[14px] px-[6px] rounded-[15px] font-nunito font-[800] text-[13.5px] transition-colors"
            style={{
              border: `2px solid ${form.mealPeriod === m ? '#2C7BE5' : '#E7ECF7'}`,
              background: form.mealPeriod === m ? '#EAF2FE' : '#fff',
              color: form.mealPeriod === m ? '#1C3E90' : '#5A6A86',
            }}
          >
            <Icon weight="fill" size={20} />
            {m}
          </button>
        ))}
      </div>
      <div className="flex gap-[14px] items-end flex-wrap mb-6">
        {([
          { label: 'From', val: form.timeStart, set: setTimeStart },
          { label: 'Until', val: form.timeEnd, set: setTimeEnd },
        ] as const).map(({ label, val, set }) => (
          <div key={label}>
            <label className="text-[12.5px] font-[800]" style={{ color: '#7C8AA5' }}>{label}</label>
            <select
              value={val}
              onChange={(e) => set(e.target.value)}
              className="block mt-[6px] h-12 px-[14px] rounded-[13px] font-nunito text-[14.5px] font-[700] outline-none min-w-[130px]"
              style={{ border: '1.5px solid #DCE4F5', background: '#F7F9FF' }}
            >
              {TIME_OPTS.map((t) => (<option key={t} value={t}>{fmtTime(t)}</option>))}
            </select>
          </div>
        ))}
        <div>
          <label className="text-[12.5px] font-[800]" style={{ color: '#7C8AA5' }}>Party size</label>
          <div
            className="flex items-center mt-[6px] h-12 rounded-[13px] overflow-hidden"
            style={{ border: '1.5px solid #DCE4F5', background: '#F7F9FF' }}
          >
            <button onClick={() => setParty(-1)} className="w-11 h-full border-none bg-transparent cursor-pointer text-[#2C7BE5] text-[20px]">−</button>
            <div className="w-11 text-center font-fredoka font-semibold text-[18px]">{form.party}</div>
            <button onClick={() => setParty(1)} className="w-11 h-full border-none bg-transparent cursor-pointer text-[#2C7BE5] text-[20px]">+</button>
          </div>
        </div>
      </div>
      <div
        className="flex items-center gap-[14px] p-[16px_18px] rounded-[16px]"
        style={{ background: '#F5F9FF', border: '1px solid #E4EDFB' }}
      >
        <div
          className="w-10 h-10 rounded-[11px] flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(150deg,#F5C33B,#F0B429)', color: '#122A67' }}
        >
          <Lightning weight="fill" size={20} />
        </div>
        <div className="flex-1">
          <div className="font-fredoka font-semibold text-[15px]">Auto-book the moment we find it</div>
          <div className="text-[12.5px]" style={{ color: '#7C8AA5' }}>
            We'll grab the table instantly, then email you the confirmation.
          </div>
        </div>
        <Toggle on={form.autoBook} onChange={toggleFormAuto} />
      </div>
    </>
  )
}

function WizardForm() {
  const { state, wizNext, wizBack, createSearch, toggleDate } = useApp()
  const { wizStep, form } = state
  const pickedR = form.restaurant ? RESTAURANTS.find((r) => r.id === form.restaurant) : null
  const canNext = [!!form.restaurant, form.dates.length > 0, true, true][wizStep]

  return (
    <div className="bg-white rounded-[24px] overflow-hidden" style={{ boxShadow: '0 12px 34px rgba(30,60,130,.08)', border: '1px solid #EEF2FB' }}>
      {/* Step indicator */}
      <div className="flex items-center gap-[10px] px-[30px] py-6" style={{ borderBottom: '1px solid #F0F3FB' }}>
        {WIZ_STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-[10px]">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-fredoka font-semibold text-[14px] flex-shrink-0"
              style={{
                background: i <= wizStep ? 'linear-gradient(150deg,#2C7BE5,#1C3E90)' : '#E7ECF7',
                color: i <= wizStep ? '#fff' : '#9AA7C0',
              }}
            >
              {i < wizStep ? <Check weight="bold" size={14} /> : i + 1}
            </div>
            <span className="text-[12.5px] font-[800] whitespace-nowrap" style={{ color: i <= wizStep ? '#1C3E90' : '#9AA7C0' }}>
              {label}
            </span>
            {i < WIZ_STEPS.length - 1 && (
              <div className="h-[3px] rounded-[2px]" style={{ background: i < wizStep ? '#2C7BE5' : '#E7ECF7', width: '32px' }} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="px-[30px] py-7 min-h-[340px]">
        {wizStep === 0 && (
          <>
            <div className="font-fredoka text-[19px] font-semibold mb-[14px]">Which restaurant should we watch?</div>
            <RestaurantPicker />
          </>
        )}
        {wizStep === 1 && (
          <>
            <div className="font-fredoka text-[19px] font-semibold mb-1">Pick your dates</div>
            <div className="text-[13.5px] mb-[18px]" style={{ color: '#7C8AA5' }}>
              Tap every date that works — we'll watch them all.
            </div>
            <Calendar selectedDates={form.dates} onToggle={toggleDate} />
          </>
        )}
        {wizStep === 2 && (
          <>
            <div className="font-fredoka text-[19px] font-semibold mb-4">What time & how many guests?</div>
            <TimePartyPanel />
          </>
        )}
        {wizStep === 3 && (
          <>
            <div className="font-fredoka text-[19px] font-semibold mb-4">Ready to start watching?</div>
            <div className="rounded-[18px] overflow-hidden" style={{ border: '1px solid #EDF1FB' }}>
              <div className="flex items-center gap-[14px] p-[18px_20px]" style={{ background: '#F7F9FF' }}>
                <div
                  className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center text-white flex-shrink-0"
                  style={{ background: pickedR?.thumb ?? '#CBD5E8' }}
                >
                  <ForkKnife weight="fill" size={24} />
                </div>
                <div>
                  <div className="font-fredoka font-semibold text-[17px]">{pickedR?.name ?? 'Pick a restaurant'}</div>
                  <div className="text-[13px]" style={{ color: '#8B97AE' }}>{pickedR?.park ?? ''}</div>
                </div>
              </div>
              <div className="px-5">
                {[
                  { Icon: CalendarDots, key: 'Dates', val: form.dates.length ? form.dates.join(', ') : 'No dates yet', color: undefined },
                  { Icon: Clock, key: 'Time window', val: timeLabel(form.timeStart, form.timeEnd), color: undefined },
                  { Icon: null, key: 'Party size', val: `${form.party} guests`, color: undefined },
                  { Icon: Lightning, key: 'Auto-book', val: form.autoBook ? 'On — book automatically' : 'Off — just notify me', color: form.autoBook ? '#1E9E6A' : '#8B97AE' },
                ].map((row, i, arr) => (
                  <div
                    key={row.key}
                    className="flex justify-between py-[13px]"
                    style={{ borderBottom: i < arr.length - 1 ? '1px solid #F0F3FB' : 'none' }}
                  >
                    <span className="flex items-center gap-2 font-[700] text-[13.5px]" style={{ color: '#7C8AA5' }}>
                      {row.Icon && <row.Icon weight="regular" size={14} />}
                      {row.key}
                    </span>
                    <span className="font-[800] text-[13.5px]" style={{ color: row.color }}>
                      {row.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center px-[30px] py-5" style={{ borderTop: '1px solid #F0F3FB' }}>
        {wizStep > 0 ? (
          <button
            onClick={wizBack}
            className="flex items-center gap-2 h-[46px] px-5 rounded-[13px] cursor-pointer font-nunito font-[800] text-[14px]"
            style={{ border: '1.5px solid #DCE4F5', background: '#fff', color: '#5A6A86' }}
          >
            <ArrowLeft weight="bold" size={14} /> Back
          </button>
        ) : <div />}
        <div className="flex-1" />
        {wizStep < 3 ? (
          <button
            onClick={wizNext}
            disabled={!canNext}
            className="flex items-center gap-2 h-[46px] px-6 rounded-[13px] border-none font-fredoka font-semibold text-[15px] text-white"
            style={{
              background: canNext ? 'linear-gradient(150deg,#2C7BE5,#1C3E90)' : '#B9C4DC',
              cursor: canNext ? 'pointer' : 'not-allowed',
              boxShadow: canNext ? '0 8px 20px rgba(28,62,144,.28)' : 'none',
            }}
          >
            Continue <ArrowRight weight="bold" size={14} />
          </button>
        ) : (
          <button
            onClick={createSearch}
            disabled={!form.restaurant || form.dates.length === 0}
            className="flex items-center gap-2 h-12 px-[26px] rounded-[14px] border-none cursor-pointer font-fredoka font-semibold text-[15px]"
            style={{ background: 'linear-gradient(150deg,#F5C33B,#F0A429)', boxShadow: '0 8px 20px rgba(240,164,41,.4)', color: '#3A2600' }}
          >
            <MagicWand weight="fill" size={16} /> Start watching
          </button>
        )}
      </div>
    </div>
  )
}

function OnePageForm() {
  const { state, toggleFormAuto, createSearch, toggleDate } = useApp()
  const { form } = state

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-[20px] p-[22px_24px]" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
        <div className="font-fredoka font-semibold text-[16px] mb-[14px] flex items-center gap-2">
          <ForkKnife weight="fill" size={16} style={{ color: '#2C7BE5' }} /> Restaurant
        </div>
        <RestaurantPicker compact />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-[20px] p-[22px_24px]" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
          <div className="font-fredoka font-semibold text-[16px] mb-[14px] flex items-center gap-2">
            <CalendarDots weight="fill" size={16} style={{ color: '#2C7BE5' }} /> Dates
          </div>
          <Calendar selectedDates={form.dates} onToggle={toggleDate} />
        </div>
        <div className="bg-white rounded-[20px] p-[22px_24px] flex flex-col" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
          <div className="font-fredoka font-semibold text-[16px] mb-[14px] flex items-center gap-2">
            <Clock weight="fill" size={16} style={{ color: '#2C7BE5' }} /> Time & party
          </div>
          <TimePartyPanel />
        </div>
      </div>
      <div className="bg-white rounded-[20px] p-[18px_24px] flex items-center gap-4" style={{ boxShadow: '0 8px 22px rgba(30,60,130,.07)', border: '1px solid #EEF2FB' }}>
        <div className="w-10 h-10 rounded-[11px] flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(150deg,#F5C33B,#F0B429)', color: '#122A67' }}>
          <Lightning weight="fill" size={20} />
        </div>
        <div className="flex-1">
          <div className="font-fredoka font-semibold text-[15px]">Auto-book instantly</div>
          <div className="text-[12.5px]" style={{ color: '#7C8AA5' }}>Grab it the moment it appears, then email the confirmation.</div>
        </div>
        <Toggle on={form.autoBook} onChange={toggleFormAuto} />
        <button
          onClick={createSearch}
          disabled={!form.restaurant || form.dates.length === 0}
          className="flex items-center gap-2 h-12 px-[26px] rounded-[14px] border-none cursor-pointer font-fredoka font-semibold text-[15px]"
          style={{ background: 'linear-gradient(150deg,#F5C33B,#F0A429)', boxShadow: '0 8px 20px rgba(240,164,41,.4)', color: '#3A2600' }}
        >
          <MagicWand weight="fill" size={16} /> Start watching
        </button>
      </div>
    </div>
  )
}

function QuickAddForm() {
  const { state, quickPick, quickMealPick, setParty, createSearch, toggleDate } = useApp()
  const { form } = state

  return (
    <div className="bg-white rounded-[24px] p-[36px_40px]" style={{ boxShadow: '0 12px 34px rgba(30,60,130,.08)', border: '1px solid #EEF2FB' }}>
      <div className="flex items-center gap-[10px] mb-[22px]">
        <Lightning weight="fill" size={24} style={{ color: '#F0B429' }} />
        <span className="font-fredoka font-semibold text-[19px]">Quick add a watch</span>
      </div>
      <div className="text-[22px] leading-[2.2]" style={{ color: '#2A3958', fontWeight: 700 }}>
        Watch{' '}
        <select
          value={form.restaurant ?? ''}
          onChange={(e) => quickPick(e.target.value)}
          className="font-fredoka font-semibold text-[20px] rounded-[8px] px-[10px] py-[2px] mx-1 cursor-pointer outline-none"
          style={{ color: '#1C3E90', border: 'none', borderBottom: '3px solid #F5C33B', background: '#F7F9FF' }}
        >
          <option value="">a restaurant…</option>
          {RESTAURANTS.map((r) => (<option key={r.id} value={r.id}>{r.name}</option>))}
        </select>
        {' '}for a table of{' '}
        <span className="inline-flex items-center align-middle h-10 rounded-[11px] mx-1" style={{ border: '2px solid #DCE4F5', background: '#F7F9FF' }}>
          <button onClick={() => setParty(-1)} className="w-[34px] h-full border-none bg-transparent cursor-pointer text-[#2C7BE5] text-[16px]">−</button>
          <span className="w-[30px] text-center font-fredoka font-semibold text-[18px]" style={{ color: '#1C3E90' }}>{form.party}</span>
          <button onClick={() => setParty(1)} className="w-[34px] h-full border-none bg-transparent cursor-pointer text-[#2C7BE5] text-[16px]">+</button>
        </span>
        {' '}during{' '}
        <select
          value={form.mealPeriod === 'Custom' ? 'Dinner' : form.mealPeriod}
          onChange={(e) => quickMealPick(e.target.value as 'Breakfast' | 'Lunch' | 'Dinner')}
          className="font-fredoka font-semibold text-[20px] rounded-[8px] px-[10px] py-[2px] mx-1 cursor-pointer outline-none"
          style={{ color: '#1C3E90', border: 'none', borderBottom: '3px solid #F5C33B', background: '#F7F9FF' }}
        >
          <option value="Breakfast">breakfast</option>
          <option value="Lunch">lunch</option>
          <option value="Dinner">dinner</option>
        </select>
      </div>
      <div className="text-[14px] font-[800] mt-6 mb-3" style={{ color: '#7C8AA5' }}>On which dates?</div>
      <Calendar selectedDates={form.dates} onToggle={toggleDate} />
      <button
        onClick={createSearch}
        disabled={!form.restaurant || form.dates.length === 0}
        className="flex items-center gap-2 h-12 px-[26px] rounded-[14px] border-none cursor-pointer font-fredoka font-semibold text-[15px] mt-7"
        style={{ background: 'linear-gradient(150deg,#F5C33B,#F0A429)', boxShadow: '0 8px 20px rgba(240,164,41,.4)', color: '#3A2600' }}
      >
        <MagicWand weight="fill" size={16} /> Start watching
      </button>
    </div>
  )
}

export function NewSearch() {
  const { state, setVariant } = useApp()
  const { variant } = state

  return (
    <div className="max-w-[860px] mx-auto" style={{ animation: 'pmRise 0.4s ease both' }}>
      <div className="inline-flex gap-1 p-[5px] rounded-[15px] mb-[26px]" style={{ background: '#E7ECF7' }}>
        {VARIANT_TABS.map(({ v, label, Icon }) => (
          <button
            key={v}
            onClick={() => setVariant(v)}
            className="flex items-center gap-2 cursor-pointer border-none h-10 px-4 rounded-[11px] font-nunito text-[13.5px] font-[800] transition-all"
            style={{
              background: variant === v ? '#fff' : 'transparent',
              color: variant === v ? '#1C3E90' : '#7C8AA5',
              boxShadow: variant === v ? '0 3px 10px rgba(30,60,130,.12)' : 'none',
            }}
          >
            <Icon weight="fill" size={15} /> {label}
          </button>
        ))}
      </div>
      {variant === 'wizard' && <WizardForm />}
      {variant === 'onepage' && <OnePageForm />}
      {variant === 'quick' && <QuickAddForm />}
    </div>
  )
}
