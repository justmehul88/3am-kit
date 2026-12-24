"use client"

import * as React from "react"
import { series, path, card, between, c, bare, Icon, num } from "@/registry/3am/lib/kit"

export interface BalanceCardProps {
  /** Name of the account. */
  label?: string
  /** Amount shown. */
  amount?: string
  /** Change over the period, with its sign. */
  change?: string
  /** Any number. Changes the sample line. */
  seed?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * One balance with its recent path.
 *
 * Keyboard and screen readers: The hide button says whether the amount is hidden.
 *
 * When not to use it: Hiding the amount only covers it on screen. It is not a security feature.
 *
 * @example
 * <BalanceCard
 *   label="Savings"
 *   amount="$12,480.60"
 *   change="+$320 this month"
 *   seed={21}
 * />
 */
export function BalanceCard({
  label = "Savings",
  amount = "$12,480.60",
  change = "+$320 this month",
  seed = 21,
  style,
}: BalanceCardProps) {
  const [hide, setHide] = React.useState(false)
  const s = React.useMemo(() => series(seed, 40, 50, 9), [seed])
  const d = path(s, 400, 90, 8)
  return (
    <div style={{ ...style, ...card, paddingTop: 20 }}>
      <div style={{ padding: "0 20px" }}>
        <div style={{ ...between, color: c.soft }}>
          {label}
          <button
            className="kit-btn"
            type="button"
            aria-label={hide ? "Show balance" : "Hide balance"}
            aria-pressed={hide}
            onClick={() => setHide(!hide)}
            style={{ ...bare, width: 32, height: 32, display: "grid", placeItems: "center", color: hide ? c.arc : c.dim }}
          >
            <Icon name="eye" />
          </button>
        </div>
        <div
          style={{
            ...num,
            fontSize: 38,
            lineHeight: "1.2em",
            fontWeight: 400,
            letterSpacing: "-0.04em",
            filter: hide ? "blur(12px)" : "none",
            transition: "filter .25s",
          }}
          aria-hidden={hide}
        >
          {amount}
        </div>
        <div style={{ marginTop: 4, color: change.startsWith("-") ? c.bad : c.good }}>{change}</div>
      </div>
      <svg
        aria-hidden
        viewBox="0 0 400 90"
        preserveAspectRatio="none"
        style={{ display: "block", width: "100%", height: 90, marginTop: 14 }}
      >
        <path d={d + " L400 90 L0 90 Z"} fill={c.arc} opacity={0.12} />
        <path d={d} fill="none" stroke={c.arc} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
