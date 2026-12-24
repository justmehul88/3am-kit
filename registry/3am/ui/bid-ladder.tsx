"use client"

import * as React from "react"
import { useReveal, series, num, c, card, between, strong, small } from "@/registry/3am/lib/kit"

export interface BidLadderProps {
  /** Heading above the ladder. */
  title?: string
  /** Price in the center. */
  middle?: number
  /** Difference between two rows. */
  step?: number
  /** Rows on each side. */
  depth?: number
  /** Any number. Changes the sample amounts. */
  seed?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Buyers and sellers, side by side.
 *
 * Keyboard and screen readers: Every price and amount is text, so the bars are extra.
 *
 * When not to use it: Skip it on very small cards. It needs room for its rows.
 *
 * @example
 * <BidLadder
 *   title="Open orders"
 *   middle={18.42}
 *   step={0.02}
 *   depth={7}
 * />
 */
export function BidLadder({ title = "Open orders", middle = 18.42, step = 0.02, seed = 5, depth = 7, style }: BidLadderProps) {
  const [ref, shown] = useReveal()
  const s = React.useMemo(() => series(seed, depth * 2, 60, 46), [seed, depth])
  const max = Math.max(...s)
  const cell = (v: number, i: number, buy: boolean) => (
    <div
      key={i}
      className="kit-row"
      style={{
        position: "relative",
        height: 30,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: buy ? "row" : "row-reverse",
        padding: "0 10px",
        ...num,
      }}
    >
      <span
        aria-hidden
        style={
          {
            position: "absolute",
            top: 3,
            bottom: 3,
            [buy ? "right" : "left"]: 0,
            width: shown ? (v / max) * 100 + "%" : "0%",
            background: buy ? c.good : c.bad,
            opacity: 0.16,
            borderRadius: 0,
            transition: "width .6s cubic-bezier(.2,.8,.2,1) " + i * 40 + "ms",
          } as any
        }
      />
      <span style={{ position: "relative", color: c.soft }}>{Math.round(v * 10).toLocaleString("en-US")}</span>
      <span style={{ position: "relative", color: buy ? c.good : c.bad }}>
        {(middle + (buy ? -1 : 1) * step * (i + 1)).toFixed(2)}
      </span>
    </div>
  )
  return (
    <div ref={ref} style={{ ...style, ...card, padding: "18px 10px 10px" }}>
      <div style={{ ...between, padding: "0 10px 14px" }}>
        <span style={strong}>{title}</span>
        <span style={num}>{middle.toFixed(2)}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
        <div>
          <div style={{ ...between, ...small, padding: "0 10px 6px" }}>
            <span>Amount</span>
            <span>Buy</span>
          </div>
          {s.slice(0, depth).map((v, i) => cell(v, i, true))}
        </div>
        <div>
          <div style={{ ...between, ...small, padding: "0 10px 6px" }}>
            <span>Sell</span>
            <span>Amount</span>
          </div>
          {s.slice(depth).map((v, i) => cell(v, i, false))}
        </div>
      </div>
    </div>
  )
}
