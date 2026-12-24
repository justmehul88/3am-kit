"use client"

import * as React from "react"
import { c, num, useStill, feel, card, between, small } from "@/registry/3am/lib/kit"

function Flap({ value, still }: { value: string; still: boolean }) {
  const [pair, setPair] = React.useState([value, value])
  if (pair[0] !== value) setPair([value, pair[0]])
  const [now, old] = pair[0] === value ? pair : [value, pair[0]]
  const half = (top: boolean, text: string, extra: React.CSSProperties = {}): React.ReactElement => (
    <span
      aria-hidden
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        [top ? "top" : "bottom"]: 0,
        height: "calc(50% - .5px)",
        overflow: "hidden",
        background: top ? c.control : c.raised,
        backfaceVisibility: "hidden",
        ...extra,
      }}
    >
      <span
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          [top ? "top" : "bottom"]: 0,
          height: "calc(200% + 1px)",
          display: "grid",
          placeItems: "center",
        }}
      >
        {text}
      </span>
    </span>
  )
  return (
    <span
      style={{
        position: "relative",
        display: "block",
        flex: "1 1 0",
        minWidth: 0,
        aspectRatio: "0.68",
        perspective: "4em",
        ...num,
      }}
    >
      {half(true, now)}
      {half(false, still ? now : old)}
      {!still && now !== old && (
        <React.Fragment key={now + old}>
          {half(true, old, { transformOrigin: "50% 100%", animation: "flap-a .26s cubic-bezier(.5,0,1,.6) both", zIndex: 2 })}
          {half(false, now, {
            transformOrigin: "50% 0%",
            animation: "flap-b .34s cubic-bezier(.2,.9,.3,1.25) .24s both",
            zIndex: 2,
          })}
        </React.Fragment>
      )}
    </span>
  )
}

export interface FlipClockProps {
  /** Shows the visitor's own time, or counts up from a time you set. */
  mode?: "Local time" | "Count from"
  /** Time to count from, such as 03:00. */
  start?: string
  /** Small line under the clock. */
  label?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A split-flap clock with real folding digits.
 *
 * Keyboard and screen readers: Announced as a timer in hours and minutes, so it does not speak every second.
 *
 * When not to use it: It does not count down to a date. Skip it for launch deadlines.
 *
 * @example
 * <FlipClock
 *   mode="Local time"
 *   start="03:00"
 *   label="Go to bed"
 * />
 */
export function FlipClock({ mode = "Local time", start = "03:00", label = "Go to bed", style }: FlipClockProps) {
  const still = useStill()
  const [clock, setClock] = React.useState(start + ":00")
  React.useEffect(() => {
    const two = (n: number) => String(n).padStart(2, "0")
    const [h, m] = String(start)
        .split(":")
        .map((v) => parseInt(v) || 0),
      zero = Date.now()
    const read = () => {
      if (mode === "Local time") {
        const d = new Date()
        return two(d.getHours()) + ":" + two(d.getMinutes()) + ":" + two(d.getSeconds())
      }
      const s = (h * 3600 + m * 60 + Math.floor((Date.now() - zero) / 1000)) % 86400
      return two(Math.floor(s / 3600)) + ":" + two(Math.floor(s / 60) % 60) + ":" + two(s % 60)
    }
    setClock(read())
    const id = window.setInterval(() => setClock(read()), 250)
    return () => window.clearInterval(id)
  }, [mode, start])
  const seen = React.useRef(clock)
  React.useEffect(() => {
    if (seen.current !== clock) {
      seen.current = clock
      feel("tick")
    }
  }, [clock])
  return (
    <div style={{ ...style, ...card, padding: 20, containerType: "inline-size" } as React.CSSProperties}>
      <style>{"@keyframes flap-a{to{transform:rotateX(-90deg)}}@keyframes flap-b{from{transform:rotateX(90deg)}}"}</style>
      <div
        role="timer"
        aria-label={clock.slice(0, 5)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1.4cqw",
          fontSize: "15cqw",
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
      >
        {clock.split("").map((ch, i) =>
          ch === ":" ? (
            <span aria-hidden key={i} style={{ display: "grid", gap: "2.4cqw", padding: "0 .6cqw" }}>
              {[0, 1].map((k) => (
                <span key={k} style={{ width: "1.7cqw", height: "1.7cqw", background: c.arc }} />
              ))}
            </span>
          ) : (
            <Flap key={i} value={ch} still={still} />
          )
        )}
      </div>
      {label && (
        <div style={{ ...between, ...small, marginTop: 16 }}>
          <span>{label}</span>
          <span>{mode === "Local time" ? "Your time" : "Counting from " + start}</span>
        </div>
      )}
    </div>
  )
}
