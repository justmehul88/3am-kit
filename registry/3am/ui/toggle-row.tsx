"use client"

import * as React from "react"
import { c, type, small, bare, label as labelStyle } from "@/registry/3am/lib/kit"

export interface ToggleRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "style"> {
  /** Name of the setting. */
  label?: string
  /** Short line under the name. */
  note?: string
  /** Turns it on or off from your own code. */
  checked?: boolean
  /** Whether it is on at the start. */
  defaultChecked?: boolean
  /** Runs with true or false when it changes. */
  onCheckedChange?: (checked: boolean) => void
  style?: React.CSSProperties
}

/** A labelled switch with room for a short explanation. */
export function ToggleRow({
  label = "Weekly summary",
  note = "Sent every Monday at 9:00",
  checked,
  defaultChecked = true,
  onCheckedChange,
  style,
  ...props
}: ToggleRowProps) {
  const [inner, setInner] = React.useState(defaultChecked)
  const on = checked ?? inner
  const id = React.useId()
  const flip = () => {
    const next = !on
    if (checked === undefined) setInner(next)
    onCheckedChange?.(next)
  }
  const ease = "cubic-bezier(.2,.8,.2,1)"
  return (
    <div style={{ ...type, display: "flex", alignItems: "center", gap: 16, width: "100%", color: c.text, ...style }} {...props}>
      <span style={{ flex: 1, minWidth: 0, display: "grid", gap: 2 }}>
        <span id={id} style={labelStyle}>
          {label}
        </span>
        <span style={small}>{note}</span>
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-labelledby={id}
        onClick={flip}
        className="kit-btn"
        style={{
          ...bare,
          position: "relative",
          width: 44,
          height: 26,
          flex: "none",
          background: on ? c.arc : c.control,
          transition: `background-color .12s ${ease}`,
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 3,
            left: 3,
            width: 20,
            height: 20,
            background: on ? c.ink : c.soft,
            transform: on ? "translateX(18px)" : "none",
            transition: `transform .12s ${ease}, background-color .12s ${ease}`,
          }}
        />
      </button>
    </div>
  )
}
