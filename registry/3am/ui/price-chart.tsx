"use client"

import * as React from "react"
import { useReveal, series, bare, c, card, between, row, num, small, path } from "@/registry/3am/lib/kit"

export interface PriceChartProps {
  /** What the chart is about. */
  name?: string
  /** Sign in front of the price. */
  unit?: string
  /** Any number. Changes the sample shape. */
  seed?: number
  /** Price at the start. */
  start?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * Prices as bars or a line over three ranges.
 *
 * Keyboard and screen readers: Read out as one picture with a name. Range buttons say which one is on.
 *
 * When not to use it: Prices are made from the seed. Never show them as real.
 *
 * @example
 * <PriceChart
 *   name="Coffee, Arabica"
 *   unit="USD per kg"
 *   seed={12}
 *   start={6.4}
 * />
 */
export function PriceChart({ name = "Coffee, Arabica", unit = "USD per kg", seed = 12, start = 6.4, style }: PriceChartProps) {
  const [ref, shown] = useReveal()
  const [range, setRange] = React.useState(1)
  const [mode, setMode] = React.useState<"bars" | "line">("bars")
  const [hover, setHover] = React.useState<number | null>(null)
  const count = [16, 32, 48][range]
  const s = React.useMemo(() => series(seed, count + 1, start, start * 0.07), [seed, start, count])
  const W = 600,
    H = 220
  const data = Array.from({ length: count }, (_, i) => {
    const o = s[i],
      e = s[i + 1],
      w = Math.abs(o - e) * 0.6 + start * 0.008
    return { o, e, hi: Math.max(o, e) + w, lo: Math.min(o, e) - w }
  })
  const hi = Math.max(...data.map((d) => d.hi)),
    lo = Math.min(...data.map((d) => d.lo)),
    y = (v: number) => 8 + ((hi - v) / (hi - lo)) * (H - 16)
  const at = data[hover ?? count - 1],
    move = ((at.e - data[0].o) / data[0].o) * 100,
    step = W / count
  const tab = (on: boolean): React.CSSProperties => ({
    ...bare,
    height: 32,
    padding: "0 10px",
    borderRadius: 0,
    background: on ? c.control : "transparent",
    color: on ? c.text : c.dim,
  })
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
      <div style={{ ...between, flexWrap: "wrap", marginBottom: 16 }}>
        <div>
          <div style={{ color: c.soft }}>{name}</div>
          <div style={{ ...row, alignItems: "baseline" }}>
            <span style={{ ...num, fontSize: 28, lineHeight: "1.3em", fontWeight: 400, letterSpacing: "-0.03em" }}>
              {at.e.toFixed(2)}
            </span>
            <span style={small}>{unit}</span>
            <span style={{ ...num, color: move < 0 ? c.bad : c.good }}>
              {move < 0 ? "" : "+"}
              {move.toFixed(1)}%
            </span>
          </div>
        </div>
        <div style={{ ...row, gap: 2 }}>
          {["1W", "1M", "3M"].map((t, i) => (
            <button
              className="kit-btn"
              key={t}
              type="button"
              aria-pressed={i === range}
              onClick={() => {
                setRange(i)
                setHover(null)
              }}
              style={tab(i === range)}
            >
              {t}
            </button>
          ))}
          <button
            className="kit-btn"
            type="button"
            onClick={() => setMode(mode === "bars" ? "line" : "bars")}
            style={{ ...tab(false), marginLeft: 6 }}
          >
            {mode === "bars" ? "Line" : "Bars"}
          </button>
        </div>
      </div>
      <svg
        key={range + mode}
        role="img"
        aria-label={name + " price chart"}
        viewBox={"0 0 " + W + " " + H}
        preserveAspectRatio="none"
        style={{
          display: "block",
          width: "100%",
          height: 220,
          animation: shown ? "kit-wipe .7s cubic-bezier(.2,.8,.2,1) both" : undefined,
          visibility: shown ? "visible" : "hidden",
        }}
        onPointerLeave={() => setHover(null)}
        onPointerMove={(e) => {
          const b = e.currentTarget.getBoundingClientRect()
          setHover(Math.max(0, Math.min(count - 1, Math.floor(((e.clientX - b.left) / b.width) * count))))
        }}
      >
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1={0} x2={W} y1={H * g} y2={H * g} stroke={c.line} vectorEffect="non-scaling-stroke" />
        ))}
        {mode === "line" ? (
          <path
            d={path(
              data.map((d) => d.e),
              W,
              H,
              10
            )}
            fill="none"
            stroke={c.arc}
            strokeWidth={2}
            vectorEffect="non-scaling-stroke"
          />
        ) : (
          data.map((d, i) => {
            const up = d.e >= d.o,
              x = i * step + step / 2
            return (
              <g key={i} opacity={hover === null || hover === i ? 1 : 0.45} style={{ transition: "opacity .16s" }}>
                <line x1={x} x2={x} y1={y(d.hi)} y2={y(d.lo)} stroke={up ? c.arc : c.dim} vectorEffect="non-scaling-stroke" />
                <rect
                  x={x - step * 0.3}
                  width={step * 0.6}
                  y={y(Math.max(d.o, d.e))}
                  height={Math.max(2, Math.abs(y(d.o) - y(d.e)))}
                  fill={up ? c.arc : c.dim}
                />
              </g>
            )
          })
        )}
        {hover !== null && (
          <line
            x1={hover * step + step / 2}
            x2={hover * step + step / 2}
            y1={0}
            y2={H}
            stroke={c.strong}
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  )
}
