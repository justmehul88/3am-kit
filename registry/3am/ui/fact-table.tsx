"use client"

import * as React from "react"
import { useReveal, card, strong, between, c, rise, num, bare } from "@/registry/3am/lib/kit"

export interface FactTableProps {
  /** Heading above the table. */
  title?: string
  /** Names and values. Turn on Copy to add a copy button. */
  rows?: Array<{ label: string; value: string; copy: boolean }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_FACT_TABLE_ROWS: NonNullable<FactTableProps["rows"]> = [
  { label: "Reference", value: "HB-20418", copy: true },
  { label: "Deposit", value: "$2,400", copy: false },
  { label: "Notice period", value: "60 days", copy: false },
  { label: "Late fee", value: "1.5% a month", copy: false },
  { label: "Renews", value: "March 1, 2028", copy: false },
]

/**
 * Plain facts, with values you can copy.
 *
 * Keyboard and screen readers: A real list of names and values, and each copy button says what it copies.
 *
 * When not to use it: Skip it when people compare several things side by side. Use Plan Table.
 *
 * @example
 * <FactTable
 *   title="Lease details"
 *   rows={[
 *     { label: "Reference", value: "HB-20418", copy: true },
 *     { label: "Deposit", value: "$2,400", copy: false },
 *   ]}
 * />
 */
export function FactTable({ title = "Lease details", rows = DEFAULT_FACT_TABLE_ROWS, style }: FactTableProps) {
  const [ref, shown] = useReveal()
  const [copied, setCopied] = React.useState(-1)
  React.useEffect(() => {
    if (copied < 0) return
    const t = window.setTimeout(() => setCopied(-1), 1400)
    return () => window.clearTimeout(t)
  }, [copied])
  const copy = (v: string, i: number) => {
    navigator.clipboard
      ?.writeText(v)
      .then(() => setCopied(i))
      .catch(() => {})
  }
  return (
    <div ref={ref} style={{ ...style, ...card, padding: "18px 20px 8px" }}>
      <div style={{ ...strong, marginBottom: 8 }}>{title}</div>
      <dl style={{ margin: 0 }}>
        {rows.map((r: any, i: number) => (
          <div
            key={i}
            className="kit-row"
            style={{ ...between, minHeight: 44, borderTop: i ? "1px solid " + c.line : 0, ...rise(i, shown) }}
          >
            <dt style={{ color: c.soft }}>{r.label}</dt>
            <dd style={{ margin: 0, textAlign: "right", ...num }}>
              {r.copy ? (
                <button
                  className="kit-btn"
                  type="button"
                  onClick={() => copy(r.value, i)}
                  aria-label={"Copy " + r.label}
                  style={{ ...bare, minHeight: 32, color: c.arc }}
                >
                  {copied === i ? "Copied" : r.value}
                </button>
              ) : (
                r.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
