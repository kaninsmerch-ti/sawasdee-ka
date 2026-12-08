import { useEffect, useState } from 'react'
import { About } from './components/About'
import { CookieConsent } from './components/CookieConsent'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Gallery } from './components/Gallery'
import { Home } from './components/Home'
import { ImageView } from './components/ImageView'
import { PrivacyPolicy } from './components/PrivacyPolicy'
import { Stats } from './components/Stats'
import type { CategoryKey } from './data/catalog'
import { logEvent } from './lib/analytics'
import { ensureFonts } from './lib/compose'

type Route = { kind: 'home' } | { kind: 'category'; key: CategoryKey } | { kind: 'image'; id: string } | { kind: 'stats' } | { kind: 'about' } | { kind: 'privacy' }

function parse(hash: string): Route {
  const h = hash.replace(/^#\/?/, '')
  if (h.startsWith('c/')) return { kind: 'category', key: h.slice(2) as CategoryKey }
  if (h.startsWith('i/')) return { kind: 'image', id: decodeURIComponent(h.slice(2)) }
  if (h === 'stats') return { kind: 'stats' }
  if (h === 'about') return { kind: 'about' }
  if (h === 'privacy') return { kind: 'privacy' }
  return { kind: 'home' }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parse(location.hash))
  const [fontsOk, setFontsOk] = useState(false)

  useEffect(() => {
    logEvent('app_open', { inLine: /Line\//i.test(navigator.userAgent) })
    ensureFonts().finally(() => setFontsOk(true))
    const onHash = () => {
      setRoute(parse(location.hash))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHash)
    // Register service worker for PWA offline support
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('/sw.js').catch(() => { /* ignore */ })
    }
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (hash: string) => {
    location.hash = hash
  }

  if (!fontsOk) return <div className="loading">กำลังเตรียมรูป...</div>

  return (
    <ErrorBoundary>
      <div className="app">
        {route.kind === 'home' && <Home go={go} />}
        {route.kind === 'category' && <Gallery category={route.key} go={go} />}
        {route.kind === 'image' && <ImageView id={route.id} go={go} />}
        {route.kind === 'stats' && <Stats go={go} />}
        {route.kind === 'about' && <About />}
        {route.kind === 'privacy' && <PrivacyPolicy />}
      </div>
      <CookieConsent />
    </ErrorBoundary>
  )
}
