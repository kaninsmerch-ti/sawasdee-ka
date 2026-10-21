import { useEffect, useState } from 'react'
import { CATEGORIES, itemsFor, todayInfo, type CategoryKey } from '../data/catalog'
import { DAYS } from '../data/days'
import { logEvent } from '../lib/analytics'
import { Thumb } from './Thumb'

export function Gallery({ category, go }: { category: CategoryKey; go: (hash: string) => void }) {
  const [dayIndex, setDayIndex] = useState(todayInfo().day.index)
  const cat = CATEGORIES.find((c) => c.key === category) ?? CATEGORIES[0]
  const items = itemsFor(category, dayIndex)

  useEffect(() => {
    logEvent('view_category', { category })
  }, [category])

  return (
    <div>
      <div className="topbar">
        <button className="back" onClick={() => go('#/')} aria-label="กลับ">
          ‹
        </button>
        <h1>
          {cat.emoji} {cat.label}
        </h1>
      </div>

      {category === 'day' && (
        <div className="cat-list" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          {DAYS.map((d) => (
            <button
              key={d.index}
              className="cat"
              style={{
                padding: '10px 14px',
                fontSize: 20,
                background: d.index === dayIndex ? d.color : '#fff',
                color: d.index === dayIndex ? '#fff' : '#2b2b2b',
              }}
              onClick={() => setDayIndex(d.index)}
            >
              {d.nameTh.replace('วัน', '')}
            </button>
          ))}
        </div>
      )}

      <div className="grid">
        {items.map((it) => (
          <Thumb key={it.id} item={it} onClick={() => go(`#/i/${it.id}`)} />
        ))}
      </div>
    </div>
  )
}
