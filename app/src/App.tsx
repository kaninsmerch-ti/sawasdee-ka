import { useEffect, useState } from 'react'
import { Gallery } from './components/Gallery'
import { Home } from './components/Home'
import { ImageView } from './components/ImageView'
import { Stats } from './components/Stats'
import type { CategoryKey } from './data/catalog'
import { logEvent } from './lib/analytics'
import { ensureFonts } from './lib/compose'

type Route = { kind: 'home' } | { kind: 'category'; key: CategoryKey } | { kind: 'image'; id: string } | { kind: 'stats' }

function parse(hash: string): Route {
  const h = hash.replace(/^#\/?/, '')
  if (h.startsWith('c/')) return { kind: 'category', key: h.slice(2) as CategoryKey }
  if (h.startsWith('i/')) return { kind: 'image', id: decodeURIComponent(h.slice(2)) }
  if (h === 'stats') return { kind: 'stats' }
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
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (hash: string) => {
    location.hash = hash
  }

  if (!fontsOk) return <div className="loading">กำลังเตรียมรูป...</div>

  return (
    <div className="app">
      {route.kind === 'home' && <Home go={go} />}
      {route.kind === 'category' && <Gallery category={route.key} go={go} />}
      {route.kind === 'image' && <ImageView id={route.id} go={go} />}
      {route.kind === 'stats' && <Stats go={go} />}
    </div>
  )
}
