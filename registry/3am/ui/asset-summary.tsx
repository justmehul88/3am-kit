"use client"

import * as React from "react"
import {
  useReveal,
  series,
  card,
  between,
  row,
  c,
  strong,
  small,
  wipe,
  path,
  num,
  bare,
  Icon,
  rise,
} from "@/registry/3am/lib/kit"

export interface AssetSummaryProps {
  /** Full name. */
  name?: string
  /** Short code. */
  code?: string
  /** Current value. */
  value?: string
  /** Change, with its sign. */
  change?: string
  /** Any number. Changes the shape of the sample line. */
  seed?: number
  /** Extra numbers under the header. */
  facts?: Array<{ label: string; value: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_ASSET_SUMMARY_FACTS: NonNullable<AssetSummaryProps["facts"]> = [
  { label: "Year high", value: "52.90" },
  { label: "Year low", value: "36.15" },
  { label: "Holders", value: "28,410" },
  { label: "Yearly cost", value: "0.35%" },
]

/**
 * The top of a page about one thing you own.
 *
 * Keyboard and screen readers: Facts are a real list of names and values. The star button says whether it is on.
 *
 * When not to use it: The line is made from the seed, not from real prices. Feed it your own data before showing it as fact.
 *
 * @example
 * <AssetSummary
 *   name="Solar Fund"
 *   code="SLRF, energy"
 *   value="48.20"
 *   change="+2.1% today"
 * />
 */
export function AssetSummary({
  name = "Solar Fund",
  code = "SLRF, energy",
  value = "48.20",
  change = "+2.1% today",
  facts = DEFAULT_ASSET_SUMMARY_FACTS,
  seed = 9,
  style,
}: AssetSummaryProps) {
  const [ref, shown] = useReveal()
  const [saved, setSaved] = React.useState(false)
  const s = React.useMemo(() => series(seed, 24, 50, 10), [seed])
  return (
    <div ref={ref} style={{ ...style, ...card }}>
      <div style={{ ...between, flexWrap: "wrap", padding: 20 }}>
        <div style={{ ...row, gap: 14 }}>
          <span
            aria-hidden
            style={{
              width: 44,
              height: 44,
              borderRadius: 0,
              background: c.wash,
              color: c.arc,
              boxShadow: "inset 0 0 0 1px " + c.arc,
              display: "grid",
              placeItems: "center",
              fontWeight: 400,
              fontSize: 18,
            }}
          >
            {name.slice(0, 1)}
          </span>
          <div>
            <div style={{ ...strong, fontSize: 18 }}>{name}</div>
            <div style={small}>{code}</div>
          </div>
        </div>
        <div style={{ ...row, gap: 18 }}>
          <svg aria-hidden width={96} height={36} viewBox="0 0 96 36" style={wipe(shown)}>
            <path d={path(s, 96, 36, 3)} fill="none" stroke={c.arc} strokeWidth={1.5} />
          </svg>
          <div style={{ textAlign: "right", ...num }}>
            <div style={{ ...strong, fontSize: 18 }}>{value}</div>
            <div style={{ fontSize: 13, color: change.startsWith("-") ? c.bad : c.good }}>{change}</div>
          </div>
          <button
            className="kit-btn"
            type="button"
            aria-label="Save"
            aria-pressed={saved}
            onClick={() => setSaved(!saved)}
            style={{ ...bare, width: 36, height: 36, display: "grid", placeItems: "center", color: saved ? c.arc : c.dim }}
          >
            <span
              key={saved ? "y" : "n"}
              style={{ display: "block", animation: saved ? "kit-pop .3s cubic-bezier(.2,.8,.2,1)" : undefined }}
            >
              <Icon name="star" size={18} />
            </span>
          </button>
        </div>
      </div>
      <dl
        style={{
          margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
          borderTop: "1px solid " + c.line,
        }}
      >
        {facts.map((f: any, i: number) => (
          <div key={i} style={{ padding: "14px 20px", ...rise(i, shown) }}>
            <dt style={small}>{f.label}</dt>
            <dd style={{ margin: 0, ...num }}>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
