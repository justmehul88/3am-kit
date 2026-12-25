"use client"

import * as React from "react"
import { c, card, between, num, useReveal, rise } from "@/registry/3am/lib/kit"
import { curve, mix } from "@/registry/3am/lib/base"

const frame: React.CSSProperties = { ...card, padding: 20, overflow: "visible" }

const Head = ({ title, note, children }: any) => (
  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: 12,
      marginBottom: 18,
    }}
  >
    <span>
      <span style={{ display: "block", fontSize: 18, lineHeight: "24px" }}>{title}</span>
      {note && <span style={{ color: c.dim }}>{note}</span>}
    </span>
    {children}
  </div>
)

const arc = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => {
  const p = (r: number, a: number) => (cx + Math.sin(a) * r).toFixed(2) + " " + (cy - Math.cos(a) * r).toFixed(2),
    big = a1 - a0 > Math.PI ? 1 : 0
  return (
    "M" +
    p(r1, a0) +
    "A" +
    r1 +
    " " +
    r1 +
    " 0 " +
    big +
    " 1 " +
    p(r1, a1) +
    "L" +
    p(r0, a1) +
    "A" +
    r0 +
    " " +
    r0 +
    " 0 " +
    big +
    " 0 " +
    p(r0, a0) +
    "Z"
  )
}

export interface TargetBarsProps {
  /** Title. */
  title?: string
  /** Items. */
  items?: Array<{ name: string; value: number; goal: number; max: number }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Thin bars against a mark, for goals that are nearly there.
 *
 * @example
 * <TargetBars />
 */
export function TargetBars({
  title = "This quarter",
  items = [
    { name: "New sites", value: 46, goal: 50, max: 70 },
    { name: "Notes read", value: 91, goal: 85, max: 100 },
    { name: "Calls avoided", value: 320, goal: 400, max: 500 },
    { name: "Days without a gap", value: 23, goal: 20, max: 31 },
  ],
  style,
}: TargetBarsProps) {
  const [ref, on] = useReveal()
  return (
    <div ref={ref} style={{ ...style, ...frame }}>
      <Head title={title} note={items.filter((i: any) => i.value >= i.goal).length + " of " + items.length + " goals met"} />
      {items.map((i: any, k: number) => {
        const y = i.value >= i.goal
        return (
          <div key={k} style={{ padding: "12px 0", ...rise(k, on) }}>
            <div style={{ ...between, marginBottom: 10 }}>
              <span>{i.name}</span>
              <span style={{ ...num, color: c.dim }}>
                <span style={{ color: y ? c.good : c.text }}>{i.value}</span> of {i.goal}
              </span>
            </div>
            <div
              role="img"
              aria-label={i.value + " of a goal of " + i.goal}
              style={{ position: "relative", height: 14, background: c.control }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: ((i.goal * 0.75) / i.max) * 100 + "%",
                  background: mix(c.text, 6),
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 4,
                  height: 6,
                  width: (i.value / i.max) * 100 + "%",
                  background: y ? c.good : c.arc,
                  transformOrigin: "0 0",
                  transform: on ? "none" : "scaleX(0)",
                  transition: "transform 1.1s " + curve + " " + (150 + k * 90) + "ms",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: (i.goal / i.max) * 100 + "%",
                  top: -4,
                  height: 22,
                  width: 2,
                  background: c.text,
                  transform: on ? "none" : "scaleY(0)",
                  transition: "transform .4s " + curve + " " + (700 + k * 90) + "ms",
                }}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
