"use client"

import * as React from "react"
import { series, card, between, strong, row, num, c, small } from "@/registry/3am/lib/kit"

export interface RateHistoryProps {
  /** Heading above the chart. */
  title?: string
  /** Name of the first line. */
  first?: string
  /** Name of the second line. */
  second?: string
  /** How many months to show. */
  months?: number
  /** Any number. Changes the shape of the sample lines. */
  seed?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Two rates compared month by month.
 *
 * Keyboard and screen readers: Read out as one picture with a sentence that describes it.
 *
 * When not to use it: The lines are sample data. Replace them before you publish real figures.
 *
 * @example
 * <RateHistory
 *   title="Rates over time"
 *   first="Loan"
 *   second="Savings"
 *   months={24}
 * />
 */
export function RateHistory({
  title = "Rates over time",
  first = "Loan",
  second = "Savings",
  seed = 7,
  months = 24,
  style,
}: RateHistoryProps) {
  const [hover, setHover] = React.useState<number | null>(null)
  const a = React.useMemo(() => series(seed, months, 5, 0.9), [seed, months]),
    b = React.useMemo(() => series(seed + 4, months, 2.4, 0.5), [seed, months])
  const max = Math.max(...a, ...b),
    at = hover ?? months - 1
  return (
    <div style={{ ...style, ...card, padding: 20 }}>
      <div style={{ ...between, flexWrap: "wrap", marginBottom: 18 }}>
        <span style={strong}>{title}</span>
        <span style={{ ...row, ...num, gap: 16 }}>
          <span style={{ color: c.arc }}>
            {first} {a[at].toFixed(2)}%
          </span>
          <span style={{ color: c.soft }}>
            {second} {b[at].toFixed(2)}%
          </span>
        </span>
      </div>
      <div
        role="img"
        aria-label={title}
        onPointerLeave={() => setHover(null)}
        style={{ display: "flex", alignItems: "flex-end", height: 170, gap: 3 }}
      >
        {a.map((v, i) => (
          <div
            key={i}
            onPointerEnter={() => setHover(i)}
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              alignItems: "flex-end",
              position: "relative",
              opacity: hover === null || hover === i ? 1 : 0.45,
              transition: "opacity .15s",
            }}
          >
            <span
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: (v / max) * 100 + "%",
                borderRadius: 0,
                background: "color-mix(in srgb, " + c.arc + " 30%, " + c.surface + ")",
                borderTop: "2px solid " + c.arc,
                boxSizing: "border-box",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: (b[i] / max) * 100 + "%",
                background: c.control,
                borderTop: "2px solid " + c.soft,
                boxSizing: "border-box",
              }}
            />
          </div>
        ))}
      </div>
      <div style={{ ...between, ...small, marginTop: 10 }}>
        <span>{months} months ago</span>
        <span>Now</span>
      </div>
    </div>
  )
}
