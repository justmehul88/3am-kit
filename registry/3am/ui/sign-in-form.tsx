"use client"

import * as React from "react"
import { card, c, row, enter, Icon, bare, field, button } from "@/registry/3am/lib/kit"

export interface SignInFormProps {
  /** Heading of the form. */
  title?: string
  /** Line under the heading. */
  note?: string
  /** Text of the main button. */
  action?: string
  /** Text of the second way to sign in. */
  other?: string
  /** Message after the form is sent. */
  done?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Email first, with a passkey option.
 *
 * Keyboard and screen readers: The email field has a label. Errors are announced at once, and the success message is announced after sending.
 *
 * When not to use it: It only shows the screens. It does not check passwords or create accounts, so connect it to your own sign-in service.
 *
 * @example
 * <SignInForm
 *   title="Welcome back"
 *   note="We will email you a link. No password."
 *   action="Email me a link"
 *   other="Use a passkey"
 * />
 */
export function SignInForm({
  title = "Welcome back",
  note = "We will email you a link. No password.",
  action = "Email me a link",
  other = "Use a passkey",
  done = "Check the inbox for",
  style,
}: SignInFormProps) {
  const [mail, setMail] = React.useState("")
  const [state, setState] = React.useState<"" | "bad" | "sent">("")
  const id = React.useId()
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setState(/^\S+@\S+\.\S+$/.test(mail) ? "sent" : "bad")
  }
  return (
    <div style={{ ...style, ...card, padding: 28 }}>
      <div style={{ fontSize: 24, lineHeight: "1.25em", fontWeight: 400, letterSpacing: "-0.025em" }}>{title}</div>
      <div style={{ color: c.soft, margin: "6px 0 24px" }}>{note}</div>
      {state === "sent" ? (
        <div
          role="status"
          style={{ ...row, ...enter, alignItems: "flex-start", padding: 16, borderRadius: 0, background: c.raised }}
        >
          <Icon name="check" color={c.good} size={18} />
          <span>
            {done} <span style={{ overflowWrap: "anywhere" }}>{mail}</span>.{" "}
            <button className="kit-btn" type="button" onClick={() => setState("")} style={{ ...bare, color: c.arc }}>
              Change
            </button>
          </span>
        </div>
      ) : (
        <form noValidate onSubmit={submit}>
          <label htmlFor={id} style={{ display: "block", marginBottom: 6 }}>
            Email
          </label>
          <input
            className="kit-field"
            id={id}
            type="email"
            autoComplete="email"
            value={mail}
            aria-invalid={state === "bad"}
            aria-describedby={id + "e"}
            onChange={(e) => {
              setMail(e.target.value)
              setState("")
            }}
            style={{
              ...field,
              borderColor: state === "bad" ? c.bad : c.strong,
              animation: state === "bad" ? "kit-shake .16s linear 2" : undefined,
            }}
          />
          <div id={id + "e"} role="alert" style={{ minHeight: 20, margin: "4px 0 8px", fontSize: 13, color: c.bad }}>
            {state === "bad" ? <span style={{ ...enter, display: "block" }}>Enter an email like name@site.com</span> : ""}
          </div>
          <button className="kit-btn" type="submit" style={{ ...button("main"), width: "100%", height: 44 }}>
            {action}
          </button>
          <button className="kit-btn" type="button" style={{ ...button("quiet"), width: "100%", height: 44, marginTop: 8 }}>
            <Icon name="lock" />
            {other}
          </button>
        </form>
      )}
    </div>
  )
}
