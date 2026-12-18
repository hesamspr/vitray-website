'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useMotionValueEvent, useScroll } from 'motion/react'
import { DaanaMark } from '@/components/ui/daana-mark'
import { useTranslation } from '@/hooks/useTranslation'
import { cn } from '@/lib/utils'

/* The four products as one 2×2 jigsaw: the board stays sticky while the copy scrolls
   past it, and each product's piece lands as its block reaches the reading line
   (data-path order: Plex → BI → Pulse → Daana). */

type PieceDef = {
  id: 'plex' | 'bi' | 'pulse' | 'daana'
  color: string
  /** column/row in reading order: column 0 is the reading-start side */
  cell: [number, number]
  /** where the piece floats before it lands (viewBox units, reading-start = +x) and its tilt */
  from: [number, number, number]
  logo: string | null
  href: string
  /** number of puzzle_<id>_b<n> bullet keys in the locale files */
  bullets: number
}

const PIECES: PieceDef[] = [
  { id: 'plex', color: '#3B82F6', cell: [0, 0], from: [150, -120, 14], logo: '/product logos/plex fav white.png', href: '/plex', bullets: 4 },
  { id: 'bi', color: '#14B8A6', cell: [1, 0], from: [-170, -90, -12], logo: '/fav.png', href: '/bi-solution', bullets: 3 },
  { id: 'pulse', color: '#EA580C', cell: [0, 1], from: [160, 140, -10], logo: '/product logos/Pulse Fav W.png', href: '/pulse', bullets: 4 },
  { id: 'daana', color: '#8B5CF6', cell: [1, 1], from: [-150, 150, 12], logo: null, href: '/daana', bullets: 3 },
]

const STEPS = 6 // intro, one per product, complete
const VB = 560 // viewBox size
const C = 200 // cell size
const O = 80 // board offset inside the viewBox (room for pieces floating in)
const S = 104 // tab scale
const pct = (v: number) => `${(v / VB) * 100}%`

/* ── jigsaw geometry (same tab curve as the print catalogue's puzzle) ── */
const TAB = [
  [0.43, 0, 0.44, 0.08, 0.41, 0.13],
  [0.36, 0.2, 0.38, 0.32, 0.5, 0.32],
  [0.62, 0.32, 0.64, 0.2, 0.59, 0.13],
  [0.56, 0.08, 0.57, 0, 0.63, 0],
]
const f = (v: number) => +v.toFixed(2)
function edge(x0: number, y0: number, x1: number, y1: number, nx: number, ny: number, k: number) {
  if (!k) return `L${f(x1)} ${f(y1)}`
  const L = Math.hypot(x1 - x0, y1 - y0)
  const dx = (x1 - x0) / L
  const dy = (y1 - y0) / L
  const pt = (u: number, v: number) => {
    const a = 0.5 * L + (u - 0.5) * S
    const b = v * S * k
    return `${f(x0 + dx * a + nx * b)} ${f(y0 + dy * a + ny * b)}`
  }
  let d = `L${pt(0.37, 0)}`
  for (const s of TAB) d += `C${pt(s[0], s[1])} ${pt(s[2], s[3])} ${pt(s[4], s[5])}`
  return `${d}L${f(x1)} ${f(y1)}`
}
type Sides = { t: number; r: number; b: number; l: number }
function piecePath(x: number, y: number, k: Sides) {
  return (
    `M${f(x)} ${f(y)}` +
    edge(x, y, x + C, y, 0, -1, k.t) +
    edge(x + C, y, x + C, y + C, 1, 0, k.r) +
    edge(x + C, y + C, x, y + C, 0, 1, k.b) +
    edge(x, y + C, x, y, -1, 0, k.l) +
    'Z'
  )
}
// +1 = tab outwards, -1 = slot. vE: edge between the two columns per row; hE: edge between rows per column.
const vE = [1, -1]
const hE = [-1, 1]
const sidesOf = (c: number, r: number): Sides => ({
  t: r === 1 ? -hE[c] : 0,
  b: r === 0 ? hE[c] : 0,
  l: c === 1 ? -vE[r] : 0,
  r: c === 0 ? vE[r] : 0,
})

/** Geometry in physical (left-to-right) coordinates for the current reading direction. */
function layout(rtl: boolean) {
  return PIECES.map((p) => {
    const c = rtl ? 1 - p.cell[0] : p.cell[0]
    const r = p.cell[1]
    const x = O + c * C
    const y = O + r * C
    const sign = rtl ? 1 : -1
    return {
      ...p,
      d: piecePath(x, y, sidesOf(c, r)),
      cx: x + C / 2 + (c ? 6 : -6),
      cy: y + C / 2 + (r ? 6 : -6),
      fromX: p.from[0] * sign,
      fromY: p.from[1],
      tilt: p.from[2] * sign,
    }
  })
}

export function SolutionsPuzzle() {
  const { t, lang } = useTranslation()
  const rtl = lang !== 'en'
  const pieces = layout(rtl)

  /* Ordinary page scroll: the copy column scrolls, the board sticks beside it (above it on
     mobile). A step becomes active once its top crosses the reading line; every piece up to
     the active step is placed. Steps: 0 = intro, 1–4 = one per product, 5 = complete. */
  const stepRefs = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)
  const { scrollY } = useScroll()
  const update = () => {
    const desktop = window.matchMedia('(min-width: 768px)').matches
    const line = window.innerHeight * (desktop ? 0.55 : 0.72)
    let a = 0
    stepRefs.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top < line) a = i
    })
    setActive(a)
  }
  useMotionValueEvent(scrollY, 'change', update)
  useEffect(() => {
    const raf = requestAnimationFrame(update)
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', update)
    }
  }, [])

  const complete = active >= STEPS - 1
  const focusIdx = active >= 1 && active <= PIECES.length ? active - 1 : -1
  const stepRef = (i: number) => (el: HTMLElement | null) => {
    stepRefs.current[i] = el
  }

  return (
    <div className="relative grid grid-cols-1 overflow-x-clip md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12">
      {/* ── board: sticky; first in the DOM so it sits above the copy on mobile ── */}
      <div className="sticky top-14 z-10 -mx-4 flex h-[40svh] items-center justify-center bg-gradient-to-b from-background from-80% to-transparent px-4 pb-6 pt-2 md:top-0 md:order-2 md:mx-0 md:h-[100svh] md:self-start md:bg-none md:p-0">
        <div className="relative aspect-square h-full md:h-auto md:w-full md:max-w-[min(100%,70svh)]" aria-hidden="true">
          {/* empty slots, labelled with the gap each product fills */}
          <svg viewBox={`0 0 ${VB} ${VB}`} className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <clipPath id="pz-board">
                <rect x={O} y={O} width={2 * C} height={2 * C} rx={22} />
              </clipPath>
            </defs>
            {pieces.map((p) => (
              <path key={p.id} d={p.d} clipPath="url(#pz-board)" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth={1.2} strokeDasharray="5 7" />
            ))}
          </svg>
          {pieces.map((p, i) => (
            <span
              key={p.id}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] text-slate-600 transition-opacity duration-300 md:text-[13px]',
                active >= i + 1 && 'opacity-0',
              )}
              style={{ left: pct(p.cx), top: pct(p.cy) }}
            >
              {t(`home.puzzle_${p.id}_gap`)}
            </span>
          ))}

          {/* pieces */}
          {pieces.map((p, i) => {
            const placed = active >= i + 1
            const dimmed = focusIdx !== -1 && focusIdx !== i
            return (
              <div
                key={p.id}
                className="absolute inset-0 will-change-transform motion-safe:transition-[transform,opacity] motion-safe:duration-[900ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  opacity: placed ? 1 : 0,
                  transform: placed ? 'none' : `translate(${pct(p.fromX)}, ${pct(p.fromY)}) rotate(${p.tilt}deg)`,
                  transformOrigin: `${pct(p.cx)} ${pct(p.cy)}`,
                }}
              >
                <svg viewBox={`0 0 ${VB} ${VB}`} className="absolute inset-0 h-full w-full overflow-visible">
                  <defs>
                    <filter id={`pz-blur-${p.id}`} x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="18" />
                    </filter>
                    <linearGradient id={`pz-fill-${p.id}`} x1={p.cx > VB / 2 ? 1 : 0} y1={p.cy > VB / 2 ? 1 : 0} x2={p.cx > VB / 2 ? 0 : 1} y2={p.cy > VB / 2 ? 0 : 1}>
                      <stop offset="0" stopColor={p.color} stopOpacity={0.38} />
                      <stop offset="1" stopColor={p.color} stopOpacity={0.06} />
                    </linearGradient>
                  </defs>
                  <g clipPath="url(#pz-board)">
                    {/* one-shot glow as the piece lands */}
                    {placed && <path d={p.d} fill={p.color} filter={`url(#pz-blur-${p.id})`} className="opacity-0 motion-safe:animate-puzzle-land" />}
                    {complete && (
                      <path
                        d={p.d}
                        fill={p.color}
                        filter={`url(#pz-blur-${p.id})`}
                        className="opacity-0 motion-safe:animate-puzzle-pulse"
                        style={{ animationDelay: `${i * 0.9}s` }}
                      />
                    )}
                    <path d={p.d} fill="#07080d" />
                    <path d={p.d} fill={`url(#pz-fill-${p.id})`} stroke={p.color} strokeWidth={1.6} strokeLinejoin="round" />
                    {/* dims the pieces that aren't in focus; the solid backing above keeps the slot hidden */}
                    <path d={p.d} fill="#07080d" className="transition-opacity duration-500" style={{ opacity: dimmed ? 0.55 : 0 }} />
                  </g>
                </svg>
                <div
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center transition-opacity duration-500"
                  style={{ left: pct(p.cx), top: pct(p.cy), opacity: dimmed ? 0.45 : 1 }}
                >
                  <PieceLogo logo={p.logo} className="h-5 w-5 md:h-8 md:w-8" />
                  <span className="mt-1 font-display text-sm font-bold leading-tight text-white md:mt-2 md:text-[21px]">{t(`home.puzzle_${p.id}_name`)}</span>
                  <span className="mt-0.5 text-[10px] leading-tight md:mt-1 md:text-[13px]" style={{ color: p.color }}>
                    {t(`home.puzzle_${p.id}_verb`)}
                  </span>
                </div>
              </div>
            )
          })}

          {/* Vitray mark where the four pieces meet */}
          <div
            className={cn(
              'absolute left-1/2 top-1/2 grid h-[11%] w-[11%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] border-white/85 bg-[#05060b] transition-all duration-700',
              complete ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
            )}
          >
            <Image src="/fav.png" alt="" width={32} height={32} className="h-1/2 w-1/2 object-contain" />
          </div>
        </div>
      </div>

      {/* ── copy: real blocks that scroll past the board ── */}
      <div className="md:order-1">
        <Step ref={stepRef(0)} on={active === 0}>
          <Badge>{t('home.solutions_badge')}</Badge>
          <h2 className="mt-4 text-2xl font-bold tracking-tighter sm:text-3xl md:text-[40px] md:leading-[1.35]">{t('home.puzzle_title')}</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground md:text-base md:leading-8">{t('home.puzzle_lead')}</p>
        </Step>

        {pieces.map((p, i) => (
          <Step key={p.id} ref={stepRef(i + 1)} on={active === i + 1}>
            <div className="flex items-center gap-3 font-display text-[15px]" style={{ color: p.color }}>
              {t(`home.puzzle_${p.id}_num`)}
              <span className="h-px w-11 opacity-60" style={{ background: p.color }} />
            </div>
            <div
              className="mt-5 max-w-[460px] rounded-2xl border px-5 py-5 md:mt-6 md:px-6 md:py-6"
              style={{ borderColor: `${p.color}66`, background: `linear-gradient(135deg, ${p.color}24, transparent 70%)` }}
            >
              <div className="flex items-center gap-3">
                <PieceLogo logo={p.logo} className="h-7 w-7 md:h-8 md:w-8" />
                <h3 className="font-display text-xl font-bold text-white md:text-[28px]">{t(`home.puzzle_${p.id}_name`)}</h3>
                <span className="ms-auto rounded-full border px-2.5 py-0.5 text-xs" style={{ color: p.color, borderColor: `${p.color}73` }}>
                  {t(`home.puzzle_${p.id}_verb`)}
                </span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {Array.from({ length: p.bullets }, (_, k) => k + 1).map((n) => (
                  <li key={n} className="flex items-start gap-3 text-sm leading-7 text-slate-300 md:text-[15px]">
                    <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rotate-45 rounded-[1px]" style={{ background: p.color }} />
                    {t(`home.puzzle_${p.id}_b${n}`)}
                  </li>
                ))}
              </ul>
              <Link href={p.href} className="mt-3 inline-block border-b border-white/30 pb-0.5 text-[13px] text-white hover:border-white">
                {t('home.learn_more')}
              </Link>
            </div>
          </Step>
        ))}

        <Step ref={stepRef(STEPS - 1)} on={active === STEPS - 1}>
          <Badge>{t('home.puzzle_final_badge')}</Badge>
          <h2 className="mt-4 text-2xl font-bold tracking-tighter sm:text-3xl md:text-[40px] md:leading-[1.35]">{t('home.puzzle_final_title')}</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground md:text-base md:leading-8">{t('home.puzzle_final_body')}</p>
        </Step>
      </div>
    </div>
  )
}

function Step({ ref, on, children }: { ref: React.Ref<HTMLElement>; on: boolean; children: React.ReactNode }) {
  return (
    <section
      ref={ref}
      className={cn(
        'flex min-h-[60svh] flex-col justify-center py-10 transition-opacity duration-500 md:min-h-[85svh]',
        on ? 'opacity-100' : 'opacity-30',
      )}
    >
      {children}
    </section>
  )
}

function Badge({ children }: { children: React.ReactNode }) {
  return <div className="w-fit rounded-lg border border-border/60 px-4 py-1 text-sm text-muted-foreground">{children}</div>
}

function PieceLogo({ logo, className }: { logo: string | null; className?: string }) {
  if (!logo) return <DaanaMark className={className} />
  return <Image src={logo} alt="" width={32} height={32} className={cn('object-contain', className)} />
}
