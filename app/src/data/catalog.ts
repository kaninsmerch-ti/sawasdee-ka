import backgrounds from './backgrounds.json'
import { DAYS, bangkokNow, isoDate, type DayInfo } from './days'
import { holyDayLabel } from './holyDays'
import { QUOTES, quotesOf, type Quote } from './quotes'

export interface Background {
  id: string
  file: string
  category: 'day' | 'dharma' | 'flower'
  day: number | null
  textLight: boolean
}

export interface CatalogItem {
  id: string
  background: Background
  greeting: string
  quote: string
  categoryKey: CategoryKey
}

export type CategoryKey = 'today' | 'day' | 'dharma' | 'flower'

export const CATEGORIES: { key: CategoryKey; label: string; emoji: string }[] = [
  { key: 'today', label: 'รูปวันนี้', emoji: '☀️' },
  { key: 'day', label: 'สวัสดีตามวัน', emoji: '📅' },
  { key: 'dharma', label: 'ธรรมะ วันพระ', emoji: '🙏' },
  { key: 'flower', label: 'ดอกไม้ คำคม', emoji: '🌸' },
]

const BGS = backgrounds as Background[]

// Deterministic daily rotation so "today's set" changes every day
// without any server.
function daySeed(): number {
  const d = bangkokNow()
  return d.getFullYear() * 1000 + d.getMonth() * 40 + d.getDate()
}

function pick<T>(arr: T[], i: number): T {
  return arr[((i % arr.length) + arr.length) % arr.length]
}

function make(bg: Background, greeting: string, quote: Quote, categoryKey: CategoryKey, n: number): CatalogItem {
  return { id: `${categoryKey}-${bg.id}-${n}`, background: bg, greeting, quote: quote.text, categoryKey }
}

export function todayInfo(): { day: DayInfo; holy: string | null; iso: string } {
  const now = bangkokNow()
  const iso = isoDate(now)
  return { day: DAYS[now.getDay()], holy: holyDayLabel(iso), iso }
}

export function todaySet(): CatalogItem[] {
  const { day, holy } = todayInfo()
  const seed = daySeed()
  const dayBgs = BGS.filter((b) => b.category === 'day' && b.day === day.index)
  const items: CatalogItem[] = []
  const blessings = quotesOf('blessing')
  const cheers = quotesOf('cheer')
  dayBgs.forEach((bg, i) => {
    items.push(make(bg, day.greeting, pick(blessings, seed + i), 'today', i))
    items.push(make(bg, day.greeting, pick(cheers, seed + i * 3), 'today', i + 10))
  })
  if (holy) {
    const dharmaBgs = BGS.filter((b) => b.category === 'dharma')
    const dq = quotesOf('dharma')
    dharmaBgs.slice(0, 2).forEach((bg, i) => {
      items.unshift(make(bg, 'สวัสดีวันพระ', pick(dq, seed + i), 'today', 20 + i))
    })
  }
  return items
}

export function daySet(dayIndex: number): CatalogItem[] {
  const day = DAYS[dayIndex]
  const seed = daySeed() + dayIndex * 7
  const dayBgs = BGS.filter((b) => b.category === 'day' && b.day === dayIndex)
  const all = QUOTES.filter((q) => q.category !== 'dharma')
  const items: CatalogItem[] = []
  dayBgs.forEach((bg, i) => {
    items.push(make(bg, day.greeting, pick(all, seed + i), 'day', i))
    items.push(make(bg, day.greeting, pick(all, seed + i * 5 + 2), 'day', i + 10))
  })
  return items
}

export function dharmaSet(): CatalogItem[] {
  const seed = daySeed()
  const bgs = BGS.filter((b) => b.category === 'dharma')
  const dq = quotesOf('dharma')
  const { day } = todayInfo()
  const items: CatalogItem[] = []
  bgs.forEach((bg, i) => {
    items.push(make(bg, 'สวัสดีวันพระ', pick(dq, seed + i), 'dharma', i))
    items.push(make(bg, day.greeting, pick(dq, seed + i * 3 + 1), 'dharma', i + 10))
  })
  return items
}

export function flowerSet(): CatalogItem[] {
  const seed = daySeed()
  const bgs = BGS.filter((b) => b.category === 'flower')
  const qs = QUOTES.filter((q) => q.category !== 'dharma')
  const { day } = todayInfo()
  const items: CatalogItem[] = []
  bgs.forEach((bg, i) => {
    items.push(make(bg, day.greeting, pick(qs, seed + i * 2), 'flower', i))
    items.push(make(bg, 'อรุณสวัสดิ์', pick(qs, seed + i * 4 + 3), 'flower', i + 10))
  })
  return items
}

export function itemsFor(key: CategoryKey, dayIndex?: number): CatalogItem[] {
  switch (key) {
    case 'today':
      return todaySet()
    case 'day':
      return daySet(dayIndex ?? todayInfo().day.index)
    case 'dharma':
      return dharmaSet()
    case 'flower':
      return flowerSet()
  }
}

export function findItem(id: string): CatalogItem | undefined {
  const all = [...todaySet(), ...dharmaSet(), ...flowerSet(), ...DAYS.flatMap((d) => daySet(d.index))]
  return all.find((i) => i.id === id)
}
