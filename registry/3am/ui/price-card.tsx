"use client"

import * as React from "react"
import { c, card, small, Icon, label as labelStyle, button } from "@/registry/3am/lib/kit"

export interface PriceCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  /** Name of the plan. */
  name?: string
  /** Who it is for, in one line. */
  summary?: string
  /** Price with its sign. */
  price?: string
  /** How it is paid, such as per month. */
  billing?: string
  /** What is included. */
  features?: string[]
  /** Text of the button. */
  action?: string
  /** Where the button leads. */
  href?: string
  /** Runs on click when there is no link. */
  onAction?: () => void
  /** Highlights the plan: lighter fill, stronger edge and a primary button. */
  featured?: boolean
  style?: React.CSSProperties
}

const DEFAULT_FEATURES = ["All 86 components", "The full website template", "One shared set of styles", "One payment for both"]

/** A plan with four features and one clear action. */
export function PriceCard({
  name = "Components + Template",
  summary = "Both together, for less.",
  price = "$89",
  billing = "Paid once",
  features = DEFAULT_FEATURES,
  action = "Get both",
  href,
  onAction,
  featured = false,
  style,
  ...props
}: PriceCardProps) {
  const cta: React.CSSProperties = { ...button(featured ? "main" : "quiet"), width: "100%", height: 44, textDecoration: "none" }
  return (
    <div
      style={{
        ...card,
        padding: 28,
        display: "flex",
        flexDirection: "column",
        gap: 28,
        background: featured ? c.raised : c.surface,
        borderColor: featured ? c.strong : c.line,
        ...style,
      }}
      {...props}
    >
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ fontSize: 20, lineHeight: "1.3", letterSpacing: "-0.015em" }}>{name}</div>
        <div style={{ fontSize: 15, lineHeight: "1.55", color: c.soft }}>{summary}</div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <span style={{ fontSize: 48, lineHeight: 1, letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}>{price}</span>
        <span style={small}>{billing}</span>
      </div>
      {href ? (
        <a href={href} className="kit-btn" style={cta}>
          {action}
        </a>
      ) : (
        <button type="button" className="kit-btn" onClick={onAction} style={cta}>
          {action}
        </button>
      )}
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
        {features.map((f) => (
          <li key={f} style={{ display: "flex", alignItems: "center", gap: 10, ...labelStyle, color: c.soft }}>
            <span style={{ color: c.arc, display: "grid" }}>
              <Icon name="check" />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  )
}
