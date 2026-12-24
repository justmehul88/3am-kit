"use client"

import * as React from "react"
import { useReveal, card, between, strong, small, row, rise, c, num } from "@/registry/3am/lib/kit"

export interface RankListProps {
  /** Heading above the list. */
  title?: string
  /** Word after the numbers. */
  unit?: string
  /** Names and values. The longest bar is the biggest value. */
  items?: Array<{ name: string; value: number }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_RANK_LIST_ITEMS: NonNullable<RankListProps["items"]> = [
  { name: "Old Harbor", value: 18420 },
  { name: "Market Hall", value: 15210 },
  { name: "University", value: 11870 },
  { name: "North Gate", value: 7340 },
  { name: "Mill Road", value: 4980 },
]

/**
 * A top list where the row is the chart.
 *
 * Keyboard and screen readers: An ordered list with every value written out.
 *
 * When not to use it: Skip it when the order does not matter.
 *
 * @example
 * <RankList
 *   title="Busiest stations"
 *   unit="Riders today"
 *   items={[
 *     { name: "Old Harbor", value: 18420 },
 *     { name: "Market Hall", value: 15210 },
 *   ]}
 * />
 */
export function RankList({
  title = "Busiest stations",
  items = DEFAULT_RANK_LIST_ITEMS,
  unit = "Riders today",
  style,
}: RankListProps) {
  const [ref, shown] = useReveal()
  const list = [...items].sort((a: any, b: any) => b.value - a.value),
    max = Math.max(1, ...list.map((i: any) => i.value))
  return (
    <div ref={ref} style={{ ...style, ...card, padding: "18px 18px 10px" }}>
      <div style={{ ...between, marginBottom: 10 }}>
        <span style={strong}>{title}</span>
        <span style={small}>{unit}</span>
      </div>
      <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {list.map((i: any, k: number) => (
          <li
            key={k}
            className="kit-row"
            style={{ position: "relative", ...row, height: 40, padding: "0 10px", marginBottom: 4, ...rise(k, shown) }}
          >
            <span
              aria-hidden
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: shown ? (i.value / max) * 100 + "%" : "0%",
                transition: "width .7s cubic-bezier(.2,.8,.2,1) " + (120 + k * 70) + "ms",
                background: k === 0 ? "color-mix(in srgb, " + c.arc + " 24%, transparent)" : c.raised,
                borderRadius: 0,
              }}
            />
            <span style={{ ...num, position: "relative", width: 16, color: k === 0 ? c.arc : c.dim }}>{k + 1}</span>
            <span
              style={{
                position: "relative",
                flex: 1,
                minWidth: 0,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {i.name}
            </span>
            <span style={{ ...num, position: "relative" }}>{i.value.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
