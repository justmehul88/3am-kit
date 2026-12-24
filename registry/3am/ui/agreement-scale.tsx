"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { card, strong, bare, c, between, small } from "@/registry/3am/lib/kit"

export interface AgreementScaleProps {
  /** The statement people answer. */
  question?: string
  /** Word at the left end. */
  low?: string
  /** Word at the right end. */
  high?: string
  /** How many boxes there are. */
  steps?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A scale that grows away from the middle.
 *
 * Keyboard and screen readers: A labeled group of buttons. The choice is marked as pressed and announced.
 *
 * When not to use it: Skip more than seven steps. People stop telling them apart.
 *
 * @example
 * <AgreementScale
 *   question="Meetings should end five minutes early"
 *   low="Disagree"
 *   high="Agree"
 *   steps={7}
 * />
 */
export function AgreementScale({
  question = "Meetings should end five minutes early",
  low = "Disagree",
  high = "Agree",
  steps = 7,
  style,
}: AgreementScaleProps) {
  const [v, setV] = React.useState(Math.ceil(steps / 2))
  const now = Math.min(v, steps),
    mid = (steps + 1) / 2
  const say =
    now === mid
      ? "No strong view"
      : now < mid
        ? (now === 1 ? "Strongly " : "Mostly ") + low.toLowerCase()
        : (now === steps ? "Strongly " : "Mostly ") + high.toLowerCase()
  return (
    <fieldset style={{ ...style, ...card, margin: 0, padding: 20, minWidth: 0 }}>
      <legend style={{ ...strong, float: "left", width: "100%", padding: 0, marginBottom: 18 }}>{question}</legend>
      <div style={{ clear: "both", display: "flex", alignItems: "flex-end", gap: 6, height: 64 }}>
        {Array.from({ length: steps }, (_, i) => {
          const n = i + 1,
            far = Math.abs(n - mid) / (mid - 1)
          return (
            <button
              className="kit-btn"
              key={n}
              type="button"
              aria-pressed={n === now}
              aria-label={n + " of " + steps}
              onClick={() => setV(n)}
              style={{ ...bare, flex: 1, height: "100%", display: "flex", alignItems: "flex-end" }}
            >
              <motion.span
                initial={false}
                animate={{ height: 18 + far * 28 + (n === now ? 14 : 0) }}
                style={{ width: "100%", borderRadius: 0, background: n === now ? c.arc : c.control }}
              />
            </button>
          )
        })}
      </div>
      <div style={{ ...between, ...small, marginTop: 12 }}>
        <span>{low}</span>
        <span role="status" style={{ color: c.text }}>
          {say}
        </span>
        <span>{high}</span>
      </div>
    </fieldset>
  )
}
