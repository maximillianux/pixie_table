'use client'

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react'
import type {
  Screen,
  SearchStatus,
  AlertKind,
  Variant,
  MealPeriod,
  Frequency,
  Search,
  Alert,
  Form,
  ToastData,
} from '@/lib/types'
import { RESTAURANTS, INITIAL_SEARCHES, INITIAL_ALERTS } from '@/lib/data'
import { isoToLabel } from '@/lib/utils'

const blankForm = (): Form => ({
  restaurant: null,
  dates: [],
  timeStart: '18:00',
  timeEnd: '20:00',
  party: 4,
  mealPeriod: 'Dinner',
  autoBook: true,
})

interface AppState {
  screen: Screen
  showOnboard: boolean
  onboardStep: number
  email: string
  freq: Frequency
  variant: Variant
  wizStep: number
  form: Form
  detailId: string
  rFilter: string
  rSearch: string
  pickerSearch: string
  toast: ToastData | null
  notifEmail: string
  quietHours: boolean
  autoDefault: boolean
  smsBackup: boolean
  searches: Search[]
  alerts: Alert[]
}

interface AppContextType {
  state: AppState
  go: (screen: Screen) => void
  setVariant: (v: Variant) => void
  wizNext: () => void
  wizBack: () => void
  toggleDate: (iso: string) => void
  setParty: (delta: number) => void
  setMeal: (meal: MealPeriod, ts: string, te: string) => void
  setTimeStart: (v: string) => void
  setTimeEnd: (v: string) => void
  pickRestaurant: (id: string) => void
  watchRestaurant: (id: string) => void
  toggleFormAuto: () => void
  createSearch: () => void
  toggleSearchAuto: (id: string) => void
  togglePause: (id: string) => void
  deleteSearch: (id: string) => void
  setPickerSearch: (v: string) => void
  setRSearch: (v: string) => void
  setRFilter: (v: string) => void
  setNotifEmail: (v: string) => void
  setFlag: (k: keyof AppState, v: unknown) => void
  setEmail: (v: string) => void
  nextOnboard: () => void
  skipOnboard: () => void
  dismissToast: () => void
  goNew: () => void
  quickPick: (id: string) => void
  quickMealPick: (meal: MealPeriod) => void
  setDetailId: (id: string) => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>({
    screen: 'dashboard',
    showOnboard: true,
    onboardStep: 0,
    email: '',
    freq: 15,
    variant: 'wizard',
    wizStep: 0,
    form: blankForm(),
    detailId: 's1',
    rFilter: 'All',
    rSearch: '',
    pickerSearch: '',
    toast: null,
    notifEmail: 'harper.quinn@gmail.com',
    quietHours: true,
    autoDefault: true,
    smsBackup: false,
    searches: INITIAL_SEARCHES,
    alerts: INITIAL_ALERTS,
  })

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const tickTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    tickTimerRef.current = setInterval(() => {
      setState((s) => ({
        ...s,
        searches: s.searches.map((x) =>
          x.status === 'checking'
            ? {
                ...x,
                lastChecked: x.lastChecked + 4,
                checks: x.checks + (Math.random() < 0.5 ? 1 : 0),
              }
            : x
        ),
      }))
    }, 4000)
    return () => {
      if (tickTimerRef.current) clearInterval(tickTimerRef.current)
    }
  }, [])

  const go = useCallback((screen: Screen) => setState((s) => ({ ...s, screen })), [])

  const setVariant = useCallback(
    (variant: Variant) => setState((s) => ({ ...s, variant, wizStep: 0 })),
    []
  )

  const wizNext = useCallback(
    () => setState((s) => ({ ...s, wizStep: Math.min(3, s.wizStep + 1) })),
    []
  )

  const wizBack = useCallback(
    () => setState((s) => ({ ...s, wizStep: Math.max(0, s.wizStep - 1) })),
    []
  )

  const toggleDate = useCallback(
    (iso: string) =>
      setState((s) => {
        const has = s.form.dates.includes(iso)
        return {
          ...s,
          form: {
            ...s.form,
            dates: has
              ? s.form.dates.filter((d) => d !== iso)
              : [...s.form.dates, iso].sort(),
          },
        }
      }),
    []
  )

  const setParty = useCallback(
    (delta: number) =>
      setState((s) => ({
        ...s,
        form: { ...s.form, party: Math.max(1, Math.min(20, s.form.party + delta)) },
      })),
    []
  )

  const setMeal = useCallback(
    (meal: MealPeriod, ts: string, te: string) =>
      setState((s) => ({
        ...s,
        form: { ...s.form, mealPeriod: meal, timeStart: ts, timeEnd: te },
      })),
    []
  )

  const setTimeStart = useCallback(
    (v: string) =>
      setState((s) => ({ ...s, form: { ...s.form, timeStart: v, mealPeriod: 'Custom' } })),
    []
  )

  const setTimeEnd = useCallback(
    (v: string) =>
      setState((s) => ({ ...s, form: { ...s.form, timeEnd: v, mealPeriod: 'Custom' } })),
    []
  )

  const pickRestaurant = useCallback(
    (id: string) => setState((s) => ({ ...s, form: { ...s.form, restaurant: id } })),
    []
  )

  const watchRestaurant = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        screen: 'new',
        variant: 'wizard',
        wizStep: 1,
        form: { ...blankForm(), restaurant: id },
      })),
    []
  )

  const toggleFormAuto = useCallback(
    () =>
      setState((s) => ({ ...s, form: { ...s.form, autoBook: !s.form.autoBook } })),
    []
  )

  const createSearch = useCallback(() => {
    setState((s) => {
      const f = s.form
      if (!f.restaurant || f.dates.length === 0) return s
      const id = 's' + Date.now()
      const search: Search = {
        id,
        rid: f.restaurant,
        dates: f.dates.map((d) => isoToLabel(d)),
        timeStart: f.timeStart,
        timeEnd: f.timeEnd,
        party: f.party,
        status: 'checking',
        checks: 0,
        lastChecked: 0,
        autoBook: f.autoBook,
      }
      const r = RESTAURANTS.find((r) => r.id === f.restaurant)!
      const alert: Alert = {
        id: 'a' + Date.now(),
        kind: 'started',
        rid: f.restaurant,
        text: 'Search started',
        detail: `${search.dates.join(', ')} · ${f.mealPeriod.toLowerCase()} · party of ${f.party}`,
        when: 'just now',
      }
      return {
        ...s,
        searches: [search, ...s.searches],
        alerts: [alert, ...s.alerts],
        screen: 'dashboard',
        toast: {
          title: 'Your search is live! ✨',
          body: `The pixies are now watching ${r.name} for you.`,
        },
        form: blankForm(),
      }
    })

    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => {
      setState((s) => ({ ...s, toast: null }))
    }, 5000)
  }, [])

  const toggleSearchAuto = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        searches: s.searches.map((x) =>
          x.id === id ? { ...x, autoBook: !x.autoBook } : x
        ),
      })),
    []
  )

  const togglePause = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        searches: s.searches.map((x) =>
          x.id === id
            ? {
                ...x,
                status:
                  x.status === 'paused'
                    ? 'checking'
                    : x.status === 'checking'
                    ? 'paused'
                    : x.status,
              }
            : x
        ) as Search[],
      })),
    []
  )

  const deleteSearch = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        searches: s.searches.filter((x) => x.id !== id),
        screen: 'dashboard',
      })),
    []
  )

  const setPickerSearch = useCallback(
    (v: string) => setState((s) => ({ ...s, pickerSearch: v })),
    []
  )

  const setRSearch = useCallback(
    (v: string) => setState((s) => ({ ...s, rSearch: v })),
    []
  )

  const setRFilter = useCallback(
    (v: string) => setState((s) => ({ ...s, rFilter: v })),
    []
  )

  const setNotifEmail = useCallback(
    (v: string) => setState((s) => ({ ...s, notifEmail: v })),
    []
  )

  const setFlag = useCallback(
    (k: keyof AppState, v: unknown) =>
      setState((s) => ({ ...s, [k]: v })),
    []
  )

  const setEmail = useCallback(
    (v: string) => setState((s) => ({ ...s, email: v })),
    []
  )

  const nextOnboard = useCallback(() => {
    setState((s) => {
      if (s.onboardStep >= 2) return { ...s, showOnboard: false }
      return { ...s, onboardStep: s.onboardStep + 1 }
    })
  }, [])

  const skipOnboard = useCallback(
    () => setState((s) => ({ ...s, showOnboard: false })),
    []
  )

  const dismissToast = useCallback(
    () => setState((s) => ({ ...s, toast: null })),
    []
  )

  const goNew = useCallback(
    () =>
      setState((s) => ({
        ...s,
        screen: 'new',
        variant: 'wizard',
        wizStep: 0,
        form: blankForm(),
      })),
    []
  )

  const quickPick = useCallback(
    (id: string) => setState((s) => ({ ...s, form: { ...s.form, restaurant: id } })),
    []
  )

  const quickMealPick = useCallback((meal: MealPeriod) => {
    const map: Record<string, [string, string]> = {
      Breakfast: ['08:00', '10:30'],
      Lunch: ['11:30', '14:00'],
      Dinner: ['17:30', '20:30'],
    }
    const [ts, te] = map[meal] || ['17:30', '20:30']
    setState((s) => ({
      ...s,
      form: { ...s.form, mealPeriod: meal, timeStart: ts, timeEnd: te },
    }))
  }, [])

  const setDetailId = useCallback(
    (id: string) => setState((s) => ({ ...s, detailId: id, screen: 'detail' })),
    []
  )

  return (
    <AppContext.Provider
      value={{
        state,
        go,
        setVariant,
        wizNext,
        wizBack,
        toggleDate,
        setParty,
        setMeal,
        setTimeStart,
        setTimeEnd,
        pickRestaurant,
        watchRestaurant,
        toggleFormAuto,
        createSearch,
        toggleSearchAuto,
        togglePause,
        deleteSearch,
        setPickerSearch,
        setRSearch,
        setRFilter,
        setNotifEmail,
        setFlag,
        setEmail,
        nextOnboard,
        skipOnboard,
        dismissToast,
        goNew,
        quickPick,
        quickMealPick,
        setDetailId,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
