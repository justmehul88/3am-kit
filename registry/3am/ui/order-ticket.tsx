"use client"

import * as React from "react"
import { useTween, card, between, strong, num, c, button, type, Icon, enter, small } from "@/registry/3am/lib/kit"

export interface OrderTicketProps {
  /** What is being traded. */
  item?: string
  /** Price of one. */
  price?: number
  /** How much the person has. */
  money?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Buy or sell with the total in view.
 *
 * Keyboard and screen readers: The amount field has a label, and the result is announced.
 *
 * When not to use it: It never sends an order. Connect it to your own service and add a confirmation.
 *
 * @example
 * <OrderTicket
 *   item="Solar Fund"
 *   price={48.2}
 *   money={900}
 * />
 */
export function OrderTicket({ item = "Solar Fund", price = 48.2, money = 900, style }: OrderTicketProps) {
  const [side, setSide] = React.useState<"buy" | "sell">("buy")
  const [n, setN] = React.useState(10)
  const [sent, setSent] = React.useState(false)
  const cost = n * price,
    over = side === "buy" && cost > money
  const show = useTween(cost, 240)
  const cash = (v: number) => "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  React.useEffect(() => setSent(false), [side, n])
  return (
    <div style={{ ...style, ...card, padding: 18 }}>
      <div style={{ ...between, marginBottom: 16 }}>
        <span style={strong}>{item}</span>
        <span style={{ ...num, color: c.soft }}>{cash(price)}</span>
      </div>
      <div
        style={{
          position: "relative",
          display: "flex",
          gap: 4,
          padding: 4,
          borderRadius: 0,
          background: c.page,
          marginBottom: 14,
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: 4,
            bottom: 4,
            left: 4,
            width: "calc((100% - 12px) / 2)",
            boxSizing: "border-box",
            background: c.control,
            border: "1px solid " + c.strong,
            transform: side === "sell" ? "translateX(calc(100% + 4px))" : "none",
            transition: "transform .26s cubic-bezier(.2,.8,.2,1)",
          }}
        />
        {(["buy", "sell"] as const).map((s) => (
          <button
            className="kit-btn"
            key={s}
            type="button"
            aria-pressed={side === s}
            onClick={() => setSide(s)}
            style={{
              ...button("quiet"),
              position: "relative",
              flex: 1,
              height: 36,
              borderRadius: 0,
              borderColor: "transparent",
              color: side === s ? c.text : c.dim,
            }}
          >
            {s === "buy" ? "Buy" : "Sell"}
          </button>
        ))}
      </div>
      <div style={{ ...between, padding: 6, borderRadius: 0, background: c.raised }}>
        <button
          className="kit-btn"
          type="button"
          aria-label="Less"
          onClick={() => setN(Math.max(1, n - 1))}
          style={{ ...button("quiet"), width: 40, padding: 0 }}
        >
          <span aria-hidden style={{ width: 10, height: 1.5, background: "currentColor" }} />
        </button>
        <input
          className="kit-field"
          aria-label="Amount"
          inputMode="numeric"
          value={n}
          onChange={(e) => setN(Math.max(0, parseInt(e.target.value.replace(/\D/g, "") || "0")))}
          style={{
            ...type,
            ...num,
            width: 90,
            textAlign: "center",
            fontSize: 24,
            fontWeight: 400,
            border: 0,
            background: "transparent",
            color: c.text,
          }}
        />
        <button
          className="kit-btn"
          type="button"
          aria-label="More"
          onClick={() => setN(n + 1)}
          style={{ ...button("quiet"), width: 40, padding: 0 }}
        >
          <Icon name="plus" />
        </button>
      </div>
      <div style={{ ...between, padding: "16px 2px" }}>
        <span style={{ color: c.soft }}>{side === "buy" ? "You pay" : "You receive"}</span>
        <span style={{ ...num, ...strong }}>{cash(show)}</span>
      </div>
      <button
        className="kit-btn"
        type="button"
        disabled={over || !n}
        onClick={() => setSent(true)}
        style={{
          ...button("main"),
          width: "100%",
          height: 44,
          opacity: over || !n ? 0.5 : 1,
          cursor: over || !n ? "not-allowed" : "pointer",
        }}
      >
        <span key={sent ? "sent" : side} style={{ ...enter, display: "block" }}>
          {sent ? "Order placed" : side === "buy" ? "Buy " + n : "Sell " + n}
        </span>
      </button>
      <div role="status" style={{ ...small, minHeight: 20, marginTop: 8, color: over ? c.bad : c.dim }}>
        {over ? "That is more than your balance." : "Balance " + cash(money)}
      </div>
    </div>
  )
}
