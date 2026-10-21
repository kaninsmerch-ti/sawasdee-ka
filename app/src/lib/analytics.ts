// Minimal event logging for the concept test.
// Events are kept in localStorage (viewable on the hidden stats screen) and,
// if VITE_LOG_URL is set, POSTed with sendBeacon to that endpoint.
export type EventName =
  | 'app_open'
  | 'view_home'
  | 'view_category'
  | 'view_image'
  | 'share_attempt'
  | 'share_success'
  | 'share_fallback'
  | 'save_attempt'
  | 'save_success'
  | 'name_used'
  | 'thanks_tap'

export interface LoggedEvent {
  t: string
  name: EventName
  data?: Record<string, string | number | boolean | undefined>
}

const KEY = 'sawasdee_events'
const LOG_URL = import.meta.env.VITE_LOG_URL as string | undefined

function deviceId(): string {
  try {
    let id = localStorage.getItem('sawasdee_device')
    if (!id) {
      id = Math.random().toString(36).slice(2, 10)
      localStorage.setItem('sawasdee_device', id)
    }
    return id
  } catch {
    return 'unknown'
  }
}

export function logEvent(name: EventName, data?: LoggedEvent['data']): void {
  const ev: LoggedEvent = { t: new Date().toISOString(), name, data }
  try {
    const arr = JSON.parse(localStorage.getItem(KEY) ?? '[]') as LoggedEvent[]
    arr.push(ev)
    // keep the last 2000
    localStorage.setItem(KEY, JSON.stringify(arr.slice(-2000)))
  } catch {
    /* ignore */
  }
  if (import.meta.env.DEV) console.log('[event]', name, data ?? '')
  if (LOG_URL) {
    try {
      const body = JSON.stringify({ ...ev, device: deviceId(), ua: navigator.userAgent })
      navigator.sendBeacon(LOG_URL, new Blob([body], { type: 'application/json' }))
    } catch {
      /* ignore */
    }
  }
}

export function readEvents(): LoggedEvent[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as LoggedEvent[]
  } catch {
    return []
  }
}

export function clearEvents(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* ignore */
  }
}

export function summarize(): string {
  const evs = readEvents()
  const counts: Record<string, number> = {}
  for (const e of evs) counts[e.name] = (counts[e.name] ?? 0) + 1
  const views = counts.view_image ?? 0
  const shares = counts.share_success ?? 0
  const lines = Object.entries(counts)
    .sort()
    .map(([k, v]) => `${k.padEnd(16)} ${v}`)
  lines.push('')
  lines.push(`share rate (share_success / view_image): ${views ? ((shares / views) * 100).toFixed(0) : 0}%`)
  lines.push(`device: ${deviceId()}`)
  lines.push(`in LINE: ${/Line\//i.test(navigator.userAgent)}`)
  lines.push(`canShare files: ${typeof navigator.canShare === 'function'}`)
  return lines.join('\n')
}
