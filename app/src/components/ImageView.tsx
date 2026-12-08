import { useEffect, useState } from 'react'
import { findItem } from '../data/catalog'
import { logEvent } from '../lib/analytics'
import { composeToBlob, composeToCanvas } from '../lib/compose'
import { imageDescription } from '../lib/describe'
import { downloadImage, isIOS, isInLine, shareImage } from '../lib/share'

const NAME_KEY = 'sawasdee_name'

export function ImageView({ id, go }: { id: string; go: (hash: string) => void }) {
  const item = findItem(id)
  const [name, setName] = useState(() => {
    try {
      return localStorage.getItem(NAME_KEY) ?? ''
    } catch {
      return ''
    }
  })
  const [preview, setPreview] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [overlay, setOverlay] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [thanked, setThanked] = useState(false)

  const itemId = item?.id
  const bgId = item?.background.id
  useEffect(() => {
    if (itemId) logEvent('view_image', { id: itemId, bg: bgId })
  }, [itemId, bgId])

  const bgFile = item?.background.file
  const greeting = item?.greeting
  const quote = item?.quote
  useEffect(() => {
    if (!bgFile || !greeting) return
    let alive = true
    composeToCanvas({ background: bgFile, greeting, quote, name: name.trim() || undefined, size: 720 })
      .then((c) => alive && setPreview(c.toDataURL('image/jpeg', 0.9)))
      .catch(() => alive && setPreview(bgFile))
    return () => {
      alive = false
    }
  }, [bgFile, greeting, quote, name])

  useEffect(() => {
    try {
      localStorage.setItem(NAME_KEY, name)
    } catch {
      /* ignore */
    }
  }, [name])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2500)
    return () => clearTimeout(t)
  }, [toast])

  if (!item) {
    return (
      <div>
        <div className="topbar">
          <button className="back" onClick={() => go('#/')}>
            ‹
          </button>
          <h1>ไม่พบรูป</h1>
        </div>
      </div>
    )
  }

  const spec = { background: item.background.file, greeting: item.greeting, quote: item.quote, name: name.trim() || undefined }

  const onShare = async () => {
    if (busy) return
    setBusy(true)
    try {
      if (name.trim()) logEvent('name_used')
      const blob = await composeToBlob(spec)
      const result = await shareImage(blob, item.greeting)
      if (result === 'fallback') {
        setOverlay(URL.createObjectURL(blob))
      } else if (result === 'shared') {
        setToast('ส่งเรียบร้อย 🎉')
      }
    } catch {
      setToast('ขออภัย ลองใหม่อีกครั้ง')
    } finally {
      setBusy(false)
    }
  }

  const onSave = async () => {
    if (busy) return
    setBusy(true)
    try {
      if (name.trim()) logEvent('name_used')
      const blob = await composeToBlob(spec)
      if (isIOS() || isInLine()) {
        // Download attribute is unreliable here; show the image for long-press save.
        logEvent('save_attempt', { via: 'overlay' })
        setOverlay(URL.createObjectURL(blob))
      } else {
        downloadImage(blob)
        setToast('บันทึกรูปแล้ว ✅')
      }
    } finally {
      setBusy(false)
    }
  }

  const onThanks = () => {
    logEvent('thanks_tap', { id: item.id })
    setThanked(true)
    setToast('ขอบคุณค่ะ 🙏 ขอให้มีความสุขทั้งวัน')
  }

  return (
    <div>
      <div className="topbar">
        <button className="back" onClick={() => history.length > 1 ? history.back() : go('#/')} aria-label="กลับ">
          ‹
        </button>
        <h1>{item.greeting}</h1>
      </div>

      {preview ? <img className="preview" src={preview} alt={item.quote} /> : <div className="preview loading">กำลังโหลด...</div>}

      <div className="image-desc">
        <p>{imageDescription(item.id)}</p>
      </div>

      <div className="name-row">
        <label htmlFor="name">✏️ ใส่ชื่อของคุณ (ไม่ใส่ก็ได้)</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value.slice(0, 20))} placeholder="เช่น ป้าแดง" />
      </div>

      <button className="bigbtn thanks" style={{ marginTop: 14, width: '100%', opacity: thanked ? 0.6 : 1 }} onClick={onThanks}>
        <span className="icon">🙏</span>
        {thanked ? 'ขอบคุณที่กดนะคะ' : 'ขอบคุณสำหรับรูปสวย ๆ'}
      </button>

      <div className="actions">
        <div className="actions-inner">
          <button className="bigbtn" onClick={onShare} disabled={busy}>
            <span className="icon">📤</span>
            {busy ? 'รอสักครู่...' : 'ส่งให้เพื่อน'}
          </button>
          <button className="bigbtn secondary" onClick={onSave} disabled={busy}>
            <span className="icon">💾</span>
            บันทึกรูป
          </button>
        </div>
      </div>

      {overlay && (
        <div className="overlay" onClick={() => setOverlay(null)}>
          <img src={overlay} alt="" />
          <p>กดค้างที่รูป แล้วเลือก “บันทึกรูปภาพ”</p>
          <p style={{ fontSize: 20, opacity: 0.85 }}>จากนั้นเปิด LINE แล้วส่งรูปจากอัลบั้มได้เลย</p>
          <button onClick={() => setOverlay(null)}>ปิด</button>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
