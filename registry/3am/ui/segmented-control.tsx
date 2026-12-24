"use client"

import * as React from "react"
import { c, bare, label as labelStyle } from "@/registry/3am/lib/kit"

export interface SegmentedControlProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "style"> {
  /** Choices, from left to right. */
  options?: string[]
  /** The chosen option, set from your own code. */
  value?: string
  /** Option chosen at the start. */
  defaultValue?: string
  /** Runs with the new option when it changes. */
  onValueChange?: (value: string) => void
  style?: React.CSSProperties
}

const DEFAULT_OPTIONS = ["Draft", "Review", "Live"]

/** Three choices in one compact row. Arrow keys move the selection. */
export function SegmentedControl({
  options = DEFAULT_OPTIONS,
  value,
  defaultValue,
  onValueChange,
  style,
  ...props
}: SegmentedControlProps) {
  const [inner, setInner] = React.useState(defaultValue ?? options[0])
  const now = value ?? inner
  const pick = (v: string) => {
    if (value === undefined) setInner(v)
    onValueChange?.(v)
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = options.indexOf(now)
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault()
      pick(options[(i + 1) % options.length])
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault()
      pick(options[(i - 1 + options.length) % options.length])
    }
  }
  return (
    <div
      role="radiogroup"
      onKeyDown={onKeyDown}
      style={{
        display: "flex",
        gap: 4,
        padding: 4,
        width: "100%",
        boxSizing: "border-box",
        position: "relative",
        background: c.surface,
        border: "1px solid " + c.line,
        ...style,
      }}
      {...props}
    >
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: 4,
          bottom: 4,
          left: 4,
          width: "calc((100% - " + (8 + (options.length - 1) * 4) + "px) / " + options.length + ")",
          background: c.control,
          transform: "translateX(calc(" + Math.max(0, options.indexOf(now)) + " * (100% + 4px)))",
          transition: "transform .24s cubic-bezier(.2,.8,.2,1)",
        }}
      />
      {options.map((o) => {
        const on = o === now
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            onClick={() => pick(o)}
            className="kit-btn"
            style={{
              ...bare,
              ...labelStyle,
              flex: 1,
              minWidth: 0,
              height: 36,
              display: "grid",
              placeItems: "center",
              textAlign: "center",
              position: "relative",
              background: "transparent",
              color: on ? c.text : c.soft,
              transition: "color .16s cubic-bezier(.2,.8,.2,1)",
            }}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}
