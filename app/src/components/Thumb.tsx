import { useEffect, useState } from 'react'
import type { CatalogItem } from '../data/catalog'
import { thumbnailUrl } from '../lib/compose'

export function Thumb({ item, onClick }: { item: CatalogItem; onClick: () => void }) {
  const [src, setSrc] = useState<string | null>(null)
  useEffect(() => {
    let alive = true
    thumbnailUrl({ background: item.background.file, greeting: item.greeting, quote: item.quote, size: 400 })
      .then((u) => alive && setSrc(u))
      .catch(() => alive && setSrc(item.background.file))
    return () => {
      alive = false
    }
  }, [item])
  return (
    <button className="thumb" onClick={onClick} aria-label={`${item.greeting} ${item.quote}`}>
      {src ? <img src={src} alt="" /> : <div className="thumb-placeholder" />}
    </button>
  )
}
