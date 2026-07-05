export function timeLabel(start: string, end: string): string {
  const fmt = (t: string) => {
    const [h, m] = t.split(':').map(Number)
    const ap = h >= 12 ? 'PM' : 'AM'
    const h12 = h % 12 || 12
    return m ? `${h12}:${String(m).padStart(2, '0')} ${ap}` : `${h12} ${ap}`
  }
  return `${fmt(start)} – ${fmt(end)}`
}

export function ago(sec: number): string {
  if (sec < 30) return 'just now'
  if (sec < 90) return '1 min ago'
  if (sec < 3600) return Math.round(sec / 60) + ' min ago'
  return Math.round(sec / 3600) + ' hr ago'
}

export function isoToLabel(iso: string): string {
  const [, m, d] = iso.split('-').map(Number)
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return months[m - 1] + ' ' + d
}

export const DIFF_COLOR: Record<string, string> = {
  'Very Hard': '#C4384A',
  'Hard': '#E08A2B',
  'Medium': '#2C7BE5',
  'Easy': '#1E9E6A',
}

export function getCalendarCells(year: number, month: number, today: number) {
  const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay()
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const cells: Array<{ empty: true; key: string } | { empty: false; day: number; iso: string; past: boolean; key: string }> = []

  for (let i = 0; i < firstDay; i++) {
    cells.push({ empty: true, key: `e${i}` })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const mm = String(month + 1).padStart(2, '0')
    const dd = String(d).padStart(2, '0')
    const iso = `${year}-${mm}-${dd}`
    cells.push({ empty: false, day: d, iso, past: d < today, key: iso })
  }
  return cells
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
