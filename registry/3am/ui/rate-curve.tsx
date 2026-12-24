"use client"

import * as React from "react"
import { useReveal, card, between, strong, num, c, wipe } from "@/registry/3am/lib/kit"

export interface RateCurveProps {
  /** Heading above the curve. */
  title?: string
  /** Name of the slider. */
  label?: string
  /** Rate when nothing is in use. */
  base?: number
  /** Point where the rate starts to climb fast. */
  bend?: number
  /** Rate when everything is in use. */
  top?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * See a cost climb as demand grows.
 *
 * Keyboard and screen readers: A real slider with a label, so arrow keys work.
 *
 * When not to use it: Skip it for rates that never change. Fact Table is clearer.
 *
 * @example
 * <RateCurve
 *   title="What borrowing costs"
 *   label="Money lent out"
 *   base={1.5}
 *   bend={80}
 * />
 */
export function RateCurve({
  title = "What borrowing costs",
  label = "Money lent out",
  base = 1.5,
  bend = 80,
  top = 38,
  style,
}: RateCurveProps) {
  const [ref, shown] = useReveal()
  const [use, setUse] = React.useState(62)
  const rate = (u: number) => (u <= bend ? base + (u / bend) * 4 : base + 4 + ((u - bend) / (100 - bend)) * (top - base - 4))
  const y = (r: number) => 150 - (r / top) * 140
  const line = Array.from({ length: 51 }, (_, i) => (i ? "L" : "M") + i * 8 + " " + y(rate(i * 2)).toFixed(1)).join(" ")
  const hot = use > bend
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
      <div style={{ ...between, marginBottom: 12 }}>
        <span style={strong}>{title}</span>
        <span style={{ ...num, fontSize: 22, fontWeight: 400, color: hot ? c.bad : c.arc, transition: "color .24s" }}>
          {rate(use).toFixed(1)}%
        </span>
      </div>
      <svg
        aria-hidden
        viewBox="0 0 400 156"
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height: 156, ...wipe(shown) }}
      >
        <rect x={bend * 4} y={0} width={400 - bend * 4} height={156} fill={c.bad} opacity={0.08} />
        <line x1={0} x2={400} y1={150} y2={150} stroke={c.line} vectorEffect="non-scaling-stroke" />
        <path d={line} fill="none" stroke={c.soft} strokeWidth={2} vectorEffect="non-scaling-stroke" />
        <line
          x1={use * 4}
          x2={use * 4}
          y1={y(rate(use))}
          y2={150}
          stroke={hot ? c.bad : c.arc}
          style={{ transition: "stroke .24s" }}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <label style={{ display: "block", marginTop: 14 }}>
        <span style={{ ...between }}>
          <span style={{ color: c.soft }}>{label}</span>
          <span style={num}>{use}%</span>
        </span>
        <input
          className="kit-field"
          type="range"
          min={0}
          max={100}
          value={use}
          onChange={(e) => setUse(Number(e.target.value))}
          style={{ width: "100%", height: 32, margin: 0, accentColor: c.arc }}
        />
      </label>
    </div>
  )
}
