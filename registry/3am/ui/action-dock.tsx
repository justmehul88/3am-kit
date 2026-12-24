"use client"

import * as React from "react"
import { card, c, button, Icon } from "@/registry/3am/lib/kit"

export interface ActionDockProps {
  /** Buttons in the dock, from left to right. */
  items?: Array<{
    label: string
    icon: "home" | "people" | "file" | "gear" | "bell" | "lock" | "chart" | "card" | "star" | "search" | "plus" | "mic"
  }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_ACTION_DOCK_ITEMS: NonNullable<ActionDockProps["items"]> = [
  { label: "Search", icon: "search" },
  { label: "New", icon: "plus" },
  { label: "Files", icon: "file" },
  { label: "Alerts", icon: "bell" },
  { label: "Settings", icon: "gear" },
]

/**
 * A floating row where the current action speaks up.
 *
 * Keyboard and screen readers: A labeled toolbar. The active button is marked as pressed, and icons keep their label for screen readers.
 *
 * When not to use it: Skip it for more than about five actions. A menu is easier to read.
 *
 * @example
 * <ActionDock
 *   items={[
 *     { label: "Search", icon: "search" },
 *     { label: "New", icon: "plus" },
 *   ]}
 * />
 */
export function ActionDock({ items = DEFAULT_ACTION_DOCK_ITEMS, style }: ActionDockProps) {
  const [on, setOn] = React.useState(0)
  return (
    <div
      role="toolbar"
      aria-label="Actions"
      style={{
        ...style,
        ...card,
        width: "max-content",
        display: "flex",
        gap: 4,
        padding: 6,
        background: c.raised,
        boxShadow: "none",
      }}
    >
      {items.map((i: any, k: number) => (
        <button
          className="kit-btn"
          key={k}
          type="button"
          aria-pressed={k === on}
          aria-label={i.label}
          onClick={() => setOn(k)}
          style={{
            ...button("quiet"),
            height: 44,
            gap: 0,
            padding: k === on ? "0 14px" : "0 12px",
            transition:
              "padding .28s cubic-bezier(.2,.8,.2,1), background-color .2s cubic-bezier(.2,.8,.2,1), color .2s cubic-bezier(.2,.8,.2,1), border-color .2s cubic-bezier(.2,.8,.2,1)",
            background: k === on ? c.wash : "transparent",
            color: k === on ? c.arc : c.soft,
          }}
        >
          <Icon name={i.icon} size={18} />
          <span
            aria-hidden
            style={{
              display: "grid",
              gridTemplateColumns: k === on ? "1fr" : "0fr",
              opacity: k === on ? 1 : 0,
              transition: "grid-template-columns .28s cubic-bezier(.2,.8,.2,1), opacity .2s cubic-bezier(.2,.8,.2,1)",
            }}
          >
            <span style={{ overflow: "hidden", minWidth: 0 }}>
              <span style={{ paddingLeft: 8 }}>{i.label}</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
