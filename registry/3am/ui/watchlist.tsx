"use client"

import * as React from "react"
import { useReveal, bare, c, card, row, Icon, type, rise, strong, num } from "@/registry/3am/lib/kit"

export interface WatchlistProps {
  /** Hint inside the filter field. */
  placeholder?: string
  /** Names, prices and changes. */
  items?: Array<{ name: string; price: number; change: number }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_WATCHLIST_ITEMS: NonNullable<WatchlistProps["items"]> = [
  { name: "Copper", price: 9.12, change: 1.8 },
  { name: "Wheat", price: 214.5, change: -0.7 },
  { name: "Cotton", price: 1.74, change: 3.2 },
  { name: "Cocoa", price: 7.38, change: -2.4 },
  { name: "Rubber", price: 1.96, change: 0.4 },
]

/**
 * A price list you can search, sort and save.
 *
 * Keyboard and screen readers: The filter has a label, and the name of each star says what it will do.
 *
 * When not to use it: Skip it for fewer than four rows. The filter has nothing to do.
 *
 * @example
 * <Watchlist
 *   placeholder="Find a price"
 *   items={[
 *     { name: "Copper", price: 9.12, change: 1.8 },
 *     { name: "Wheat", price: 214.5, change: -0.7 },
 *   ]}
 * />
 */
export function Watchlist({ items = DEFAULT_WATCHLIST_ITEMS, placeholder = "Find a price", style }: WatchlistProps) {
  const [ref, shown] = useReveal()
  const [q, setQ] = React.useState("")
  const [by, setBy] = React.useState<"name" | "price" | "change">("change")
  const [saved, setSaved] = React.useState<string[]>([])
  const list = items
    .filter((i: any) => i.name.toLowerCase().includes(q.toLowerCase()))
    .sort((a: any, b: any) => (by === "name" ? a.name.localeCompare(b.name) : b[by] - a[by]))
  const grid: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "32px minmax(0,1fr) 84px 76px",
    alignItems: "center",
    padding: "0 14px",
  }
  const top = (key: any, label: string, right = false) => (
    <button
      className="kit-btn"
      type="button"
      aria-pressed={by === key}
      onClick={() => setBy(key)}
      style={{ ...bare, fontSize: 13, height: 32, color: by === key ? c.text : c.dim, textAlign: right ? "right" : "left" }}
    >
      {label}
    </button>
  )
  return (
    <div ref={ref} style={{ ...style, ...card, paddingBottom: 6 }}>
      <label style={{ ...row, padding: "0 16px", height: 48, borderBottom: "1px solid " + c.line, color: c.dim }}>
        <Icon name="search" />
        <input
          className="kit-field"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label={placeholder}
          placeholder={placeholder}
          style={{ ...type, fontSize: 16, flex: 1, minWidth: 0, height: 40, border: 0, background: "transparent", color: c.text }}
        />
      </label>
      <div style={grid}>
        <span />
        {top("name", "Name")}
        {top("price", "Price", true)}
        {top("change", "Today", true)}
      </div>
      {list.map((i: any, ix: number) => {
        const on = saved.includes(i.name)
        return (
          <div key={i.name} className="kit-row" style={{ ...grid, height: 44, ...rise(ix, shown) }}>
            <button
              className="kit-btn"
              type="button"
              aria-label={(on ? "Unsave " : "Save ") + i.name}
              aria-pressed={on}
              onClick={() => setSaved(on ? saved.filter((n) => n !== i.name) : [...saved, i.name])}
              style={{ ...bare, height: 32, color: on ? c.arc : c.dim }}
            >
              <Icon name="star" />
            </button>
            <span style={{ ...strong, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{i.name}</span>
            <span style={{ ...num, textAlign: "right" }}>{i.price.toFixed(2)}</span>
            <span style={{ ...num, textAlign: "right", color: i.change < 0 ? c.bad : c.good }}>
              {i.change < 0 ? "" : "+"}
              {i.change.toFixed(1)}%
            </span>
          </div>
        )
      })}
      {!list.length && <div style={{ padding: 16, color: c.dim }}>No match for that name.</div>}
    </div>
  )
}
