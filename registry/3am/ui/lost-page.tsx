"use client"

import * as React from "react"
import { c, useReveal } from "@/registry/3am/lib/kit"
import { Btn, Art, Sect, curve, up, H2, head, lead } from "@/registry/3am/lib/base"

export interface LostPageProps {
  /** Code. */
  code?: string
  /** Title. */
  title?: string
  /** Text. */
  text?: string
  /** Action. */
  action?: string
  /** Other. */
  other?: string
  /** Href. */
  href?: string
  /** Other Href. */
  otherHref?: string
  /** Scene. */
  scene?: string
  /** Full. */
  full?: boolean
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A 404 with numbers you can only read by moving a light over them.
 *
 * @example
 * <LostPage />
 */
export function LostPage({
  code = "404",
  title = "This page went to bed",
  text = "The link is old, or we moved something. Try the front door.",
  action = "Go home",
  other = "Tell us",
  href = "/",
  otherHref = "",
  scene = "clouds",
  full = true,
  style,
}: LostPageProps) {
  const [ref, on] = useReveal(),
    box = React.useRef<HTMLDivElement>(null)
  return (
    <Sect ref={ref} data-art="" wide pad={false} style={{ ...style, overflow: "hidden" }}>
      <div
        ref={box}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty("--lx", e.clientX - r.left + "px")
          e.currentTarget.style.setProperty("--ly", e.clientY - r.top + "px")
        }}
        style={{
          position: "relative",
          minHeight: full ? "max(100svh - 160px, 560px)" : 520,
          display: "grid",
          placeItems: "center",
          textAlign: "center",
          padding: 20,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            maskImage: "radial-gradient(circle clamp(160px, 24cqw, 360px) at var(--lx, 50%) var(--ly, 40%), #000, transparent)",
            WebkitMaskImage:
              "radial-gradient(circle clamp(160px, 24cqw, 360px) at var(--lx, 50%) var(--ly, 40%), #000, transparent)",
          }}
        >
          <Art scene={scene} seed={3} px={4} live />
        </div>
        <div style={{ position: "relative" }}>
          <div
            aria-hidden
            style={{
              fontSize: "clamp(140px, 34cqw, 460px)",
              lineHeight: 0.85,
              letterSpacing: "-0.07em",
              color: c.arc,
              opacity: on ? 1 : 0,
              transform: on ? "none" : "scale(.94)",
              transition: "all 1.2s " + curve,
            }}
          >
            {code}
          </div>
          <h1 style={{ ...head(H2), marginTop: 28, ...up(2, on) }}>{title}</h1>
          <p style={{ ...lead, margin: "12px auto 28px", maxWidth: 360, ...up(3, on) }}>{text}</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, ...up(4, on) }}>
            <Btn kind="solid" size={48} icon="home" href={href}>
              {action}
            </Btn>
            {other && (
              <Btn kind="quiet" size={48} href={otherHref} style={{ background: c.page }}>
                {other}
              </Btn>
            )}
          </div>
        </div>
      </div>
    </Sect>
  )
}
