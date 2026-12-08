import { useEffect, useState } from 'react'

const CONSENT_KEY = 'sawasdee_cookie_consent'

type Consent = 'all' | 'essential' | null

export function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      const v = localStorage.getItem(CONSENT_KEY)
      if (!v) setShow(true)
    } catch {
      setShow(true)
    }
  }, [])

  if (!show) return null

  const accept = (level: Consent) => {
    try {
      localStorage.setItem(CONSENT_KEY, level ?? 'essential')
    } catch { /* ignore */ }
    setShow(false)
    if (level === 'essential') {
      // Clear existing analytics data
      try { localStorage.removeItem('sawasdee_events') } catch { /* ignore */ }
    }
  }

  return (
    <div className="consent-banner" role="dialog" aria-label="การตั้งค่าความเป็นส่วนตัว">
      <p className="consent-text">
        เราใช้คุกกี้และพื้นที่จัดเก็บข้อมูลเบราว์เซอร์{' '}
        <strong>เฉพาะที่จำเป็น</strong>ในการแสดงรูปภาพ จดจำชื่อของคุณ และปรับปรุงประสบการณ์การใช้งาน{' '}
        เรา<strong>ไม่เก็บข้อมูลส่วนบุคคล</strong>และไม่ส่งข้อมูลให้บุคคลภายนอก{' '}
        <a href="#/privacy" style={{ color: 'inherit' }}>ดูนโยบายความเป็นส่วนตัว</a>
      </p>
      <div className="consent-btns">
        <button className="consent-btn essential" onClick={() => accept('essential')}>
          จำเป็นเท่านั้น
        </button>
        <button className="consent-btn all" onClick={() => accept('all')}>
          ยอมรับทั้งหมด
        </button>
      </div>
    </div>
  )
}