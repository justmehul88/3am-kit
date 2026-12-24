"use client"

import * as React from "react"
import { useInView, animate } from "framer-motion"
import { useStill, type, c, between, small, num } from "@/registry/3am/lib/kit"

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

export interface ProgressDialProps {
  /** Where the needle points, in percent. */
  value?: number
  /** Width in pixels. */
  size?: number
  /** What is being measured. */
  label?: string
  /** Word at the left end. */
  low?: string
  /** Word at the right end. */
  high?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A half circle from low to high.
 *
 * Keyboard and screen readers: Announced as a meter with your label and the value.
 *
 * When not to use it: Skip it for progress over time. A dial shows a level, not a finish line.
 *
 * @example
 * <ProgressDial
 *   value={64}
 *   size={200}
 *   label="Confidence"
 *   low="Low"
 * />
 */
export function ProgressDial({
  value = 64,
  size = 200,
  label = "Confidence",
  low = "Low",
  high = "High",
  style,
}: ProgressDialProps) {
  const [ref, v] = useGrow(value)
  const len = Math.PI * 42,
    a = Math.PI - (v / 100) * Math.PI
  return (
    <div
      ref={ref}
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ ...style, ...type, width: size, color: c.text }}
    >
      <svg aria-hidden viewBox="0 0 100 54" style={{ display: "block", width: "100%" }}>
        <path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke={c.control} strokeWidth={8} />
        <path
          d="M8 50 A42 42 0 0 1 92 50"
          fill="none"
          stroke={c.arc}
          strokeWidth={8}
          strokeDasharray={(v / 100) * len + " " + len}
        />
        <line
          x1={50 + Math.cos(a) * 22}
          y1={50 - Math.sin(a) * 22}
          x2={50 + Math.cos(a) * 35}
          y2={50 - Math.sin(a) * 35}
          stroke={c.text}
          strokeWidth={2}
          strokeLinecap="round"
        />
      </svg>
      <div style={{ ...between, ...small, marginTop: 6 }}>
        <span>{low}</span>
        <span style={{ ...num, color: c.text, fontWeight: 400 }}>{Math.round(v)}</span>
        <span>{high}</span>
      </div>
    </div>
  )
}
