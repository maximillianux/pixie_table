'use client'

import Image from 'next/image'
import { MagnifyingGlass, Broadcast, PlusCircle, Ghost } from '@phosphor-icons/react'
import { useApp } from '@/contexts/AppContext'
import { RESTAURANTS } from '@/lib/data'
import { DIFF_COLOR } from '@/lib/utils'

const PARK_FILTERS = ['All', 'Magic Kingdom', 'EPCOT', 'Hollywood Studios', 'Animal Kingdom', 'Resorts']

export function Restaurants() {
  const { state, setRSearch, setRFilter, watchRestaurant } = useApp()
  const { rSearch, rFilter, searches } = state

  const matchFilter = (park: string) => {
    if (rFilter === 'All') return true
    if (rFilter === 'Resorts') return /Resort|Floridian/.test(park)
    return park === rFilter
  }

  const q = rSearch.trim().toLowerCase()
  const filtered = RESTAURANTS.filter(
    (r) =>
      matchFilter(r.park) &&
      (!q || r.name.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q))
  )

  const isWatching = (id: string) =>
    searches.some((x) => x.rid === id && x.status !== 'paused')

  return (
    <div style={{ animation: 'pmRise 0.4s ease both' }}>
      {/* Search + filters */}
      <div className="flex gap-3 items-center mb-5 flex-wrap">
        <div className="relative flex-1 min-w-[240px] max-w-[340px]">
          <MagnifyingGlass
            weight="regular"
            size={16}
            className="absolute left-[15px] top-1/2 -translate-y-1/2"
            style={{ color: '#9AA7C0' }}
          />
          <input
            value={rSearch}
            onChange={(e) => setRSearch(e.target.value)}
            placeholder="Search restaurants…"
            className="w-full h-11 pl-[42px] pr-4 rounded-[13px] font-nunito text-[14px] outline-none"
            style={{ border: '1px solid #E1E8F7', background: '#fff' }}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {PARK_FILTERS.map((p) => (
            <button
              key={p}
              onClick={() => setRFilter(p)}
              className="cursor-pointer border-none h-[38px] px-[18px] rounded-[11px] font-nunito text-[13.5px] font-[800] transition-all"
              style={{
                background: rFilter === p ? 'linear-gradient(150deg,#2C7BE5,#1C3E90)' : '#fff',
                color: rFilter === p ? '#fff' : '#5A6A86',
                boxShadow: rFilter === p ? '0 6px 14px rgba(28,62,144,.24)' : '0 2px 8px rgba(30,60,130,.06)',
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-[70px]" style={{ color: '#9AA7C0' }}>
          <Ghost weight="regular" size={44} />
          <div className="font-fredoka text-[17px] mt-3">No restaurants match that.</div>
        </div>
      ) : (
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))' }}>
          {filtered.map((r) => {
            const watching = isWatching(r.id)
            return (
              <div
                key={r.id}
                className="flex flex-col rounded-[22px] overflow-hidden transition-all duration-[250ms]"
                style={{
                  background: 'rgba(255,255,255,.92)',
                  backdropFilter: 'blur(4px)',
                  boxShadow: '0 10px 28px rgba(124,90,200,.13)',
                  border: '1.5px solid rgba(181,139,240,.16)',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)'
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow =
                    '0 22px 48px rgba(124,90,200,.26)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLDivElement).style.transform = 'none'
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow =
                    '0 10px 28px rgba(124,90,200,.13)'
                }}
              >
                {/* Photo header */}
                <div className="relative h-[150px] overflow-hidden" style={{ background: r.thumb }}>
                  <Image
                    src={r.img}
                    alt={r.name}
                    fill
                    className="object-cover"
                    sizes="400px"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg,rgba(10,20,60,.15) 0%,transparent 30%,transparent 55%,rgba(10,20,60,.55) 100%)',
                    }}
                  />
                  {/* Restaurant icon top-right */}
                  <div
                    className="absolute top-[14px] right-4 text-white text-[30px] animate-pm-float"
                    style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,.5))' }}
                  >
                    🍽
                  </div>
                  {/* Difficulty pill */}
                  <span
                    className="absolute bottom-[14px] left-4 px-3 py-[5px] rounded-[11px] text-[11px] font-[800] whitespace-nowrap"
                    style={{
                      background: 'rgba(255,255,255,.95)',
                      color: DIFF_COLOR[r.difficulty],
                      boxShadow: '0 4px 12px rgba(0,0,0,.2)',
                    }}
                  >
                    {r.difficulty} to book
                  </span>
                </div>

                {/* Card body */}
                <div className="flex flex-col flex-1 p-[16px_18px_18px]">
                  <div className="font-fredoka font-semibold text-[17px]">{r.name}</div>
                  <div className="text-[12.5px] mt-[2px]" style={{ color: '#8B97AE' }}>
                    {r.park} · {r.price}
                  </div>
                  <div className="text-[13px] leading-[1.5] mt-[10px] flex-1" style={{ color: '#5A6A86' }}>
                    {r.blurb}
                  </div>
                  <button
                    onClick={() => watchRestaurant(r.id)}
                    className="flex items-center justify-center gap-2 mt-[14px] h-11 rounded-[13px] cursor-pointer font-fredoka font-semibold text-[14px] border-none transition-colors"
                    style={
                      watching
                        ? { background: '#EAF2FE', color: '#2C7BE5' }
                        : {
                            background: 'linear-gradient(150deg,#2C7BE5,#1C3E90)',
                            color: '#fff',
                            boxShadow: '0 6px 16px rgba(28,62,144,.24)',
                          }
                    }
                  >
                    {watching ? (
                      <><Broadcast weight="fill" size={15} /> Watching</>
                    ) : (
                      <><PlusCircle weight="fill" size={15} /> Watch this table</>
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
