"use client"

import * as React from "react"
import { c, card, small, bare, label as labelStyle } from "@/registry/3am/lib/kit"

export type ApprovalStatus = "waiting" | "approved" | "sent-back"

export interface ApprovalCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style"> {
  /** Who is asking. */
  person?: string
  /** What they want to do. */
  request?: string
  /** What will happen. */
  detail?: string
  /** State set from your own code. */
  status?: ApprovalStatus
  /** State at the start. */
  defaultStatus?: ApprovalStatus
  /** Runs with the new state when someone decides. */
  onStatusChange?: (status: ApprovalStatus) => void
  style?: React.CSSProperties
}

const TONE: Record<ApprovalStatus, { color: string; text: string }> = {
  waiting: { color: c.arc, text: "Waiting on you" },
  approved: { color: c.good, text: "Approved" },
  "sent-back": { color: c.bad, text: "Sent back" },
}

/** A request someone can approve, send back or undo. */
export function ApprovalCard({
  person = "Ines Okafor",
  request = "Wants to publish the spring price list",
  detail = "14 prices change. Goes live on Thursday at 8:00.",
  status,
  defaultStatus = "waiting",
  onStatusChange,
  style,
  ...props
}: ApprovalCardProps) {
  const [inner, setInner] = React.useState<ApprovalStatus>(defaultStatus)
  const now = status ?? inner
  const set = (s: ApprovalStatus) => {
    if (status === undefined) setInner(s)
    onStatusChange?.(s)
  }
  const tone = TONE[now]
  const action: React.CSSProperties = {
    ...bare,
    ...labelStyle,
    height: 40,
    flex: 1,
    display: "grid",
    placeItems: "center",
    textAlign: "center",
  }
  return (
    <div style={{ ...card, padding: 20, display: "flex", flexDirection: "column", gap: 18, ...style }} {...props}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          aria-hidden
          style={{ width: 8, height: 8, background: tone.color, transition: "background-color .24s cubic-bezier(.2,.8,.2,1)" }}
        />
        <span style={{ ...labelStyle, flex: 1, color: c.soft }}>{person}</span>
        <span
          key={now}
          role="status"
          style={{ ...small, color: tone.color, animation: "kit-in .24s cubic-bezier(.2,.8,.2,1) both" }}
        >
          {tone.text}
        </span>
      </div>
      <div style={{ display: "grid", gap: 6 }}>
        <div style={{ fontSize: 20, lineHeight: "1.3", letterSpacing: "-0.015em" }}>{request}</div>
        <div style={{ fontSize: 15, lineHeight: "1.55", color: c.soft }}>{detail}</div>
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {now === "waiting" ? (
          <>
            <button
              type="button"
              className="kit-btn"
              onClick={() => set("sent-back")}
              style={{ ...action, background: c.control, color: c.text }}
            >
              Send back
            </button>
            <button
              type="button"
              className="kit-btn"
              onClick={() => set("approved")}
              style={{ ...action, background: c.wash, border: "1px solid " + c.arc, color: c.arc }}
            >
              Approve
            </button>
          </>
        ) : (
          <button
            type="button"
            className="kit-btn"
            onClick={() => set("waiting")}
            style={{ ...action, background: "transparent", border: "1px solid " + c.strong, color: c.text }}
          >
            Undo
          </button>
        )}
      </div>
    </div>
  )
}
