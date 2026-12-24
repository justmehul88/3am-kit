"use client"

import * as React from "react"
import { useInView } from "framer-motion"
import { useStill, c } from "@/registry/3am/lib/kit"

const tau = Math.PI * 2,
  wave = (v: number) => (Math.sin(v * tau) + 1) / 2,
  fall = (v: number, w: number) => Math.max(0, 1 - (((v % 1) + 1) % 1) / w)

const patterns: Record<string, (x: number, y: number, t: number) => number> = {
  tide: (x, y, t) => wave(t - x * 0.14 + Math.sin(y) * 0.06),
  rain: (x, y, t) => fall(t - y / 6 + ((x * 3) % 5) / 5, 0.45),
  beacon: (x, y, t) => fall(t - (Math.atan2(y - 2, x - 2) / tau + 0.5), 0.5),
  bloom: (x, y, t) => fall(t - Math.hypot(x - 2, y - 2) / 4.2, 0.45),
  stairs: (x, y, t) => (4 - y <= Math.floor((((t * 6 + 5 - x) % 6) + 6) % 6) ? 0.95 : 0),
  weave: (x, y, t) => wave(t + ((x + y) % 2) * 0.5),
  snake: (x, y, t) => fall(t - (y * 5 + (y % 2 ? 4 - x : x)) / 25, 0.32),
  cross: (x, y, t) => (x === 2 || y === 2 ? wave(t - (Math.abs(x - 2) + Math.abs(y - 2)) * 0.18) : 0),
  border: (x, y, t) => {
    if (x > 0 && x < 4 && y > 0 && y < 4) return 0
    const p = y === 0 ? x : x === 4 ? 4 + y : y === 4 ? 12 - x : 16 - y
    return fall(t - p / 16, 0.5)
  },
  bars: (x, y, t) => (4 - y < 1 + wave(t + x * 0.27) * 4 ? 0.95 : 0),
  blink: (x, y, t) => wave(t + ((x * 7 + y * 11) % 13) / 13),
  gate: (x, y, t) => (Math.abs(x - 2) <= wave(t) * 2.4 ? 0.9 : 0),
  heart: (x, y, t) => {
    const on = [
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0],
    ][y][x]
    return on ? 0.35 + 0.65 * Math.pow(wave(t * 2), 3) : 0
  },
  corners: (x, y, t) => fall(t - ((x > 2 ? 1 : 0) + (y > 2 ? (x > 2 ? 1 : 3) : 0)) / 4, 0.6) * (x !== 2 && y !== 2 ? 1 : 0),
  slope: (x, y, t) => fall(t - (x + y) / 9, 0.4),
  orbit: (x, y, t) => Math.max(0, 1 - Math.hypot(x - 2 - Math.cos(t * tau) * 1.7, y - 2 - Math.sin(t * tau) * 1.7) / 1.5),
  scan: (x, y, t) => Math.max(0, 1 - Math.abs(y - wave(t) * 4) / 1.2),
  fold: (x, y, t) => fall(t - Math.min(x, 4 - x, y, 4 - y) / 4, 0.5),
  drift: (x, y, t) => wave(t - (x * 0.2 - y * 0.12)) * wave(t * 2 + y * 0.2),
}

export interface DotGridProps {
  /** Which of the nineteen patterns to play. */
  pattern?:
    | "tide"
    | "rain"
    | "beacon"
    | "bloom"
    | "stairs"
    | "weave"
    | "snake"
    | "cross"
    | "border"
    | "bars"
    | "blink"
    | "gate"
    | "heart"
    | "corners"
    | "slope"
    | "orbit"
    | "scan"
    | "fold"
    | "drift"
  /** Width in pixels. */
  size?: number
  /** Time for one full loop. */
  seconds?: number
  /** Square dots instead of round ones. */
  square?: boolean
  /** What screen readers hear. */
  label?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Twenty-five dots in nineteen patterns.
 *
 * Keyboard and screen readers: Announced as a status with your label.
 *
 * When not to use it: Use one pattern per page. Several at once compete for attention.
 *
 * @example
 * <DotGrid
 *   pattern="tide"
 *   size={56}
 *   seconds={1.6}
 *   label="Loading"
 * />
 */
export function DotGrid({ pattern = "tide", size = 56, seconds = 1.6, square = false, label = "Loading", style }: DotGridProps) {
  const still = useStill()
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  React.useEffect(() => {
    const dots = ref.current?.children
    if (still || !inView || !dots) return
    const f = patterns[pattern] || patterns.tide
    let id = 0
    const tick = (now: number) => {
      const t = (now / 1000 / seconds) % 1
      for (let i = 0; i < dots.length; i++)
        (dots[i] as HTMLElement).style.opacity = String(0.12 + 0.88 * Math.min(1, f(i % 5, Math.floor(i / 5), t)))
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [pattern, seconds, still, inView])
  const f = patterns[pattern] || patterns.tide
  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      style={{ ...style, width: size, height: size, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: size * 0.07 }}
    >
      {Array.from({ length: 25 }, (_, i) => (
        <span
          key={i}
          style={{
            borderRadius: 0,
            background: c.arc,
            opacity: Number((0.12 + 0.88 * Math.min(1, f(i % 5, Math.floor(i / 5), 0.3))).toFixed(3)),
          }}
        />
      ))}
    </div>
  )
}
