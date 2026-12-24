"use client"

import * as React from "react"
import { useReveal, card, between, strong, num, c, bare } from "@/registry/3am/lib/kit"

export interface SectorMapProps {
  /** Heading above the map. */
  title?: string
  /** Groups, their size and their change. */
  items?: Array<{ name: string; size: number; change: number }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_SECTOR_MAP_ITEMS: NonNullable<SectorMapProps["items"]> = [
  { name: "Energy", size: 28, change: 2.6 },
  { name: "Transport", size: 22, change: -1.4 },
  { name: "Food", size: 17, change: 0.8 },
  { name: "Health", size: 15, change: 3.1 },
  { name: "Homes", size: 11, change: -2.7 },
  { name: "Media", size: 9, change: 0.3 },
  { name: "Travel", size: 8, change: 1.2 },
  { name: "Water", size: 5, change: -0.6 },
]

/**
 * Size shows weight, color shows change.
 *
 * Keyboard and screen readers: Every tile is a button with its name and change as text.
 *
 * When not to use it: Skip it when sizes are almost equal. Rank List compares them better.
 *
 * @example
 * <SectorMap
 *   title="Where money moved today"
 *   items={[
 *     { name: "Energy", size: 28, change: 2.6 },
 *     { name: "Transport", size: 22, change: -1.4 },
 *   ]}
 * />
 */
export function SectorMap({ title = "Where money moved today", items = DEFAULT_SECTOR_MAP_ITEMS, style }: SectorMapProps) {
  const [ref, shown] = useReveal()
  const [pick, setPick] = React.useState(0)
  const big = [...items].sort((a: any, b: any) => b.size - a.size)
  const rows: any[][] = []
  let left = big.slice()
  const total = big.reduce((n: number, i: any) => n + i.size, 0) || 1
  while (left.length) {
    const take: any[] = []
    let sum = 0
    while (left.length && (sum < total / 3.2 || !take.length)) {
      const i = left.shift()!
      take.push(i)
      sum += i.size
    }
    rows.push(take)
  }
  const now = big[Math.min(pick, big.length - 1)]
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 16 }}>
      <div style={{ ...between, marginBottom: 14 }}>
        <span style={strong}>{title}</span>
        {now && (
          <span style={{ ...num, color: c.soft }}>
            {now.name}{" "}
            <span style={{ color: now.change < 0 ? c.bad : c.good }}>
              {now.change < 0 ? "" : "+"}
              {now.change}%
            </span>
          </span>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, height: 280 }}>
        {rows.map((r, k) => (
          <div key={k} style={{ display: "flex", gap: 4, flex: r.reduce((n, i) => n + i.size, 0), minHeight: 0 }}>
            {r.map((i) => {
              const id = big.indexOf(i)
              const force = Math.min(60, 14 + Math.abs(i.change) * 11)
              return (
                <button
                  className="kit-btn"
                  type="button"
                  key={i.name}
                  onPointerEnter={() => setPick(id)}
                  onFocus={() => setPick(id)}
                  style={{
                    ...bare,
                    flex: i.size,
                    minWidth: 0,
                    padding: 8,
                    borderRadius: 0,
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "flex-end",
                    background: "color-mix(in srgb, " + (i.change < 0 ? c.bad : c.good) + " " + force + "%, " + c.raised + ")",
                    boxShadow: "inset 0 0 0 1px " + (id === pick ? c.text : "transparent"),
                    opacity: shown ? 1 : 0,
                    transform: shown ? "none" : "scale(.92)",
                    transition:
                      "box-shadow .18s cubic-bezier(.2,.8,.2,1), filter .2s, opacity .4s cubic-bezier(.2,.8,.2,1) " +
                      id * 45 +
                      "ms, transform .4s cubic-bezier(.2,.8,.2,1) " +
                      id * 45 +
                      "ms",
                  }}
                >
                  <span
                    style={{ fontSize: 13, fontWeight: 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
                  >
                    {i.name}
                  </span>
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
