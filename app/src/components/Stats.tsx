import { useState } from 'react'
import { clearEvents, readEvents, summarize } from '../lib/analytics'

export function Stats({ go }: { go: (hash: string) => void }) {
  const [, rerender] = useState(0)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(readEvents(), null, 1))
      alert('คัดลอกแล้ว')
    } catch {
      alert('คัดลอกไม่ได้')
    }
  }
  return (
    <div>
      <div className="topbar">
        <button className="back" onClick={() => go('#/')}>
          ‹
        </button>
        <h1>สถิติ (ทดสอบ)</h1>
      </div>
      <div className="stats">{summarize()}</div>
      <div className="cat-list" style={{ marginTop: 12 }}>
        <button className="cat" onClick={copy}>
          📋 คัดลอก events ทั้งหมด
        </button>
        <button
          className="cat"
          onClick={() => {
            if (confirm('ล้างข้อมูล?')) {
              clearEvents()
              rerender((n) => n + 1)
            }
          }}
        >
          🗑️ ล้างข้อมูล
        </button>
      </div>
    </div>
  )
}
