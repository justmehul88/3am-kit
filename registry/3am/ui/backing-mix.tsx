"use client"

import * as React from "react"
import { useReveal, c, card, between, strong, num, row } from "@/registry/3am/lib/kit"

export interface BackingMixProps {
  /** Heading above the bar. */
  title?: string
  /** The full amount in words. */
  total?: string
  /** Parts and their share in percent. */
  items?: Array<{ name: string; share: number }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_BACKING_MIX_ITEMS: NonNullable<BackingMixProps["items"]> = [
  { name: "Government bonds", share: 46 },
  { name: "Property", share: 27 },
  { name: "Cash", share: 18 },
  { name: "Gold", share: 9 },
]

/**
 * What a total is made of.
 *
 * Keyboard and screen readers: Every share is written next to its color.
 *
 * When not to use it: Shares should add up to 100. If they do not, use Rank List.
 *
 * @example
 * <BackingMix
 *   title="What backs this fund"
 *   total="$8.4M"
 *   items={[
 *     { name: "Government bonds", share: 46 },
 *     { name: "Property", share: 27 },
 *   ]}
 * />
 */
export function BackingMix({
  title = "What backs this fund",
  total = "$8.4M",
  items = DEFAULT_BACKING_MIX_ITEMS,
  style,
}: BackingMixProps) {
  const [ref, shown] = useReveal()
  const [on, setOn] = React.useState<number | null>(null)
  const sum = items.reduce((n: number, i: any) => n + i.share, 0) || 1
  const tone = (i: number) =>
    "color-mix(in srgb, " + c.arc + " " + Math.max(18, 100 - i * (82 / Math.max(1, items.length - 1))) + "%, " + c.control + ")"
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
      <div style={{ ...between, marginBottom: 16 }}>
        <span style={strong}>{title}</span>
        <span style={num}>{total}</span>
      </div>
      <div aria-hidden style={{ display: "flex", gap: 3, height: 44, marginBottom: 14 }}>
        {items.map((i: any, k: number) => (
          <span
            key={k}
            onPointerEnter={() => setOn(k)}
            onPointerLeave={() => setOn(null)}
            style={{
              flex: i.share,
              borderRadius: 0,
              background: tone(k),
              opacity: on === null || on === k ? 1 : 0.35,
              transformOrigin: "left",
              transform: shown ? "none" : "scaleX(0)",
              transition: "opacity .15s, transform .7s cubic-bezier(.2,.8,.2,1) " + k * 80 + "ms",
            }}
          />
        ))}
      </div>
      {items.map((i: any, k: number) => (
        <div
          key={k}
          onPointerEnter={() => setOn(k)}
          onPointerLeave={() => setOn(null)}
          style={{ ...row, height: 32, opacity: on === null || on === k ? 1 : 0.5 }}
        >
          <span aria-hidden style={{ width: 10, height: 10, borderRadius: 0, background: tone(k) }} />
          <span style={{ flex: 1 }}>{i.name}</span>
          <span style={{ ...num, color: c.soft }}>{Math.round((i.share / sum) * 100)}%</span>
        </div>
      ))}
    </div>
  )
}
