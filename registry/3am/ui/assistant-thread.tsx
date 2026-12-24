"use client"

import * as React from "react"
import { card, c, bare, row, Icon, small, type, button } from "@/registry/3am/lib/kit"

export interface AssistantThreadProps {
  /** The conversation so far. */
  messages?: Array<{ from: "you" | "assistant"; text: string }>
  /** What the assistant says it is doing while it thinks. */
  work?: string
  /** Answer to the next message in the demo. */
  reply?: string
  /** Hint inside the message field. */
  placeholder?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_ASSISTANT_THREAD_MESSAGES: NonNullable<AssistantThreadProps["messages"]> = [
  { from: "you", text: "Why did sign-ups drop on Tuesday?" },
  {
    from: "assistant",
    text: "The confirmation email was delayed for about three hours. People signed up, but most did not come back to confirm.",
  },
  { from: "you", text: "Can we win them back?" },
  { from: "assistant", text: "Yes. 412 addresses are still unconfirmed. I can draft a short reminder for you to check." },
]

/**
 * A conversation with a place to reply.
 *
 * Keyboard and screen readers: New messages are announced politely, and the thinking part opens with a button.
 *
 * When not to use it: It plays a sample reply. Connect your own AI service for real answers.
 *
 * @example
 * <AssistantThread
 *   messages={[
 *     { from: "you", text: "Why did sign-ups drop on Tuesday?" },
 *     { from: "assistant", text: "The confirmation email was delayed for about three hours. People signed up, but most did not come back to confirm." },
 *   ]}
 *   placeholder="Ask a follow-up"
 * />
 */
export function AssistantThread({
  messages = DEFAULT_ASSISTANT_THREAD_MESSAGES,
  work = "signups-may.csv\nemail-log.txt\nstatus-page.md",
  reply = "I have added that to the draft. Nothing is sent until you approve it.",
  placeholder = "Ask a follow-up",
  style,
}: AssistantThreadProps) {
  const [extra, setExtra] = React.useState<any[]>([])
  const [text, setText] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const send = (e: React.FormEvent) => {
    e.preventDefault()
    const t = text.trim()
    if (!t) return
    setExtra([...extra, { from: "you", text: t }, { from: "assistant", text: reply }])
    setText("")
  }
  const all = [...messages, ...extra]
  const log = React.useRef<HTMLDivElement>(null)
  const count = String(work || "")
    .split("\n")
    .filter(Boolean).length
  React.useEffect(() => {
    if (extra.length && log.current) log.current.scrollTop = log.current.scrollHeight
  }, [extra.length])
  return (
    <div style={{ ...style, ...card }}>
      <div
        ref={log}
        role="log"
        style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16, maxHeight: 440, overflowY: "auto" }}
      >
        {all.map((m: any, i: number) =>
          m.from === "you" ? (
            <div
              key={i}
              style={{
                alignSelf: "flex-end",
                maxWidth: "82%",
                padding: "10px 14px",
                borderRadius: 0,
                background: c.control,
                overflowWrap: "anywhere",
              }}
            >
              {m.text}
            </div>
          ) : (
            <div key={i} style={{ maxWidth: "92%", color: c.soft, fontSize: 15, lineHeight: "1.55em" }}>
              {m.text}
              {i === 1 && (
                <div style={{ marginTop: 10 }}>
                  <button
                    className="kit-btn"
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                    style={{ ...bare, ...row, gap: 6, color: c.dim }}
                  >
                    <Icon name="file" size={14} />
                    Read {count} {count === 1 ? "file" : "files"}
                    <span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}>
                      <Icon name="chevron" size={12} />
                    </span>
                  </button>
                  {open && <div style={{ ...small, padding: "8px 0 0 20px", whiteSpace: "pre-line" }}>{work}</div>}
                </div>
              )}
            </div>
          )
        )}
      </div>
      <form onSubmit={send} style={{ ...row, padding: 10, borderTop: "1px solid " + c.line }}>
        <input
          className="kit-field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label={placeholder}
          placeholder={placeholder}
          style={{
            ...type,
            fontSize: 16,
            flex: 1,
            minWidth: 0,
            height: 40,
            padding: "0 10px",
            border: 0,
            background: "transparent",
            color: c.text,
          }}
        />
        <button className="kit-btn" type="submit" aria-label="Send" style={{ ...button("accent"), width: 40, padding: 0 }}>
          <Icon name="up" />
        </button>
      </form>
    </div>
  )
}
