"use client"

import * as React from "react"
import { c, type, card, row, between, bare, button, useReveal, useTween } from "@/registry/3am/lib/kit"
import { line, mix, words, nums } from "@/registry/3am/lib/base"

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

export interface RadarChartProps {
  /** Title. */
  title?: string
  /** Axes. */
  axes?: string
  /** Items. */
  items?: Array<{ name: string; data: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Two shapes on one web, to see where they differ.
 *
 * @example
 * <RadarChart />
 */
export function RadarChart({
  title = "Strengths by team",
  axes = "Speed, Care, Notes, Rest, Swaps, Training",
  items = [
    { name: "Harbor", data: "82, 64, 90, 48, 71, 60" },
    { name: "Mill Road", data: "58, 88, 62, 79, 50, 84" },
  ],
  style,
}: RadarChartProps) {
  const [ref, on] = useReveal(),
    ax = words(axes),
    n = ax.length,
    g = useTween(on ? 1 : 0, 1000),
    [at, setAt] = React.useState(-1),
    P = (i: number, v: number) => {
      const a = (i / n) * Math.PI * 2
      return [150 + Math.sin(a) * v * 1.05, 130 - Math.cos(a) * v * 1.05]
    },
    col = [c.arc, c.text]
  return (
    <div ref={ref} style={{ ...style, ...frame }}>
      <Head title={title}>
        <div style={{ display: "flex", gap: 14 }}>
          {items.map((i: any, k: number) => (
            <button
              key={k}
              type="button"
              data-kp=""
              onPointerEnter={() => setAt(k)}
              onPointerLeave={() => setAt(-1)}
              onFocus={() => setAt(k)}
              onBlur={() => setAt(-1)}
              style={{ ...bare, ...row, gap: 8, color: c.soft }}
            >
              <span style={{ width: 10, height: 10, background: col[k] }} />
              {i.name}
            </button>
          ))}
        </div>
      </Head>
      <svg
        role="img"
        aria-label={items.map((i: any) => i.name + ": " + ax.map((a, k) => a + " " + nums(i.data)[k]).join(", ")).join(". ")}
        viewBox="0 0 300 262"
        style={{ display: "block", width: "100%", maxWidth: 400, margin: "0 auto" }}
      >
        {[25, 50, 75, 100].map((r) => (
          <path key={r} d={"M" + ax.map((_, i) => P(i, r).join(" ")).join("L") + "Z"} fill="none" stroke={c.line} />
        ))}
        {ax.map((a, i) => {
          const [x, y] = P(i, 100),
            [tx, ty] = P(i, 113)
          return (
            <g key={a}>
              <path d={"M150 130L" + x + " " + y} stroke={c.line} />
              <text
                x={tx}
                y={ty + 4}
                textAnchor={Math.abs(tx - 150) < 8 ? "middle" : tx > 150 ? "start" : "end"}
                fill={c.dim}
                style={{ ...type, fontSize: 11 }}
              >
                {a}
              </text>
            </g>
          )
        })}
        {items.map((i: any, k: number) => {
          const d = nums(i.data),
            y = at < 0 || at === k
          return (
            <g key={k} style={{ opacity: y ? 1 : 0.2, transition: "opacity .25s" }}>
              <path
                d={"M" + ax.map((_, j) => P(j, (d[j] || 0) * g).join(" ")).join("L") + "Z"}
                fill={mix(col[k % 2], 14)}
                stroke={col[k % 2]}
                strokeWidth="1.500"
                strokeDasharray={k ? "4 3" : undefined}
              />
              {ax.map((_, j) => {
                const [x, z] = P(j, (d[j] || 0) * g)
                return <rect key={j} x={x - 2.5} y={z - 2.5} width="5" height="5" fill={col[k % 2]} />
              })}
            </g>
          )
        })}
      </svg>
    </div>
  )
}
