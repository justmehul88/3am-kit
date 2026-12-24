"use client"

import * as React from "react"
import { useReveal, strong, c, rise, card, between, small, button, num } from "@/registry/3am/lib/kit"

export interface FixtureCardProps {
  /** Name of the league. */
  league?: string
  /** When it starts. */
  time?: string
  /** Home team. */
  home?: string
  /** Away team. */
  away?: string
  /** Last results at home, such as WWDLW. */
  homeForm?: string
  /** Last results away. */
  awayForm?: string
  /** Number for a home win. */
  homeOdds?: number
  /** Number for a draw. */
  drawOdds?: number
  /** Number for an away win. */
  awayOdds?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Two teams, recent form and three chances.
 *
 * Keyboard and screen readers: Each choice is a button that says whether it is picked, and recent results are read out.
 *
 * When not to use it: Skip the odds if you only show the match. Betting has its own rules in most countries.
 *
 * @example
 * <FixtureCard
 *   league="Coast League"
 *   time="Saturday, 15:00"
 *   home="Port Alder"
 *   away="Kestrel Bay"
 * />
 */
export function FixtureCard({
  league = "Coast League",
  time = "Saturday, 15:00",
  home = "Port Alder",
  away = "Kestrel Bay",
  homeForm = "WWDLW",
  awayForm = "LDWWL",
  homeOdds = 46,
  drawOdds = 29,
  awayOdds = 25,
  style,
}: FixtureCardProps) {
  const [ref, shown] = useReveal()
  const [pick, setPick] = React.useState(-1)
  const team = (n: string, form: string, right: boolean) => (
    <div style={{ flex: 1, minWidth: 0, textAlign: right ? "right" : "left" }}>
      <div style={{ ...strong, fontSize: 20, lineHeight: "1.25em", letterSpacing: "-0.02em" }}>{n}</div>
      <div
        aria-label={"Recent results " + form}
        style={{ display: "flex", gap: 4, marginTop: 10, justifyContent: right ? "flex-end" : "flex-start" }}
      >
        {form.split("").map((f, i) => (
          <span
            aria-hidden
            key={i}
            style={{
              width: 20,
              height: 20,
              borderRadius: 0,
              display: "grid",
              placeItems: "center",
              fontSize: 12,
              fontWeight: 400,
              background: f === "W" ? c.good : f === "L" ? c.bad : c.control,
              color: f === "D" ? c.text : c.ink,
              ...rise(i, shown),
            }}
          >
            {f}
          </span>
        ))}
      </div>
    </div>
  )
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
      <div style={{ ...between, ...small, marginBottom: 20 }}>
        <span>{league}</span>
        <span>{time}</span>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        {team(home, homeForm, false)}
        <span style={{ color: c.dim, paddingTop: 4 }}>v</span>
        {team(away, awayForm, true)}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 22 }}>
        {[
          ["Home", homeOdds],
          ["Draw", drawOdds],
          ["Away", awayOdds],
        ].map(([l, v]: any, i) => (
          <button
            className="kit-btn"
            key={l}
            type="button"
            aria-pressed={pick === i}
            onClick={() => setPick(pick === i ? -1 : i)}
            style={{
              ...button(pick === i ? "accent" : "quiet"),
              flex: 1,
              minWidth: 0,
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignContent: "center",
              height: "auto",
              minHeight: 44,
              gap: "0 6px",
              padding: "6px 12px",
            }}
          >
            <span>{l}</span>
            <span style={num}>{v}%</span>
          </button>
        ))}
      </div>
    </div>
  )
}
