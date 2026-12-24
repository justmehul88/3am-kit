"use client"

import * as React from "react"
import { useStill, row, c, num, card } from "@/registry/3am/lib/kit"

export interface PriceTapeProps {
  /** Time for one full pass. */
  seconds?: number
  /** Names, prices and changes. */
  items?: Array<{ name: string; value: string; change: number }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_PRICE_TAPE_ITEMS: NonNullable<PriceTapeProps["items"]> = [
  { name: "Oats", value: "3.82", change: 1.1 },
  { name: "Silver", value: "31.04", change: -0.6 },
  { name: "Timber", value: "562.00", change: 2.3 },
  { name: "Sugar", value: "0.21", change: 0.4 },
  { name: "Nickel", value: "15.90", change: -1.8 },
  { name: "Honey", value: "7.45", change: 0.9 },
]

/**
 * Prices passing in one thin row.
 *
 * Keyboard and screen readers: Stops for reduced motion. Rises and falls have a sign, not only a color.
 *
 * When not to use it: Skip it for information people must catch. Moving text is easy to miss.
 *
 * @example
 * <PriceTape
 *   seconds={28}
 *   items={[
 *     { name: "Oats", value: "3.82", change: 1.1 },
 *     { name: "Silver", value: "31.04", change: -0.6 },
 *   ]}
 * />
 */
export function PriceTape({ items = DEFAULT_PRICE_TAPE_ITEMS, seconds = 28, style }: PriceTapeProps) {
  const still = useStill()
  const [pause, setPause] = React.useState(false)
  const set = (hidden: boolean) => (
    <div aria-hidden={hidden} style={{ display: "flex", flex: "none" }}>
      {items.map((i: any, k: number) => (
        <span key={k} style={{ ...row, height: 48, padding: "0 20px", borderRight: "1px solid " + c.line, whiteSpace: "nowrap" }}>
          <span style={{ color: c.soft }}>{i.name}</span>
          <span style={num}>{i.value}</span>
          <span style={{ ...num, color: i.change < 0 ? c.bad : c.good }}>
            {i.change < 0 ? "" : "+"}
            {i.change}%
          </span>
        </span>
      ))}
    </div>
  )
  return (
    <div
      onPointerEnter={() => setPause(true)}
      onPointerLeave={() => setPause(false)}
      style={{ ...style, ...card, borderRadius: 0 }}
    >
      <style>{"@keyframes kit-tape{to{transform:translateX(-50%)}}"}</style>
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: still ? "none" : "kit-tape " + seconds + "s linear infinite",
          animationPlayState: pause ? "paused" : "running",
        }}
      >
        {set(false)}
        {set(true)}
      </div>
    </div>
  )
}
