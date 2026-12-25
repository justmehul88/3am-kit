"use client"

import * as React from "react"
import { c, type, small, field, enter } from "@/registry/3am/lib/kit"
import { Ico, curve } from "@/registry/3am/lib/base"

const box: React.CSSProperties = {
  ...type,
  width: "100%",
  color: c.text,
  colorScheme: "dark",
  position: "relative",
  boxSizing: "border-box",
}

export interface FloatFieldProps {
  /** Label. */
  label?: string
  /** Value. */
  value?: string
  /** Kind. */
  kind?: "text" | "email" | "url"
  /** Error. */
  error?: string
  /** Good. */
  good?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A text field whose label glides up when you type, with a calm error line.
 *
 * @example
 * <FloatField />
 */
export function FloatField({
  label = "Work email",
  value = "",
  kind = "email" as "text" | "email" | "url",
  error = "That does not look like an email yet",
  good = "Looks right",
  style,
}: FloatFieldProps) {
  const [v, setV] = React.useState(value),
    [on, setOn] = React.useState(false),
    [left, setLeft] = React.useState(false)
  const id = React.useId(),
    high = on || v !== ""
  const ok =
    kind === "email"
      ? /^\S+@\S+\.\S+$/.test(v)
      : kind === "url"
        ? /^(https?:\/\/)?[\w-]+(\.[\w-]+)+/.test(v)
        : v.trim().length > 1
  const bad = left && !on && v !== "" && !ok
  return (
    <div style={{ ...style, ...box }}>
      <div style={{ position: "relative" }}>
        <label
          htmlFor={id}
          style={{
            position: "absolute",
            left: 14,
            top: 18,
            color: bad ? c.bad : on ? c.arc : c.dim,
            pointerEvents: "none",
            transformOrigin: "0 0",
            transform: high ? "translateY(-10px) scale(.82)" : "none",
            transition: "transform .24s " + curve + ", color .2s",
          }}
        >
          {label}
        </label>
        <input
          id={id}
          className="kit-field"
          type={kind}
          value={v}
          onFocus={() => setOn(true)}
          onBlur={() => {
            setOn(false)
            setLeft(true)
          }}
          onChange={(e) => setV(e.target.value)}
          aria-invalid={bad}
          aria-describedby={id + "n"}
          style={{ ...field, height: 56, padding: "18px 44px 0 14px", borderColor: bad ? c.bad : c.strong }}
        />
        <span
          aria-hidden
          style={{
            position: "absolute",
            right: 16,
            top: 20,
            color: c.good,
            opacity: ok ? 1 : 0,
            transform: ok ? "none" : "scale(.4)",
            transition: "all .28s " + curve,
          }}
        >
          <Ico name="check" />
        </span>
      </div>
      <div id={id + "n"} role="status" style={{ ...small, minHeight: 20, marginTop: 6, color: bad ? c.bad : c.dim }}>
        <span key={bad ? "b" : ok ? "g" : ""} style={{ ...enter, display: "block" }}>
          {bad ? error : ok ? good : ""}
        </span>
      </div>
    </div>
  )
}
