"use client"

import * as React from "react"
import { useInView, animate } from "framer-motion"
import { useStill, type, c, between, strong, num, small } from "@/registry/3am/lib/kit"

function useGrow(value: number) {
  const still = useStill()
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const [v, setV] = React.useState(value)
  React.useEffect(() => {
    if (still) {
      setV(value)
      return
    }
    if (!inView) {
      setV(0)
      return
    }
    const a = animate(0, value, { duration: 1.2, ease: [0.2, 0.8, 0.2, 1], onUpdate: setV })
    return () => a.stop()
  }, [still, inView, value])
  return [ref, v] as const
}

export interface ProgressLineProps {
  /** How much is done, in percent. */
  value?: number
  /** What is being measured. */
  label?: string
  /** Small line under the bar. */
  note?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A bar with a clear edge and a time note.
 *
 * Keyboard and screen readers: Announced as progress with your label and the percent.
 *
 * When not to use it: Skip it when you cannot tell how much is left. Use Loader.
 *
 * @example
 * <ProgressLine
 *   value={46}
 *   label="Importing contacts"
 *   note="About two minutes left"
 * />
 */
export function ProgressLine({
  value = 46,
  label = "Importing contacts",
  note = "About two minutes left",
  style,
}: ProgressLineProps) {
  const [ref, v] = useGrow(value)
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ ...style, ...type, width: "100%", color: c.text }}
    >
      <div style={{ ...between, marginBottom: 10 }}>
        <span style={strong}>{label}</span>
        <span style={num}>{Math.round(v)}%</span>
      </div>
      <div style={{ height: 8, borderRadius: 0, background: c.control, position: "relative" }}>
        <span
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: v + "%",
            borderRadius: 0,
            background: value >= 100 ? c.good : c.arc,
          }}
        />
        <span
          style={{
            position: "absolute",
            left: "calc(" + v + "% - 2px)",
            top: -4,
            width: 4,
            height: 16,
            borderRadius: 0,
            background: c.text,
          }}
        />
      </div>
      <div style={{ ...small, marginTop: 10 }}>{note}</div>
    </div>
  )
}
