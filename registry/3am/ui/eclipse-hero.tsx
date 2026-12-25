"use client"

import * as React from "react"
import { c, useReveal } from "@/registry/3am/lib/kit"
import { Btn, Pic, Sect, Words, curve, mix, up, H1, lead } from "@/registry/3am/lib/base"

const two = { display: "flex", flexWrap: "wrap", gap: 10 } as React.CSSProperties

export interface EclipseHeroProps {
  /** Title. */
  title?: string
  /** Text. */
  text?: string
  /** Main. */
  main?: string
  /** Other. */
  other?: string
  /** Href. */
  href?: string
  /** Other Href. */
  otherHref?: string
  /** Scene. */
  scene?: string
  /** Image. */
  image?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A centered headline in front of an eclipse that follows the pointer.
 *
 * @example
 * <EclipseHero />
 */
export function EclipseHero({
  title = "Software for the hours nobody sees",
  text = "Handovers, rosters and alerts for teams that work while everyone else sleeps.",
  main = "Start free",
  other = "See a night in the life",
  href = "",
  otherHref = "",
  scene = "halo",
  image = "",
  style,
}: EclipseHeroProps) {
  const [ref, on] = useReveal()
  return (
    <Sect ref={ref} data-art="" pad={false} wide style={{ ...style, overflow: "hidden" }}>
      <div
        style={{
          position: "relative",
          minHeight: "clamp(560px, 62cqw, 860px)",
          display: "grid",
          placeItems: "center",
          padding: "clamp(80px, 9cqw, 140px) 20px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: on ? 1 : 0,
            transform: on ? "none" : "scale(1.06)",
            transition: "opacity 1.6s " + curve + ", transform 2.2s " + curve,
          }}
        >
          <Pic image={image} scene={scene} seed={1} px={4} live ratio="auto" style={{ position: "absolute", inset: 0 }} />
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(closest-side, " + mix(c.page, 80) + " 40%, transparent)",
          }}
        />
        <div style={{ position: "relative", maxWidth: 860 }}>
          <Words as="h1" text={title} on={on} size={H1} />
          <p style={{ ...lead, maxWidth: 520, margin: "24px auto 36px", ...up(5, on) }}>{text}</p>
          <div style={{ ...two, justifyContent: "center", ...up(7, on) }}>
            <Btn kind="solid" size={50} icon="right" href={href}>
              {main}
            </Btn>
            <Btn kind="quiet" size={50} href={otherHref} style={{ background: c.page }}>
              {other}
            </Btn>
          </div>
        </div>
      </div>
    </Sect>
  )
}
