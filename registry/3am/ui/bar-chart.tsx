"use client"

import * as React from "react"
import { c, card, between, small, useReveal } from "@/registry/3am/lib/kit"
import { Roll, curve, words, nums } from "@/registry/3am/lib/base"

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

const useKeys = (n: number, at: number, set: (k: number) => void) => ({
  tabIndex: 0,
  "data-kp": "",
  onKeyDown: (e: any) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      set(Math.min(n - 1, at + 1))
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      set(Math.max(0, at < 0 ? n - 1 : at - 1))
    }
    if (e.key === "Escape") set(-1)
  },
})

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

export interface BarChartProps {
  /** Title. */
  title?: string
  /** Labels. */
  labels?: string
  /** Data. */
  data?: string
  /** Unit. */
  unit?: string
  /** Tall. */
  tall?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Bars that rise in turn. The one you point at speaks up.
 *
 * @example
 * <BarChart />
 */
export function BarChart({
  title = "Notes per day",
  labels = "Mon, Tue, Wed, Thu, Fri, Sat, Sun",
  data = "46, 58, 39, 72, 64, 88, 51",
  unit = "notes",
  tall: height = 240,
  style,
}: BarChartProps) {
  const [ref, on] = useReveal(),
    d = nums(data),
    lb = words(labels),
    max = Math.max(...d, 1),
    best = d.indexOf(max),
    [at, setAt] = React.useState(-1),
    k = at < 0 ? best : at,
    avg = d.reduce((a, b) => a + b, 0) / (d.length || 1)
  return (
    <div ref={ref} style={{ ...style, ...frame }}>
      <Head title={title} note={at < 0 ? "Busiest on " + lb[best] : lb[k]}>
        <span style={{ fontSize: 28 }}>
          <Roll value={String(d[k])} />
          <span style={{ fontSize: 14, color: c.dim, marginLeft: 6 }}>{unit}</span>
        </span>
      </Head>
      <div
        {...useKeys(d.length, at, setAt)}
        role="img"
        aria-label={title + ": " + lb.map((l, i) => l + " " + d[i]).join(", ")}
        onPointerLeave={() => setAt(-1)}
        style={{ position: "relative", display: "flex", gap: "clamp(4px, 1.500%, 10px)", height }}
      >
        {d.map((v, i) => (
          <div
            key={i}
            onPointerEnter={() => setAt(i)}
            onPointerDown={() => setAt(i)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              textAlign: "center",
              ...small,
              color: i === k ? c.text : c.dim,
              transition: "color .2s",
            }}
          >
            <div style={{ flex: 1, position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: (v / max) * 100 + "%",
                  background: i === k ? c.arc : c.control,
                  transformOrigin: "0 100%",
                  transform: on ? "none" : "scaleY(0)",
                  transition: "transform .9s " + curve + " " + i * 60 + "ms, background-color .25s",
                }}
              />
            </div>
            <span style={{ paddingTop: 8 }}>{lb[i]}</span>
          </div>
        ))}
        <div
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: "calc(28px + (100% - 28px) * " + avg / max + ")",
            borderTop: "1px dashed " + c.strong,
            clipPath: on ? "inset(-20px 0 0 0)" : "inset(-20px 100% 0 0)",
            transition: "clip-path 1s " + curve + " .6s",
            pointerEvents: "none",
          }}
        >
          <span style={{ ...small, position: "absolute", right: 0, bottom: 2, background: c.surface, padding: "0 4px" }}>
            Average {Math.round(avg)}
          </span>
        </div>
      </div>
    </div>
  )
}
