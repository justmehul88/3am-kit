"use client"

import * as React from "react"
import { card, between, bare, c, strong, button } from "@/registry/3am/lib/kit"

export interface CookieNoticeProps {
  /** Heading of the notice. */
  title?: string
  /** What the cookies are for. */
  text?: string
  /** Cookie groups people can switch. */
  options?: Array<{ label: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_COOKIE_NOTICE_OPTIONS: NonNullable<CookieNoticeProps["options"]> = [
  { label: "Page statistics" },
  { label: "Saved preferences" },
  { label: "Marketing" },
]

/**
 * Decline and accept carry the same weight.
 *
 * Keyboard and screen readers: Choices are real checkboxes, and the saved message is announced.
 *
 * When not to use it: It shows the choice but does not block cookies. Your own scripts have to follow the answer.
 *
 * @example
 * <CookieNotice
 *   title="Cookies on this site"
 *   options={[
 *     { label: "Page statistics" },
 *     { label: "Saved preferences" },
 *   ]}
 * />
 */
export function CookieNotice({
  title = "Cookies on this site",
  text = "Some keep the site working. Others help us see which pages are useful.",
  options = DEFAULT_COOKIE_NOTICE_OPTIONS,
  style,
}: CookieNoticeProps) {
  const [open, setOpen] = React.useState(false)
  const [on, setOn] = React.useState<boolean[]>(options.map(() => false))
  const [done, setDone] = React.useState("")
  if (done)
    return (
      <div
        style={{ ...style, ...card, ...between, padding: "14px 18px", animation: "kit-in .24s cubic-bezier(.2,.8,.2,1) both" }}
      >
        <span role="status">{done}</span>
        <button className="kit-btn" type="button" onClick={() => setDone("")} style={{ ...bare, minHeight: 32, color: c.arc }}>
          Change
        </button>
      </div>
    )
  return (
    <div style={{ ...style, ...card, padding: 20, background: c.raised, animation: "kit-in .28s cubic-bezier(.2,.8,.2,1) both" }}>
      <div style={strong}>{title}</div>
      <div style={{ color: c.soft, lineHeight: "1.55em", margin: "6px 0 16px" }}>{text}</div>
      {open && (
        <div style={{ marginBottom: 16 }}>
          {options.map((o: any, i: number) => (
            <label key={i} style={{ ...between, minHeight: 42, borderTop: "1px solid " + c.line, cursor: "pointer" }}>
              <span>{o.label}</span>
              <input
                className="kit-field"
                type="checkbox"
                checked={Boolean(on[i])}
                onChange={() => setOn(options.map((_: any, k: number) => (k === i ? !on[k] : Boolean(on[k]))))}
                style={{ width: 18, height: 18, margin: 0, accentColor: c.arc }}
              />
            </label>
          ))}
        </div>
      )}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button
          className="kit-btn"
          type="button"
          onClick={() => setDone("Only the needed cookies are on.")}
          style={{ ...button("main"), flex: "1 1 110px" }}
        >
          Decline
        </button>
        <button
          className="kit-btn"
          type="button"
          onClick={() => setDone("All cookies are on.")}
          style={{ ...button("main"), flex: "1 1 110px" }}
        >
          Accept
        </button>
        <button
          className="kit-btn"
          type="button"
          aria-expanded={open}
          onClick={() => (open ? setDone("Your choices are saved.") : setOpen(true))}
          style={{ ...button("quiet"), flex: "1 1 110px" }}
        >
          {open ? "Save choices" : "Choose"}
        </button>
      </div>
    </div>
  )
}
