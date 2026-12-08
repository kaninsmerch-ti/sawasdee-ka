// Generates procedural SVG backgrounds into public/bg and a manifest into
// src/data/backgrounds.json. Run: node scripts/gen-backgrounds.mjs
// Replace/add real AI-generated images later; just add entries to the manifest.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'public', 'bg')
mkdirSync(OUT, { recursive: true })

const W = 1080
const H = 1080

// Seeded PRNG so output is reproducible.
function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 0xffffffff
  }
}

const DAYS = [
  { key: 'sun', name: 'อาทิตย์', c: ['#ff8a80', '#e53935', '#8e0000'], petal: '#ff5252', petal2: '#ffcdd2' },
  { key: 'mon', name: 'จันทร์', c: ['#fff59d', '#f9a825', '#e65100'], petal: '#ffd600', petal2: '#fff9c4' },
  { key: 'tue', name: 'อังคาร', c: ['#f8bbd0', '#ec407a', '#880e4f'], petal: '#ff80ab', petal2: '#fce4ec' },
  { key: 'wed', name: 'พุธ', c: ['#c8e6c9', '#43a047', '#1b5e20'], petal: '#aed581', petal2: '#f1f8e9' },
  { key: 'thu', name: 'พฤหัสบดี', c: ['#ffe0b2', '#fb8c00', '#bf360c'], petal: '#ffab40', petal2: '#fff3e0' },
  { key: 'fri', name: 'ศุกร์', c: ['#bbdefb', '#1e88e5', '#0d47a1'], petal: '#82b1ff', petal2: '#e3f2fd' },
  { key: 'sat', name: 'เสาร์', c: ['#e1bee7', '#8e24aa', '#4a148c'], petal: '#b388ff', petal2: '#f3e5f5' },
]

function gradient(id, colors, angle = 90) {
  const stops = colors.map((c, i) => `<stop offset="${(i / (colors.length - 1)) * 100}%" stop-color="${c}"/>`).join('')
  const rad = (angle * Math.PI) / 180
  const x2 = 50 + Math.cos(rad) * 50
  const y2 = 50 + Math.sin(rad) * 50
  return `<linearGradient id="${id}" x1="${100 - x2}%" y1="${100 - y2}%" x2="${x2}%" y2="${y2}%">${stops}</linearGradient>`
}

function bokeh(r, n, color, minR = 20, maxR = 120) {
  let s = ''
  for (let i = 0; i < n; i++) {
    const cx = r() * W
    const cy = r() * H
    const rad = minR + r() * (maxR - minR)
    const op = 0.08 + r() * 0.22
    s += `<circle cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" r="${rad.toFixed(0)}" fill="${color}" opacity="${op.toFixed(2)}"/>`
  }
  return s
}

function flower(cx, cy, radius, petals, color, color2, rot = 0) {
  let s = `<g transform="translate(${cx} ${cy}) rotate(${rot})">`
  for (let i = 0; i < petals; i++) {
    const a = (360 / petals) * i
    s += `<ellipse cx="0" cy="${-radius * 0.55}" rx="${radius * 0.32}" ry="${radius * 0.55}" fill="${color}" transform="rotate(${a})" opacity="0.95"/>`
  }
  for (let i = 0; i < petals; i++) {
    const a = (360 / petals) * i + 360 / petals / 2
    s += `<ellipse cx="0" cy="${-radius * 0.35}" rx="${radius * 0.2}" ry="${radius * 0.36}" fill="${color2}" transform="rotate(${a})" opacity="0.9"/>`
  }
  s += `<circle r="${radius * 0.22}" fill="#ffd54f"/><circle r="${radius * 0.12}" fill="#ff8f00"/></g>`
  return s
}

function leaf(cx, cy, len, rot, color) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${len * 0.22}" ry="${len * 0.5}" fill="${color}" transform="rotate(${rot} ${cx} ${cy})" opacity="0.9"/>`
}

function sunrise(cx, cy, radius, color) {
  let s = `<defs><radialGradient id="sunglow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#fffde7" stop-opacity="1"/><stop offset="45%" stop-color="${color}" stop-opacity="0.8"/><stop offset="100%" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>`
  s += `<circle cx="${cx}" cy="${cy}" r="${radius * 2.2}" fill="url(#sunglow)"/>`
  for (let i = 0; i < 16; i++) {
    const a = (360 / 16) * i
    s += `<rect x="-14" y="${-radius * 3.2}" width="28" height="${radius * 1.6}" rx="14" fill="#fff" opacity="0.18" transform="translate(${cx} ${cy}) rotate(${a})"/>`
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="#fff8e1"/>`
  return s
}

function lotus(cx, cy, size, pink, light) {
  // Layered pointed petals fanning upward.
  const petal = (rx, ry, rot, fill, op) =>
    `<path d="M0 0 C ${rx} ${-ry * 0.4}, ${rx} ${-ry * 0.9}, 0 ${-ry} C ${-rx} ${-ry * 0.9}, ${-rx} ${-ry * 0.4}, 0 0 Z" fill="${fill}" opacity="${op}" transform="rotate(${rot})"/>`
  let s = `<g transform="translate(${cx} ${cy})">`
  const back = [-70, -45, -22, 0, 22, 45, 70]
  for (const a of back) s += petal(size * 0.28, size * 1.0, a, pink, 0.85)
  const mid = [-50, -25, 0, 25, 50]
  for (const a of mid) s += petal(size * 0.3, size * 0.85, a, light, 0.95)
  const front = [-30, 0, 30]
  for (const a of front) s += petal(size * 0.3, size * 0.65, a, pink, 0.95)
  s += `<ellipse cx="0" cy="${size * 0.05}" rx="${size * 0.8}" ry="${size * 0.14}" fill="#2e7d32" opacity="0.7"/>`
  s += `</g>`
  // water ripples
  for (let i = 1; i <= 3; i++) {
    s += `<ellipse cx="${cx}" cy="${cy + size * 0.1 + i * 30}" rx="${size * (0.9 + i * 0.35)}" ry="${12 + i * 6}" fill="none" stroke="#fff" stroke-width="3" opacity="${0.35 - i * 0.08}"/>`
  }
  return s
}

function svg(defs, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs}</defs>${body}</svg>`
}

const manifest = []
let seed = 1

function emit(id, category, day, content) {
  const file = `${id}.svg`
  writeFileSync(join(OUT, file), content)
  manifest.push({ id, file: `/bg/${file}`, category, day, textLight: true })
}

// ---- Day backgrounds: 3 styles × 7 days
DAYS.forEach((d, di) => {
  // Style A: sunrise + bokeh
  {
    const r = rng(seed++)
    const defs = gradient('g', [d.c[0], d.c[1], d.c[2]], 90)
    let body = `<rect width="${W}" height="${H}" fill="url(#g)"/>`
    body += bokeh(r, 28, '#ffffff', 20, 110)
    body += sunrise(W * 0.75, H * 0.28, 110, d.c[0])
    // hills
    body += `<path d="M0 ${H * 0.78} Q ${W * 0.25} ${H * 0.68} ${W * 0.5} ${H * 0.76} T ${W} ${H * 0.72} V ${H} H0 Z" fill="${d.c[2]}" opacity="0.45"/>`
    body += `<path d="M0 ${H * 0.86} Q ${W * 0.3} ${H * 0.8} ${W * 0.6} ${H * 0.87} T ${W} ${H * 0.84} V ${H} H0 Z" fill="${d.c[2]}" opacity="0.6"/>`
    emit(`${d.key}-sunrise`, 'day', di, svg(defs, body))
  }
  // Style B: flower cluster at bottom corners
  {
    const r = rng(seed++)
    const defs = gradient('g', [d.c[0], d.c[1]], 60)
    let body = `<rect width="${W}" height="${H}" fill="url(#g)"/>`
    body += bokeh(r, 18, '#ffffff', 30, 140)
    const spots = [
      [120, H - 140, 170],
      [330, H - 70, 120],
      [W - 140, H - 160, 180],
      [W - 340, H - 60, 110],
      [W - 90, 120, 100],
    ]
    for (const [x, y, s] of spots) {
      body += leaf(x - s * 0.5, y + s * 0.2, s * 1.3, -40, '#2e7d32')
      body += leaf(x + s * 0.5, y + s * 0.2, s * 1.3, 40, '#388e3c')
      body += flower(x, y, s, 6 + Math.floor(r() * 3), d.petal, d.petal2, r() * 60)
    }
    emit(`${d.key}-flowers`, 'day', di, svg(defs, body))
  }
  // Style C: soft bokeh only, deeper colour
  {
    const r = rng(seed++)
    const defs = gradient('g', [d.c[1], d.c[2]], 120)
    let body = `<rect width="${W}" height="${H}" fill="url(#g)"/>`
    body += bokeh(r, 40, d.c[0], 30, 160)
    body += bokeh(r, 20, '#ffffff', 10, 60)
    // a few small flowers scattered
    for (let i = 0; i < 6; i++) {
      body += flower(r() * W, r() * H, 40 + r() * 40, 5, d.petal2, d.petal, r() * 90)
    }
    emit(`${d.key}-soft`, 'day', di, svg(defs, body))
  }
})

// ---- Dharma backgrounds: lotus on calm palettes
const DHARMA = [
  { g: ['#fff3e0', '#ffb74d', '#6d4c41'], pink: '#f48fb1', light: '#fce4ec' },
  { g: ['#e0f2f1', '#26a69a', '#004d40'], pink: '#f8bbd0', light: '#ffffff' },
  { g: ['#fff8e1', '#ffca28', '#bf360c'], pink: '#ef9a9a', light: '#ffebee' },
  { g: ['#ede7f6', '#7e57c2', '#311b92'], pink: '#f48fb1', light: '#fff' },
  { g: ['#e3f2fd', '#42a5f5', '#0d47a1'], pink: '#f8bbd0', light: '#fff' },
]
DHARMA.forEach((p, i) => {
  const r = rng(seed++)
  const defs = gradient('g', p.g, 90)
  let body = `<rect width="${W}" height="${H}" fill="url(#g)"/>`
  body += bokeh(r, 24, '#ffffff', 20, 100)
  body += sunrise(W * 0.5, H * 0.3, 90, p.g[1])
  body += lotus(W * 0.5, H * 0.86, 170, p.pink, p.light)
  emit(`dharma-${i + 1}`, 'dharma', null, svg(defs, body))
})

// ---- Flower backgrounds: pastel gardens
const FLOWERS = [
  { g: ['#fce4ec', '#f8bbd0'], p: ['#ec407a', '#ff80ab', '#ffd54f'] },
  { g: ['#fff9c4', '#ffe082'], p: ['#ff7043', '#ffca28', '#fff'] },
  { g: ['#e8f5e9', '#a5d6a7'], p: ['#ef5350', '#ff8a80', '#fff'] },
  { g: ['#e3f2fd', '#90caf9'], p: ['#ab47bc', '#ce93d8', '#fff'] },
  { g: ['#f3e5f5', '#ce93d8'], p: ['#ffa726', '#ffcc80', '#fff'] },
]
FLOWERS.forEach((p, i) => {
  const r = rng(seed++)
  // Build defs first (including shade gradient) so body can reference url(#shade).
  let defs = gradient('g', p.g, 45)
  defs += `<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.05"/><stop offset="1" stop-color="#000" stop-opacity="0.35"/></linearGradient>`
  let body = `<rect width="${W}" height="${H}" fill="url(#g)"/>`
  body += bokeh(r, 16, '#ffffff', 40, 160)
  for (let k = 0; k < 14; k++) {
    const x = r() * W
    const y = H * 0.55 + r() * H * 0.5
    const s = 60 + r() * 120
    body += leaf(x - s * 0.4, y + s * 0.2, s, -35, '#66bb6a')
    body += leaf(x + s * 0.4, y + s * 0.2, s, 35, '#43a047')
    body += flower(x, y, s, 6 + Math.floor(r() * 3), p.p[k % 2], p.p[2], r() * 60)
  }
  // Darken the lower half slightly so white text stays readable.
  body += `<rect width="${W}" height="${H}" fill="url(#shade)"/>`
  emit(`flower-${i + 1}`, 'flower', null, svg(defs, body))
})

writeFileSync(join(ROOT, 'src', 'data', 'backgrounds.json'), JSON.stringify(manifest, null, 2))
console.log(`Wrote ${manifest.length} backgrounds to public/bg and src/data/backgrounds.json`)
