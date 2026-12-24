"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { card, c, ease, between, button } from "@/registry/3am/lib/kit"

export interface RevealCardProps {
  /** Text on the closed side. */
  prompt?: string
  /** What is inside. */
  prize?: string
  /** Small line under the prize. */
  note?: string
  /** Text of the button. */
  action?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A prize hidden behind moving slats.
 *
 * Keyboard and screen readers: Works with one button, and the result is announced.
 *
 * When not to use it: Skip it for anything people paid for. Do not make them play to get it.
 *
 * @example
 * <RevealCard
 *   prompt="Something is behind here"
 *   prize="20% off"
 *   note="Your next order"
 *   action="Open it"
 * />
 */
export function RevealCard({
  prompt = "Something is behind here",
  prize = "20% off",
  note = "Your next order",
  action = "Open it",
  style,
}: RevealCardProps) {
  const [open, setOpen] = React.useState(false)
  return (
    <div style={{ ...style, ...card, padding: 12 }}>
      <div style={{ position: "relative", height: 190, borderRadius: 0, overflow: "hidden", background: c.wash, color: c.arc }}>
        <div
          aria-live="polite"
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            visibility: open ? "visible" : "hidden",
          }}
        >
          <span style={{ fontSize: 44, lineHeight: 1, fontWeight: 400, letterSpacing: "-0.04em" }}>{prize}</span>
          <span>{note}</span>
        </div>
        <div aria-hidden style={{ position: "absolute", inset: 0, display: "flex" }}>
          {Array.from({ length: 9 }, (_, i) => (
            <motion.span
              key={i}
              initial={false}
              animate={{ scaleY: open ? 0 : 1 }}
              transition={{ duration: 0.55, delay: open ? Math.abs(4 - i) * 0.05 : 0, ease }}
              style={{ flex: 1, background: i % 2 ? c.raised : c.control, transformOrigin: i % 2 ? "top" : "bottom" }}
            />
          ))}
        </div>
      </div>
      <div style={{ ...between, padding: "12px 4px 2px" }}>
        <span style={{ color: c.soft }}>{open ? "It is yours" : prompt}</span>
        <button className="kit-btn" type="button" onClick={() => setOpen(!open)} style={button(open ? "quiet" : "main")}>
          {open ? "Close" : action}
        </button>
      </div>
    </div>
  )
}
