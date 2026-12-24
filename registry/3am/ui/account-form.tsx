"use client"

import * as React from "react"
import { card, strong, field, between, c, button, enter, row, bare } from "@/registry/3am/lib/kit"

export interface AccountFormProps {
  /** Heading of the form. */
  title?: string
  /** Name filled in at the start. */
  name?: string
  /** Email filled in at the start. */
  mail?: string
  /** Text of the delete button. */
  danger?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Edit a name and delete with care.
 *
 * Keyboard and screen readers: Fields have labels. Deleting takes a second, separate confirmation.
 *
 * When not to use it: It does not save anything by itself. Connect the buttons to your own account service.
 *
 * @example
 * <AccountForm
 *   title="Your account"
 *   name="Tomas Reyes"
 *   mail="tomas@example.com"
 *   danger="Delete this account"
 * />
 */
export function AccountForm({
  title = "Your account",
  name = "Tomas Reyes",
  mail = "tomas@example.com",
  danger = "Delete this account",
  style,
}: AccountFormProps) {
  const [value, setValue] = React.useState(name)
  const [saved, setSaved] = React.useState(name)
  const [sure, setSure] = React.useState(false)
  const id = React.useId()
  React.useEffect(() => {
    setValue(name)
    setSaved(name)
  }, [name])
  const dirty = value.trim() !== saved && value.trim() !== ""
  return (
    <div style={{ ...style, ...card }}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (dirty) setSaved(value.trim())
        }}
        style={{ padding: 22 }}
      >
        <div style={{ ...strong, fontSize: 18, marginBottom: 18 }}>{title}</div>
        <label htmlFor={id} style={{ display: "block", marginBottom: 6 }}>
          Name
        </label>
        <input className="kit-field" id={id} value={value} onChange={(e) => setValue(e.target.value)} style={field} />
        <div style={{ ...between, marginTop: 18 }}>
          <span>
            <span style={{ display: "block" }}>Email</span>
            <span style={{ color: c.soft }}>{mail}</span>
          </span>
          <button
            className="kit-btn"
            type="submit"
            disabled={!dirty}
            style={{
              ...button(dirty ? "main" : "quiet"),
              opacity: dirty ? 1 : 0.6,
              transition:
                "opacity .2s cubic-bezier(.2,.8,.2,1), background-color .2s cubic-bezier(.2,.8,.2,1), border-color .2s cubic-bezier(.2,.8,.2,1), color .2s cubic-bezier(.2,.8,.2,1)",
              cursor: dirty ? "pointer" : "default",
            }}
          >
            {dirty ? "Save" : "Saved"}
          </button>
        </div>
      </form>
      <div style={{ ...between, flexWrap: "wrap", padding: "16px 22px", borderTop: "1px solid " + c.line }}>
        <span key={sure ? "y" : "n"} style={{ ...enter, color: sure ? c.text : c.soft }}>
          {sure ? "Everything will be removed." : danger}
        </span>
        {sure ? (
          <span style={{ ...row, ...enter, gap: 8 }}>
            <button className="kit-btn" type="button" onClick={() => setSure(false)} style={button("quiet")}>
              Keep it
            </button>
            <button
              className="kit-btn"
              type="button"
              onClick={() => setSure(false)}
              style={{ ...button("quiet"), background: c.bad, color: c.ink }}
            >
              Delete
            </button>
          </span>
        ) : (
          <button
            className="kit-btn"
            type="button"
            onClick={() => setSure(true)}
            style={{ ...bare, minHeight: 40, color: c.bad }}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  )
}
