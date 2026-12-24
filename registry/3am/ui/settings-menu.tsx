"use client"

import * as React from "react"
import { card, field, bare, row, c, Icon, strong } from "@/registry/3am/lib/kit"

export interface SettingsMenuProps {
  /** Hint inside the search field. */
  placeholder?: string
  /** Settings pages in the list. */
  items?: Array<{
    label: string
    note: string
    icon: "home" | "people" | "file" | "gear" | "bell" | "lock" | "chart" | "card" | "star" | "search" | "plus" | "mic"
  }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_SETTINGS_MENU_ITEMS: NonNullable<SettingsMenuProps["items"]> = [
  { label: "Profile", icon: "people", note: "Your name, photo and the time zone others see." },
  { label: "Alerts", icon: "bell", note: "Choose what reaches you, and when it stays quiet." },
  { label: "Security", icon: "lock", note: "Passkeys, devices and recent sign-ins." },
  { label: "Billing", icon: "card", note: "Your plan, receipts and payment method." },
  { label: "Usage", icon: "chart", note: "How much of your plan the team has used." },
]

/**
 * Find a setting and read what it does.
 *
 * Keyboard and screen readers: Search has a label, and the open page is marked as pressed.
 *
 * When not to use it: Skip it for two or three options. Toggle Row is enough.
 *
 * @example
 * <SettingsMenu
 *   placeholder="Find a setting"
 *   items={[
 *     { label: "Profile", icon: "people", note: "Your name, photo and the time zone others see." },
 *     { label: "Alerts", icon: "bell", note: "Choose what reaches you, and when it stays quiet." },
 *   ]}
 * />
 */
export function SettingsMenu({ items = DEFAULT_SETTINGS_MENU_ITEMS, placeholder = "Find a setting", style }: SettingsMenuProps) {
  const [q, setQ] = React.useState("")
  const [on, setOn] = React.useState(0)
  const now = items[on]
  const list = items
    .map((i: any, k: number) => ({ ...i, k }))
    .filter((i: any) => (i.label + i.note).toLowerCase().includes(q.toLowerCase()))
  return (
    <div style={{ ...style, ...card, display: "flex", flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 200px", padding: 10 }}>
        <input
          className="kit-field"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label={placeholder}
          placeholder={placeholder}
          style={{ ...field, height: 40, marginBottom: 8 }}
        />
        {list.map((i: any) => (
          <button
            className="kit-btn"
            key={i.k}
            type="button"
            aria-pressed={i.k === on}
            onClick={() => setOn(i.k)}
            style={{
              ...bare,
              ...row,
              width: "100%",
              height: 38,
              boxSizing: "border-box",
              padding: "0 10px",
              borderRadius: 0,
              background: i.k === on ? c.control : "transparent",
              color: i.k === on ? c.text : c.soft,
            }}
          >
            <Icon name={i.icon} />
            {i.label}
          </button>
        ))}
        {!list.length && <div style={{ padding: 10, color: c.dim }}>No setting with that name.</div>}
      </div>
      {now && (
        <div
          key={on}
          style={{
            flex: "1.3 1 220px",
            padding: 22,
            background: c.raised,
            animation: "kit-in .2s cubic-bezier(.2,.8,.2,1) both",
          }}
        >
          <Icon name={now.icon} size={22} color={c.arc} />
          <div style={{ ...strong, fontSize: 18, margin: "14px 0 6px" }}>{now.label}</div>
          <div style={{ color: c.soft, lineHeight: "1.55em" }}>{now.note}</div>
        </div>
      )}
    </div>
  )
}
