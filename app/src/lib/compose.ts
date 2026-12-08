// Composites Thai text onto a background with the browser's own text engine,
// so Thai shaping (vowels, tone marks) is always correct. Output is a PNG blob.

export interface ComposeSpec {
  background: string // URL
  greeting: string // สวัสดีวันจันทร์
  quote?: string
  name?: string // "จาก ..." line
  size?: number // output px (square)
}

const FONT_HEAD = 'Mitr'
const FONT_BODY = 'Kanit'
const FONT_NAME = 'Charmonman'

let fontsReady: Promise<void> | null = null
export function ensureFonts(): Promise<void> {
  if (!fontsReady) {
    fontsReady = Promise.all([
      document.fonts.load(`700 80px "${FONT_HEAD}"`),
      document.fonts.load(`600 48px "${FONT_BODY}"`),
      document.fonts.load(`700 48px "${FONT_NAME}"`),
    ]).then(() => undefined)
    // Timeout after 5 s — proceed with whatever fonts are available so the app
    // never gets stuck on "กำลังเตรียมรูป..." when Google Fonts is slow/blocked.
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 5000))
    fontsReady = Promise.race([fontsReady, timeout])
  }
  return fontsReady
}

const imgCache = new Map<string, Promise<HTMLImageElement>>()
function loadImage(src: string): Promise<HTMLImageElement> {
  let p = imgCache.get(src)
  if (!p) {
    p = new Promise((resolve, reject) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error(`image failed: ${src}`))
      img.src = src
    })
    imgCache.set(src, p)
  }
  return p
}

/** Thai-aware word wrapping using Intl.Segmenter when available. */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: string }) => { segment: (s: string) => Iterable<{ segment: string }> } }).Segmenter
  const parts: string[] = Seg
    ? Array.from(new Seg('th', { granularity: 'word' }).segment(text), (s) => s.segment)
    : text.split('')
  const lines: string[] = []
  let cur = ''
  for (const p of parts) {
    const test = cur + p
    if (ctx.measureText(test).width > maxWidth && cur) {
      lines.push(cur.trimEnd())
      cur = p.trimStart()
    } else {
      cur = test
    }
  }
  if (cur.trim()) lines.push(cur.trim())
  return lines
}

function fitFont(ctx: CanvasRenderingContext2D, text: string, family: string, weight: number, start: number, min: number, maxWidth: number): number {
  let size = start
  while (size > min) {
    ctx.font = `${weight} ${size}px "${family}"`
    if (ctx.measureText(text).width <= maxWidth) break
    size -= 4
  }
  return size
}

function outlinedText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, stroke: number) {
  ctx.lineJoin = 'round'
  ctx.lineWidth = stroke
  ctx.strokeStyle = 'rgba(0,0,0,0.55)'
  ctx.strokeText(text, x, y)
  ctx.fillStyle = '#fff'
  ctx.fillText(text, x, y)
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export async function composeToCanvas(spec: ComposeSpec): Promise<HTMLCanvasElement> {
  const S = spec.size ?? 1080
  const k = S / 1080 // scale factor for all measurements
  const [img] = await Promise.all([loadImage(spec.background), ensureFonts()])

  const canvas = document.createElement('canvas')
  canvas.width = S
  canvas.height = S
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(img, 0, 0, S, S)

  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  const cx = S / 2
  const maxW = S * 0.88

  // Greeting
  ctx.shadowColor = 'rgba(0,0,0,0.35)'
  ctx.shadowBlur = 16 * k
  ctx.shadowOffsetY = 4 * k
  const gSize = fitFont(ctx, spec.greeting, FONT_HEAD, 700, 128 * k, 72 * k, maxW)
  ctx.font = `700 ${gSize}px "${FONT_HEAD}"`
  outlinedText(ctx, spec.greeting, cx, S * 0.2 + gSize * 0.35, 12 * k)
  ctx.shadowBlur = 0
  ctx.shadowOffsetY = 0

  // Quote in a translucent panel
  if (spec.quote) {
    const qSize = 54 * k
    ctx.font = `600 ${qSize}px "${FONT_BODY}"`
    const lines = wrap(ctx, spec.quote, maxW - 60 * k)
    const lh = qSize * 1.45
    const padY = 28 * k
    const panelH = lines.length * lh + padY * 2
    const panelW = Math.min(maxW, Math.max(...lines.map((l) => ctx.measureText(l).width)) + 80 * k)
    const panelY = S * 0.58 - panelH / 2
    ctx.fillStyle = 'rgba(0,0,0,0.38)'
    roundRect(ctx, cx - panelW / 2, panelY, panelW, panelH, 28 * k)
    ctx.fill()
    ctx.fillStyle = '#fff'
    lines.forEach((line, i) => {
      ctx.fillText(line, cx, panelY + padY + lh * (i + 1) - lh * 0.3)
    })
  }

  // Name line
  if (spec.name) {
    const text = `จาก ${spec.name}`
    const nSize = fitFont(ctx, text, FONT_NAME, 700, 64 * k, 40 * k, maxW)
    ctx.font = `700 ${nSize}px "${FONT_NAME}"`
    outlinedText(ctx, text, cx, S * 0.92, 10 * k)
  }

  return canvas
}

export async function composeToBlob(spec: ComposeSpec): Promise<Blob> {
  const canvas = await composeToCanvas(spec)
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png')
  })
}

const urlCache = new Map<string, Promise<string>>()
/** Cached data-URL thumbnail for grids. */
export function thumbnailUrl(spec: ComposeSpec): Promise<string> {
  const key = JSON.stringify(spec)
  let p = urlCache.get(key)
  if (!p) {
    p = composeToCanvas({ ...spec, size: spec.size ?? 400 }).then((c) => c.toDataURL('image/jpeg', 0.85))
    urlCache.set(key, p)
  }
  return p
}
