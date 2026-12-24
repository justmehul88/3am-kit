"use client"

import * as React from "react"
import { type, button, Icon, card, c, bare, strong, small } from "@/registry/3am/lib/kit"

export interface SplitButtonProps {
  /** Actions in the menu. The first one is the main button. */
  options?: Array<{ label: string; note: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_SPLIT_BUTTON_OPTIONS: NonNullable<SplitButtonProps["options"]> = [
  { label: "Buy now", note: "Pay with your saved card" },
  { label: "Add to basket", note: "Keep shopping" },
  { label: "Save for later", note: "We will hold the price for a day" },
]

/**
 * One main action with others behind it.
 *
 * Keyboard and screen readers: The arrow is its own button, says whether the menu is open, and Escape closes it.
 *
 * When not to use it: Skip it when the options are not close cousins of the main action.
 *
 * @example
 * <SplitButton
 *   options={[
 *     { label: "Buy now", note: "Pay with your saved card" },
 *     { label: "Add to basket", note: "Keep shopping" },
 *   ]}
 * />
 */
export function SplitButton({ options = DEFAULT_SPLIT_BUTTON_OPTIONS, style }: SplitButtonProps) {
  const [open, setOpen] = React.useState(false)
  const [on, setOn] = React.useState(0)
  const now = options[on] || { label: "Save", note: "" }
  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false)
      }}
      style={{ ...style, ...type, position: "relative", width: "max-content" }}
    >
      <div style={{ display: "flex", gap: 1 }}>
        <button className="kit-btn" type="button" style={{ ...button("main"), height: 44, borderRadius: 0, padding: "0 18px" }}>
          {now.label}
        </button>
        <button
          className="kit-btn"
          type="button"
          aria-label="More choices"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          style={{ ...button("main"), height: 44, width: 44, padding: 0, borderRadius: 0 }}
        >
          <span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}>
            <Icon name="chevron" />
          </span>
        </button>
      </div>
      {open && (
        <div
          style={{
            ...card,
            position: "absolute",
            zIndex: 3,
            top: 50,
            left: 0,
            width: 250,
            padding: 6,
            background: c.raised,
            borderRadius: 0,
          }}
        >
          {options.map((o: any, i: number) => (
            <button
              className="kit-btn"
              key={i}
              type="button"
              aria-pressed={i === on}
              onClick={() => {
                setOn(i)
                setOpen(false)
              }}
              style={{
                ...bare,
                width: "100%",
                boxSizing: "border-box",
                padding: "9px 10px",
                borderRadius: 0,
                background: i === on ? c.control : "transparent",
              }}
            >
              <span style={{ ...strong, display: "block" }}>{o.label}</span>
              <span style={small}>{o.note}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
