"use client"

import * as React from "react"
import { useTween, between, c, type, num, card, small, strong, enter, button, Icon } from "@/registry/3am/lib/kit"

export interface ConvertCardProps {
  /** First currency or unit. */
  from?: string
  /** Second currency or unit. */
  to?: string
  /** How much one of the first is worth in the second. */
  rate?: number
  /** Amount filled in at the start. */
  amount?: number
  /** Fee in percent. */
  fee?: number
  /** Text of the main button. */
  action?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Turn one currency into another.
 *
 * Keyboard and screen readers: The amount has a label, and the swap button has a name.
 *
 * When not to use it: The rate is the one you type in. Load a live rate before real use.
 *
 * @example
 * <ConvertCard
 *   from="EUR"
 *   to="JPY"
 *   rate={162.4}
 *   amount={250}
 * />
 */
export function ConvertCard({
  from = "EUR",
  to = "JPY",
  rate = 162.4,
  amount = 250,
  fee = 0.4,
  action = "Convert",
  style,
}: ConvertCardProps) {
  const [text, setText] = React.useState(String(amount))
  const [flip, setFlip] = React.useState(false)
  React.useEffect(() => setText(String(amount)), [amount])
  const r = flip ? 1 / rate : rate
  const value = (parseFloat(text) || 0) * r * (1 - fee / 100)
  const show = useTween(value)
  const a = flip ? to : from,
    b = flip ? from : to
  const box: React.CSSProperties = { ...between, padding: "14px 16px", background: c.raised, borderRadius: 0 }
  const big: React.CSSProperties = {
    ...type,
    ...num,
    fontSize: 28,
    lineHeight: "1.3em",
    fontWeight: 400,
    letterSpacing: "-0.03em",
    color: c.text,
    minWidth: 0,
    width: "100%",
    border: 0,
    padding: 0,
    background: "transparent",
  }
  return (
    <div style={{ ...style, ...card, padding: 12 }}>
      <label style={box}>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={small}>You pay</span>
          <input
            className="kit-field"
            inputMode="decimal"
            value={text}
            onChange={(e) => setText(e.target.value.replace(/[^0-9.]/g, ""))}
            style={big}
          />
        </span>
        <span key={a} style={{ ...strong, ...enter }}>
          {a}
        </span>
      </label>
      <div style={{ height: 6, position: "relative", zIndex: 1 }}>
        <button
          className="kit-btn"
          type="button"
          aria-label="Switch direction"
          onClick={() => setFlip(!flip)}
          style={{
            ...button("quiet"),
            position: "absolute",
            left: "50%",
            top: -17,
            marginLeft: -20,
            width: 40,
            padding: 0,
            border: "3px solid " + c.surface,
          }}
        >
          <span
            style={{
              display: "block",
              transform: flip ? "rotate(180deg)" : "none",
              transition: "transform .36s cubic-bezier(.2,.8,.2,1)",
            }}
          >
            <Icon name="swap" />
          </span>
        </button>
      </div>
      <div style={box}>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={small}>You get</span>
          <output style={{ ...big, display: "block" }}>
            {show.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 })}
          </output>
        </span>
        <span key={b} style={{ ...strong, ...enter }}>
          {b}
        </span>
      </div>
      <div style={{ ...between, ...small, padding: "14px 4px" }}>
        <span style={num}>
          1 {a} = {r.toFixed(4)} {b}
        </span>
        <span>Fee {fee}%</span>
      </div>
      <button className="kit-btn" type="button" style={{ ...button("main"), width: "100%", height: 44 }}>
        {action}
      </button>
    </div>
  )
}
