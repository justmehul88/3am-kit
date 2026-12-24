"use client"

import * as React from "react"
import { c, type, bare, card, row, strong, small, Icon } from "@/registry/3am/lib/kit"

export interface WorkspaceSwitcherProps {
  /** Text of the last row, used to add a space. */
  action?: string
  /** Workspaces to choose from. */
  spaces?: Array<{ name: string; note: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_WORKSPACE_SWITCHER_SPACES: NonNullable<WorkspaceSwitcherProps["spaces"]> = [
  { name: "Harbor Office", note: "9 people" },
  { name: "Mill Studio", note: "4 people" },
  { name: "Personal", note: "Only you" },
]

/**
 * Move between teams without leaving.
 *
 * Keyboard and screen readers: Opens from a button that says whether it is open. The current space is marked as pressed.
 *
 * When not to use it: Skip it when people only ever have one workspace.
 *
 * @example
 * <WorkspaceSwitcher
 *   action="New workspace"
 *   spaces={[
 *     { name: "Harbor Office", note: "9 people" },
 *     { name: "Mill Studio", note: "4 people" },
 *   ]}
 * />
 */
export function WorkspaceSwitcher({
  spaces = DEFAULT_WORKSPACE_SWITCHER_SPACES,
  action = "New workspace",
  style,
}: WorkspaceSwitcherProps) {
  const [open, setOpen] = React.useState(true)
  const [on, setOn] = React.useState(0)
  const now = spaces[on] || { name: "Workspace", note: "" }
  const badge = (n: string, hot: boolean) => (
    <span
      aria-hidden
      style={{
        width: 32,
        height: 32,
        borderRadius: 0,
        flex: "none",
        display: "grid",
        placeItems: "center",
        fontWeight: 400,
        background: hot ? c.wash : c.control,
        color: hot ? c.arc : c.text,
      }}
    >
      {n.slice(0, 1)}
    </span>
  )
  return (
    <div style={{ ...style, ...type, color: c.text, width: "100%" }}>
      <button
        className="kit-btn"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        style={{ ...bare, ...card, ...row, padding: 10, borderRadius: 0 }}
      >
        {badge(now.name, true)}
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ ...strong, display: "block" }}>{now.name}</span>
          <span style={small}>{now.note}</span>
        </span>
        <span style={{ color: c.dim, transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}>
          <Icon name="chevron" />
        </span>
      </button>
      {open && (
        <div
          style={{
            ...card,
            background: c.raised,
            marginTop: 6,
            padding: 6,
            borderRadius: 0,
            animation: "kit-in .16s cubic-bezier(.2,.8,.2,1) both",
          }}
        >
          {spaces.map((s: any, i: number) => (
            <button
              className="kit-btn"
              key={i}
              type="button"
              aria-pressed={i === on}
              onClick={() => setOn(i)}
              style={{ ...bare, ...row, width: "100%", boxSizing: "border-box", padding: 6, borderRadius: 0 }}
            >
              {badge(s.name, i === on)}
              <span style={{ flex: 1 }}>{s.name}</span>
              {i === on && <Icon name="check" color={c.arc} />}
            </button>
          ))}
          <button
            className="kit-btn"
            type="button"
            style={{
              ...bare,
              ...row,
              width: "100%",
              boxSizing: "border-box",
              padding: "10px 14px",
              marginTop: 4,
              borderTop: "1px solid " + c.line,
              color: c.soft,
            }}
          >
            <Icon name="plus" />
            {action}
          </button>
        </div>
      )}
    </div>
  )
}
