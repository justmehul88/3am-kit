"use client"

import * as React from "react"
import { useReveal, series, card, between, strong, num, c, wipe } from "@/registry/3am/lib/kit"

export interface DepthChartProps {
  /** Heading above the chart. */
  title?: string
  /** Price in the center. */
  middle?: number
  /** Gap between buyers and sellers. */
  spread?: number
  /** Any number. Changes the sample shape. */
  seed?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * How many orders wait on each side.
 *
 * Keyboard and screen readers: Read out as one picture with a sentence that describes it.
 *
 * When not to use it: Skip it for people new to trading. Bid Ladder shows the same thing in numbers.
 *
 * @example
 * <DepthChart
 *   title="Orders waiting"
 *   middle={18.42}
 *   spread={0.05}
 *   seed={14}
 * />
 */
export function DepthChart({ title = "Orders waiting", middle = 18.42, spread = 0.05, seed = 14, style }: DepthChartProps) {
  const [ref, shown] = useReveal()
  const [at, setAt] = React.useState<number | null>(null)
  const n = 24
  const build = (s: number) => {
    let t = 0
    return series(s, n, 20, 18).map((v) => (t += v))
  }
  const buy = React.useMemo(() => build(seed), [seed]),
    sell = React.useMemo(() => build(seed + 3), [seed])
  const max = Math.max(buy[n - 1], sell[n - 1]),
    y = (v: number) => 170 - (v / max) * 155
  const stairs = (list: number[], left: boolean) => {
    let d = "M200 170"
    list.forEach((v, i) => {
      const x0 = 200 + (left ? -1 : 1) * (4 + i * 8),
        x1 = 200 + (left ? -1 : 1) * (4 + (i + 1) * 8)
      d += " L" + x0 + " " + y(v).toFixed(1) + " L" + x1 + " " + y(v).toFixed(1)
    })
    return d
  }
  const left = at !== null && at < 200,
    k = at === null ? 0 : Math.max(0, Math.min(n - 1, Math.floor((Math.abs(at - 200) - 4) / 8)))
  return (
    <div ref={ref} style={{ ...style, ...card, paddingTop: 20 }}>
      <div style={{ ...between, padding: "0 20px 12px" }}>
        <span style={strong}>{title}</span>
        <span style={{ ...num, color: at === null ? c.soft : left ? c.good : c.bad }}>
          {at === null
            ? "Middle " + middle.toFixed(2)
            : Math.round((left ? buy : sell)[k]).toLocaleString("en-US") +
              " at " +
              (middle + (left ? -1 : 1) * spread * (k + 1)).toFixed(2)}
        </span>
      </div>
      <svg
        role="img"
        aria-label={title}
        viewBox="0 0 400 170"
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height: 180, ...wipe(shown, true) }}
        onPointerLeave={() => setAt(null)}
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          setAt(((e.clientX - b.left) / b.width) * 400)
        }}
      >
        {[
          [buy, true, c.good],
          [sell, false, c.bad],
        ].map(([l, side, col]: any, i) => (
          <g key={i}>
            <path d={stairs(l, side) + (side ? " L4 170 Z" : " L396 170 Z")} fill={col} opacity={0.14} />
            <path d={stairs(l, side)} fill="none" stroke={col} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
          </g>
        ))}
        {at !== null && <line x1={at} x2={at} y1={0} y2={170} stroke={c.strong} vectorEffect="non-scaling-stroke" />}
      </svg>
    </div>
  )
}
