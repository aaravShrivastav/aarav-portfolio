import { useEffect, useRef } from 'react'

const PX = 4
const SKY: [number, string][] = [
  [0, '#0c0820'],
  [0.3, '#24104a'],
  [0.5, '#5a1d66'],
  [0.64, '#a8366e'],
  [0.76, '#e5606a'],
  [0.88, '#f8935c'],
  [1, '#ffc07a'],
]
const WINDOW_COLORS = ['#ffd27a', '#ff9ec7', '#7ae7ff', '#fff1c1']

interface Building {
  x: number
  w: number
  h: number
  color: string
  windows: { x: number; y: number; lit: boolean; color: string }[]
  antenna: boolean
}

interface Scene {
  w: number
  h: number
  bands: string[]
  stars: { x: number; y: number; phase: number; speed: number }[]
  clouds: { x: number; y: number; len: number; speed: number }[]
  cars: { x: number; y: number; speed: number; color: string }[]
  layers: Building[][]
  sun: { x: number; y: number; r: number }
  last: number
}

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hex(color: string) {
  const n = parseInt(color.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function skyColor(t: number) {
  for (let i = 1; i < SKY.length; i++) {
    const [p1, c1] = SKY[i]
    const [p0, c0] = SKY[i - 1]
    if (t <= p1) {
      const k = (t - p0) / (p1 - p0)
      const a = hex(c0)
      const b = hex(c1)
      return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(',')})`
    }
  }
  return SKY[SKY.length - 1][1]
}

function buildLayer(
  rand: () => number,
  w: number,
  h: number,
  opts: { color: string; minH: number; maxH: number; minW: number; maxW: number; litChance: number; windows: boolean },
) {
  const buildings: Building[] = []
  let x = -4
  while (x < w + 4) {
    const bw = Math.floor(opts.minW + rand() * (opts.maxW - opts.minW))
    const bh = Math.floor(h * (opts.minH + rand() * (opts.maxH - opts.minH)))
    const windows: Building['windows'] = []
    if (opts.windows) {
      for (let wy = h - bh + 4; wy < h - 3; wy += 4) {
        for (let wx = x + 2; wx < x + bw - 2; wx += 3) {
          windows.push({
            x: wx,
            y: wy,
            lit: rand() < opts.litChance,
            color: WINDOW_COLORS[Math.floor(rand() * WINDOW_COLORS.length)],
          })
        }
      }
    }
    buildings.push({ x, w: bw, h: bh, color: opts.color, windows, antenna: opts.windows && rand() < 0.25 })
    x += bw + Math.floor(rand() * 3)
  }
  return buildings
}

function buildScene(w: number, h: number): Scene {
  const rand = mulberry32(2026)
  const bands = Array.from({ length: h }, (_, y) => skyColor(Math.floor(y / 3) * 3 / h))
  return {
    w,
    h,
    bands,
    stars: Array.from({ length: Math.floor((w * h) / 380) }, () => ({
      x: Math.floor(rand() * w),
      y: Math.floor(rand() * h * 0.45),
      phase: rand() * Math.PI * 2,
      speed: 0.6 + rand() * 2,
    })),
    clouds: Array.from({ length: 6 }, () => ({
      x: rand() * w,
      y: Math.floor(h * (0.18 + rand() * 0.32)),
      len: Math.floor(14 + rand() * 26),
      speed: 0.6 + rand() * 1.4,
    })),
    cars: Array.from({ length: 5 }, (_, i) => ({
      x: rand() * w,
      y: Math.floor(h * (0.4 + rand() * 0.18)),
      speed: (6 + rand() * 10) * (i % 2 ? -1 : 1),
      color: i % 2 ? '#ff5f7e' : '#7ae7ff',
    })),
    layers: [
      buildLayer(rand, w, h, { color: '#3d1d5c', minH: 0.34, maxH: 0.56, minW: 8, maxW: 20, litChance: 0, windows: false }),
      buildLayer(rand, w, h, { color: '#26123f', minH: 0.24, maxH: 0.46, minW: 10, maxW: 24, litChance: 0.16, windows: true }),
      buildLayer(rand, w, h, { color: '#140a24', minH: 0.12, maxH: 0.34, minW: 14, maxW: 32, litChance: 0.34, windows: true }),
    ],
    sun: { x: Math.floor(w * 0.64), y: Math.floor(h * 0.6), r: Math.floor(Math.min(w, h) * 0.17) },
    last: 0,
  }
}

function drawSun(ctx: CanvasRenderingContext2D, s: Scene) {
  const { x, y, r } = s.sun
  for (let dy = -r; dy <= r; dy++) {
    const below = dy > 0
    if (below && dy % 5 < Math.ceil((dy / r) * 3)) continue
    const half = Math.floor(Math.sqrt(r * r - dy * dy))
    const k = (dy + r) / (2 * r)
    ctx.fillStyle = `rgb(255,${Math.round(224 - k * 130)},${Math.round(138 - k * 20)})`
    ctx.fillRect(x - half, y + dy, half * 2, 1)
  }
}

function draw(ctx: CanvasRenderingContext2D, s: Scene, t: number) {
  const dt = s.last ? Math.min(t - s.last, 0.2) : 0
  s.last = t

  s.bands.forEach((color, y) => {
    ctx.fillStyle = color
    ctx.fillRect(0, y, s.w, 1)
  })

  for (const star of s.stars) {
    const a = 0.25 + 0.75 * Math.max(0, Math.sin(t * star.speed + star.phase))
    ctx.fillStyle = `rgba(255,240,255,${a.toFixed(2)})`
    ctx.fillRect(star.x, star.y, 1, 1)
  }

  drawSun(ctx, s)

  ctx.fillStyle = 'rgba(255,190,220,0.35)'
  for (const cloud of s.clouds) {
    cloud.x += cloud.speed * dt
    if (cloud.x > s.w + 10) cloud.x = -cloud.len - 10
    ctx.fillRect(Math.floor(cloud.x), cloud.y, cloud.len, 1)
    ctx.fillRect(Math.floor(cloud.x + cloud.len * 0.25), cloud.y - 1, Math.floor(cloud.len * 0.5), 1)
  }

  s.layers.forEach((layer, index) => {
    if (index === 1) {
      ctx.fillStyle = 'rgba(255,120,160,0.08)'
      ctx.fillRect(0, Math.floor(s.h * 0.5), s.w, Math.floor(s.h * 0.5))
      for (const car of s.cars) {
        car.x += car.speed * dt
        if (car.x > s.w + 4) car.x = -4
        if (car.x < -4) car.x = s.w + 4
        const cx = Math.floor(car.x)
        ctx.fillStyle = car.color
        ctx.fillRect(cx, car.y, 2, 1)
        ctx.fillStyle = 'rgba(255,255,255,0.25)'
        ctx.fillRect(car.speed > 0 ? cx - 3 : cx + 2, car.y, 3, 1)
      }
    }
    for (const b of layer) {
      ctx.fillStyle = b.color
      ctx.fillRect(b.x, s.h - b.h, b.w, b.h)
      if (b.antenna) {
        const ax = b.x + Math.floor(b.w / 2)
        ctx.fillRect(ax, s.h - b.h - 5, 1, 5)
        if (Math.sin(t * 3 + b.x) > 0) {
          ctx.fillStyle = '#ff3b5c'
          ctx.fillRect(ax, s.h - b.h - 6, 1, 1)
        }
      }
      for (const win of b.windows) {
        if (Math.random() < 0.0004) win.lit = !win.lit
        if (!win.lit) continue
        ctx.fillStyle = win.color
        ctx.fillRect(win.x, win.y, index === 2 ? 2 : 1, 2)
      }
    }
  })
}

export function Wallpaper() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let scene = buildScene(1, 1)
    let raf = 0
    let lastFrame = 0

    const setup = () => {
      canvas.width = Math.ceil(window.innerWidth / PX)
      canvas.height = Math.ceil(window.innerHeight / PX)
      scene = buildScene(canvas.width, canvas.height)
      draw(ctx, scene, performance.now() / 1000)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - lastFrame < 66) return
      lastFrame = now
      draw(ctx, scene, now / 1000)
    }

    setup()
    if (!reduceMotion) raf = requestAnimationFrame(loop)
    window.addEventListener('resize', setup)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', setup)
    }
  }, [])

  return <canvas ref={ref} className="wallpaper" aria-hidden="true" />
}
