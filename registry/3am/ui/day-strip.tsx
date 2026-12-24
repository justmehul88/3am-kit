"use client"

import * as React from "react"
import { c, card, bare, label as labelStyle } from "@/registry/3am/lib/kit"

export interface Day {
  name: string
  date: string
  /** People free that day. 0 makes the day unavailable. */
  free: number
}

export interface DayStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style" | "onChange"> {
  /** Heading above the days. */
  title?: string
  /** Days with a number, a message and whether they are free. */
  days?: Day[]
  /** The chosen day, set from your own code. */
  value?: number
  /** Day chosen at the start, counted from 0. */
  defaultValue?: number
  /** Runs with the number of the chosen day. */
  onValueChange?: (index: number) => void
  style?: React.CSSProperties
}

const DEFAULT_DAYS: Day[] = [
  { name: "Mon", date: "11", free: 0 },
  { name: "Tue", date: "12", free: 2 },
  { name: "Wed", date: "13", free: 3 },
  { name: "Thu", date: "14", free: 1 },
  { name: "Fri", date: "15", free: 0 },
]
const FULL: Record<string, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
}
const WORDS = ["no one is", "one person is", "two people are", "three people are", "four people are"]

/** A five day picker that explains each choice. */
export function DayStrip({
  title = "Pick a review day",
  days = DEFAULT_DAYS,
  value,
  defaultValue = 1,
  onValueChange,
  style,
  ...props
}: DayStripProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const now = value ?? inner
  const pick = (i: number) => {
    if (value === undefined) setInner(i)
    onValueChange?.(i)
  }
  const d = days[now]
  return (
    <div style={{ ...card, padding: 20, display: "flex", flexDirection: "column", gap: 18, ...style }} {...props}>
      <div style={labelStyle}>{title}</div>
      <div role="radiogroup" aria-label={title} style={{ display: "flex", gap: 8 }}>
        {days.map((day, i) => {
          const on = i === now,
            off = day.free === 0
          return (
            <button
              key={day.name}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={off}
              onClick={() => pick(i)}
              className="kit-btn"
              style={{
                ...bare,
                flex: 1,
                minWidth: 0,
                height: 72,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                background: on ? c.wash : off ? "transparent" : c.control,
                border: "1px solid " + (on ? c.arc : c.line),
                color: on ? c.arc : off ? c.dim : c.text,
                cursor: off ? "not-allowed" : "pointer",
                opacity: off ? 0.6 : 1,
              }}
            >
              <span style={{ fontSize: 13, color: on ? c.arc : c.soft }}>{day.name}</span>
              <span style={labelStyle}>{day.date}</span>
            </button>
          )
        })}
      </div>
      {d && (
        <div
          key={now}
          role="status"
          style={{ fontSize: 15, lineHeight: "1.55", color: c.soft, animation: "kit-in .24s cubic-bezier(.2,.8,.2,1) both" }}
        >
          {(FULL[d.name] ?? d.name) + " " + d.date + ", " + (WORDS[d.free] ?? d.free + " people are") + " free"}
        </div>
      )}
    </div>
  )
}
