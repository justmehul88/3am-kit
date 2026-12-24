"use client"

import * as React from "react"
import { useReveal, card, c, strong, bare } from "@/registry/3am/lib/kit"

export interface NoteCardProps {
  /** Heading of the note. */
  title?: string
  /** The part that is always visible. */
  text?: string
  /** The part that opens. */
  more?: string
  /** Text of the button that opens it. */
  action?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A short finding with more on request.
 *
 * Keyboard and screen readers: The button says whether the note is open.
 *
 * When not to use it: Skip it to hide something people must read, such as a price or a warning.
 *
 * @example
 * <NoteCard
 *   title="Quiet hours work"
 *   action="Read the rest"
 * />
 */
export function NoteCard({
  title = "Quiet hours work",
  text = "Teams that set two quiet hours a day finished their reviews sooner.",
  more = "Most chose the first two hours of the morning, before the first meeting.",
  action = "Read the rest",
  style,
}: NoteCardProps) {
  const [ref, shown] = useReveal()
  const [open, setOpen] = React.useState(false)
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 22 }}>
      <svg aria-hidden viewBox="0 0 320 90" style={{ display: "block", width: "100%", marginBottom: 20 }}>
        {Array.from({ length: 33 }, (_, i) => {
          const h = 12 + Math.abs(Math.sin(i * 0.31)) * 64
          return (
            <rect
              key={i}
              x={i * 9.8}
              y={(90 - h) / 2}
              width={4}
              height={h}
              rx={1}
              fill={i > 12 && i < 20 ? c.arc : c.control}
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
                transform: shown ? "none" : "scaleY(.06)",
                transition: "transform .6s cubic-bezier(.2,.8,.2,1) " + i * 14 + "ms",
              }}
            />
          )
        })}
      </svg>
      <div style={{ ...strong, fontSize: 18, lineHeight: "1.35em" }}>{title}</div>
      <div style={{ color: c.soft, lineHeight: "1.55em", margin: "8px 0 12px" }}>
        {text}
        <div
          style={{
            display: "grid",
            gridTemplateRows: open ? "1fr" : "0fr",
            opacity: open ? 1 : 0,
            transition: "grid-template-rows .3s cubic-bezier(.2,.8,.2,1), opacity .3s",
          }}
        >
          <div style={{ overflow: "hidden", visibility: open ? "visible" : "hidden", transition: "visibility .3s" }}>
            <div style={{ paddingTop: 8 }}>{more}</div>
          </div>
        </div>
      </div>
      <button
        className="kit-btn"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{ ...bare, minHeight: 32, color: c.arc }}
      >
        {open ? "Show less" : action}
      </button>
    </div>
  )
}
