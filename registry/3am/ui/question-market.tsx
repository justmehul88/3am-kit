"use client"

import * as React from "react"
import { useReveal, card, strong, bare, between, c, num, small } from "@/registry/3am/lib/kit"

export interface QuestionMarketProps {
  /** What people are guessing. */
  question?: string
  /** When it ends. */
  closes?: string
  /** How much has been put in. */
  volume?: string
  /** Answers and their chance in percent. */
  options?: Array<{ name: string; chance: number }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_QUESTION_MARKET_OPTIONS: NonNullable<QuestionMarketProps["options"]> = [
  { name: "Before July", chance: 58 },
  { name: "In July", chance: 27 },
  { name: "Later", chance: 15 },
]

/**
 * One question with a chance for each answer.
 *
 * Keyboard and screen readers: Each answer is a button that says whether it is picked, with its chance written out.
 *
 * When not to use it: Sample design only. Real money markets need licenses in most places.
 *
 * @example
 * <QuestionMarket
 *   question="When will the river ferry reopen?"
 *   closes="Closes June 30"
 *   volume="3,180 forecasts"
 *   options={[
 *     { name: "Before July", chance: 58 },
 *     { name: "In July", chance: 27 },
 *   ]}
 * />
 */
export function QuestionMarket({
  question = "When will the river ferry reopen?",
  closes = "Closes June 30",
  volume = "3,180 forecasts",
  options = DEFAULT_QUESTION_MARKET_OPTIONS,
  style,
}: QuestionMarketProps) {
  const [ref, shown] = useReveal()
  const [pick, setPick] = React.useState<number | null>(null)
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
      <div style={{ ...strong, fontSize: 18, lineHeight: "1.35em", marginBottom: 16 }}>{question}</div>
      <div style={{ display: "grid", gap: 8 }}>
        {options.map((o: any, i: number) => (
          <button
            className="kit-btn"
            key={i}
            type="button"
            aria-pressed={pick === i}
            onClick={() => setPick(pick === i ? null : i)}
            style={{
              ...bare,
              ...between,
              position: "relative",
              height: 46,
              padding: "0 14px",
              borderRadius: 0,
              overflow: "hidden",
              background: c.raised,
              outline: pick === i ? "1px solid " + c.arc : "none",
              outlineOffset: -1,
            }}
          >
            <span
              aria-hidden
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: shown ? o.chance + "%" : "0%",
                transition: "width .7s cubic-bezier(.2,.8,.2,1) " + i * 90 + "ms, background-color .2s",
                background: pick === i ? "color-mix(in srgb, " + c.arc + " 26%, transparent)" : c.control,
              }}
            />
            <span style={{ position: "relative" }}>{o.name}</span>
            <span style={{ ...num, ...strong, position: "relative" }}>{o.chance}%</span>
          </button>
        ))}
      </div>
      <div style={{ ...between, ...small, marginTop: 16 }}>
        <span>{pick === null ? volume : "You picked " + options[pick].name}</span>
        <span>{closes}</span>
      </div>
    </div>
  )
}
