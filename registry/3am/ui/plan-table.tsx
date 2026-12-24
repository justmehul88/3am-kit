"use client"

import * as React from "react"
import { useReveal, Icon, c, card, type, bare, strong, small, num, rise } from "@/registry/3am/lib/kit"

export interface PlanTableProps {
  /** Heading above the table. */
  title?: string
  /** Plans across the top, with their price. */
  plans?: Array<{ name: string; price: string }>
  /** What each plan includes, one row per feature. */
  rows?: Array<{ label: string; one: string; two: string; three: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_PLAN_TABLE_PLANS: NonNullable<PlanTableProps["plans"]> = [
  { name: "Starter", price: "$0" },
  { name: "Team", price: "$24" },
  { name: "Office", price: "$80" },
]

const DEFAULT_PLAN_TABLE_ROWS: NonNullable<PlanTableProps["rows"]> = [
  { label: "Projects", one: "2", two: "10", three: "No limit" },
  { label: "Shared files", one: "yes", two: "yes", three: "yes" },
  { label: "Guest access", one: "no", two: "yes", three: "yes" },
  { label: "History", one: "7 days", two: "1 year", three: "No limit" },
  { label: "Single sign-on", one: "no", two: "no", three: "yes" },
]

/**
 * Three plans, one feature per row.
 *
 * Keyboard and screen readers: A real table with headers. Checks and dashes are read out as words.
 *
 * When not to use it: Skip it for a single plan. Price Card says it faster.
 *
 * @example
 * <PlanTable
 *   title="Compare plans"
 *   plans={[
 *     { name: "Starter", price: "$0" },
 *     { name: "Team", price: "$24" },
 *   ]}
 * />
 */
export function PlanTable({
  title = "Compare plans",
  plans = DEFAULT_PLAN_TABLE_PLANS,
  rows = DEFAULT_PLAN_TABLE_ROWS,
  style,
}: PlanTableProps) {
  const [ref, shown] = useReveal()
  const [on, setOn] = React.useState(1)
  const cell = (v: string) =>
    v === "yes" ? (
      <span role="img" aria-label="Included" style={{ display: "inline-block" }}>
        <Icon name="check" color={c.good} />
      </span>
    ) : v === "no" ? (
      <span aria-label="Not included" style={{ color: c.dim }}>
        None
      </span>
    ) : (
      v
    )
  const read = (r: any, i: number) => [r.one, r.two, r.three][i] ?? ""
  return (
    <div ref={ref} style={{ ...style, ...card, overflowX: "auto" }}>
      <table style={{ width: "100%", minWidth: 440, borderCollapse: "collapse", ...type }}>
        <thead>
          <tr>
            <th scope="col" style={{ textAlign: "left", padding: "18px 20px", fontWeight: 400 }}>
              {title}
            </th>
            {plans.slice(0, 3).map((p: any, i: number) => (
              <th key={i} scope="col" style={{ padding: 8, background: on === i ? c.raised : "transparent", fontWeight: 400 }}>
                <button
                  className="kit-btn"
                  type="button"
                  aria-pressed={on === i}
                  onClick={() => setOn(i)}
                  style={{ ...bare, width: "100%", padding: "8px 6px", textAlign: "center" }}
                >
                  <span style={{ ...strong, display: "block", color: on === i ? c.arc : c.text }}>{p.name}</span>
                  <span style={{ ...small, ...num }}>{p.price}</span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r: any, k: number) => (
            <tr key={k} className="kit-row" style={{ borderTop: "1px solid " + c.line, ...rise(k, shown) }}>
              <th scope="row" style={{ textAlign: "left", fontWeight: 400, color: c.soft, padding: "13px 20px" }}>
                {r.label}
              </th>
              {plans.slice(0, 3).map((_: any, i: number) => (
                <td
                  key={i}
                  style={{ textAlign: "center", padding: "13px 8px", background: on === i ? c.raised : "transparent", ...num }}
                >
                  {cell(read(r, i))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
