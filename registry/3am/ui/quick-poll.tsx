"use client"

import * as React from "react"
import { button, num, card, strong, small } from "@/registry/3am/lib/kit"

export interface QuickPollProps {
  /** What you ask. */
  question?: string
  /** First answer. */
  first?: string
  /** Second answer. */
  second?: string
  /** Share of the first answer before anyone votes, in percent. */
  yes?: number
  /** Votes counted before anyone votes. */
  votes?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Two answers that resize with the vote.
 *
 * Keyboard and screen readers: Answers are buttons that say whether they are picked. Results are written out.
 *
 * When not to use it: Votes are not stored. Connect your own database to count them.
 *
 * @example
 * <QuickPoll
 *   question="Will it snow this weekend?"
 *   first="Yes"
 *   second="No"
 *   yes={64}
 * />
 */
export function QuickPoll({
  question = "Will it snow this weekend?",
  yes = 64,
  votes = 1284,
  first = "Yes",
  second = "No",
  style,
}: QuickPollProps) {
  const [pick, setPick] = React.useState<"a" | "b" | null>(null)
  const a = Math.round((((yes / 100) * votes + (pick === "a" ? 1 : 0)) / (votes + (pick ? 1 : 0))) * 100)
  const side = (key: "a" | "b", label: string, v: number) => (
    <button
      className="kit-btn"
      type="button"
      aria-pressed={pick === key}
      onClick={() => setPick(pick === key ? null : key)}
      style={{
        ...button(pick === key ? "accent" : "quiet"),
        flex: pick ? Math.max(28, v) : 50,
        minWidth: 0,
        justifyContent: "space-between",
        transition: "flex .4s cubic-bezier(.2,.8,.2,1)",
      }}
    >
      <span>{label}</span>
      {pick && <span style={num}>{v}%</span>}
    </button>
  )
  return (
    <div style={{ ...style, ...card, padding: 18 }}>
      <div style={{ ...strong, marginBottom: 14 }}>{question}</div>
      <div style={{ display: "flex", gap: 6 }}>
        {side("a", first, a)}
        {side("b", second, 100 - a)}
      </div>
      <div style={{ ...small, marginTop: 12 }}>{(votes + (pick ? 1 : 0)).toLocaleString("en-US")} votes</div>
    </div>
  )
}
