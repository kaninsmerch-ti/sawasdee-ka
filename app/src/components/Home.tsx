import { useEffect, useRef } from 'react'
import { CATEGORIES, todayInfo, todaySet } from '../data/catalog'
import { bangkokNow, thaiDateLabel } from '../data/days'
import { logEvent } from '../lib/analytics'
import { Thumb } from './Thumb'

export function Home({ go }: { go: (hash: string) => void }) {
  const { day, holy } = todayInfo()
  const items = todaySet()
  const taps = useRef(0)

  useEffect(() => {
    logEvent('view_home', { day: day.index, holy: !!holy })
  }, [day.index, holy])

  // Tap the title 5 times to open the stats screen (for the test facilitator).
  const onTitleTap = () => {
    taps.current += 1
    if (taps.current >= 5) {
      taps.current = 0
      go('#/stats')
    }
  }

  return (
    <div>
      <div className="topbar">
        <h1 onClick={onTitleTap}>สวัสดีทุกวัน</h1>
      </div>

      <div className="hero" style={{ background: `linear-gradient(135deg, ${day.color}, ${day.colorDark})` }}>
        <div className="big">
          {day.emoji} {day.greeting}
        </div>
        <div className="sub">{thaiDateLabel(bangkokNow())}</div>
        {holy && <div className="sub">🙏 วันนี้วันพระ ({holy})</div>}
      </div>

      <div className="section-title">รูปวันนี้ — กดรูปเพื่อส่ง</div>
      <div className="grid">
        {items.slice(0, 6).map((it) => (
          <Thumb key={it.id} item={it} onClick={() => go(`#/i/${it.id}`)} />
        ))}
      </div>

      <div className="section-title">หมวดอื่น ๆ</div>
      <div className="cat-list">
        {CATEGORIES.filter((c) => c.key !== 'today').map((c) => (
          <button key={c.key} className="cat" onClick={() => go(`#/c/${c.key}`)}>
            <span className="emoji">{c.emoji}</span>
            <span>{c.label}</span>
          </button>
        ))}
      </div>

      <footer className="site-footer">
        <a href="#/about">เกี่ยวกับเรา</a>
        <span>·</span>
        <a href="#/privacy">ความเป็นส่วนตัว</a>
      </footer>
    </div>
  )
}
