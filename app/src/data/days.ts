// Thai day-of-week data. Index follows JS Date.getDay(): 0 = Sunday.
export interface DayInfo {
  index: number
  nameTh: string // วันจันทร์
  greeting: string // สวัสดีวันจันทร์
  color: string // traditional day colour
  colorDark: string
  colorLight: string
  emoji: string
}

export const DAYS: DayInfo[] = [
  { index: 0, nameTh: 'วันอาทิตย์', greeting: 'สวัสดีวันอาทิตย์', color: '#e53935', colorDark: '#9c1c1c', colorLight: '#ffd6d6', emoji: '🌹' },
  { index: 1, nameTh: 'วันจันทร์', greeting: 'สวัสดีวันจันทร์', color: '#f2b300', colorDark: '#9a6b00', colorLight: '#fff2b3', emoji: '🌼' },
  { index: 2, nameTh: 'วันอังคาร', greeting: 'สวัสดีวันอังคาร', color: '#ec4b8e', colorDark: '#9b1f58', colorLight: '#ffd3e6', emoji: '🌸' },
  { index: 3, nameTh: 'วันพุธ', greeting: 'สวัสดีวันพุธ', color: '#2e9e4f', colorDark: '#145c2b', colorLight: '#cdeed8', emoji: '🌿' },
  { index: 4, nameTh: 'วันพฤหัสบดี', greeting: 'สวัสดีวันพฤหัสบดี', color: '#f57c00', colorDark: '#9e4a00', colorLight: '#ffe0bf', emoji: '🌻' },
  { index: 5, nameTh: 'วันศุกร์', greeting: 'สวัสดีวันศุกร์', color: '#1e88e5', colorDark: '#0d4a80', colorLight: '#cfe6fb', emoji: '💙' },
  { index: 6, nameTh: 'วันเสาร์', greeting: 'สวัสดีวันเสาร์', color: '#7e57c2', colorDark: '#452a7a', colorLight: '#e3d9f7', emoji: '💜' },
]

/** Current date in Bangkok time regardless of device timezone. */
export function bangkokNow(): Date {
  const str = new Date().toLocaleString('en-US', { timeZone: 'Asia/Bangkok' })
  return new Date(str)
}

export function todayDay(): DayInfo {
  return DAYS[bangkokNow().getDay()]
}

export function isoDate(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function thaiDateLabel(d: Date): string {
  const months = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม']
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear() + 543}`
}
