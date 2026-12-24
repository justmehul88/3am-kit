"use client"

import * as React from "react"
import { c, type, bare, Icon } from "@/registry/3am/lib/kit"

export interface QuestionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  /** Text that is always visible. */
  question?: string
  /** Text that opens. */
  answer?: string
  /** Opens or closes it from your own code. */
  open?: boolean
  /** Whether it is open at the start. */
  defaultOpen?: boolean
  /** Runs with true or false when it opens or closes. */
  onOpenChange?: (open: boolean) => void
  style?: React.CSSProperties
}

/** An answer that opens in place. */
export function Question({
  question = "Which one should I get?",
  answer = "Get the components if you already have a site. Get the template if you want a finished one. Get both if you want to start fast and keep adding.",
  open,
  defaultOpen = true,
  onOpenChange,
  style,
  ...props
}: QuestionProps) {
  const [inner, setInner] = React.useState(defaultOpen)
  const isOpen = open ?? inner
  const id = React.useId()
  const toggle = () => {
    if (open === undefined) setInner(!isOpen)
    onOpenChange?.(!isOpen)
  }
  return (
    <div
      style={{ ...type, width: "100%", padding: "20px 0", borderBottom: "1px solid " + c.line, color: c.text, ...style }}
      {...props}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={toggle}
        className="kit-btn"
        style={{
          ...bare,
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 20,
          fontSize: 20,
          lineHeight: "1.3",
          letterSpacing: "-0.015em",
        }}
      >
        <span style={{ flex: 1 }}>{question}</span>
        <span style={{ flex: "none", color: c.dim, display: "grid" }}>
          <Icon name={isOpen ? "minus" : "plus"} size={20} />
        </span>
      </button>
      <div
        id={id}
        role="region"
        className="kit-collapse"
        style={{
          display: "grid",
          gridTemplateRows: isOpen ? "1fr" : "0fr",
          transition: "grid-template-rows .16s cubic-bezier(.2,.8,.2,1)",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <p style={{ margin: 0, padding: "10px 60px 0 0", fontSize: 15, lineHeight: "1.55", color: c.soft }}>{answer}</p>
        </div>
      </div>
    </div>
  )
}
