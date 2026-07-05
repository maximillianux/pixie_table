export type Screen = 'dashboard' | 'new' | 'restaurants' | 'detail' | 'alerts' | 'settings'
export type SearchStatus = 'checking' | 'found' | 'booked' | 'paused'
export type AlertKind = 'booked' | 'found' | 'checking' | 'started'
export type Variant = 'wizard' | 'onepage' | 'quick'
export type MealPeriod = 'Breakfast' | 'Lunch' | 'Dinner' | 'Custom'
export type Frequency = 5 | 15 | 30
export type Difficulty = 'Very Hard' | 'Hard' | 'Medium' | 'Easy'

export interface Restaurant {
  id: string
  name: string
  park: string
  type: string
  cuisine: string
  price: string
  difficulty: Difficulty
  thumb: string
  icon: string
  blurb: string
  img: string
}

export interface Search {
  id: string
  rid: string
  dates: string[]
  timeStart: string
  timeEnd: string
  party: number
  status: SearchStatus
  checks: number
  lastChecked: number
  autoBook: boolean
  bookedTime?: string
  conf?: string
}

export interface Alert {
  id: string
  kind: AlertKind
  rid: string
  text: string
  detail: string
  when: string
}

export interface Form {
  restaurant: string | null
  dates: string[]
  timeStart: string
  timeEnd: string
  party: number
  mealPeriod: MealPeriod
  autoBook: boolean
}

export interface ToastData {
  title: string
  body: string
}
