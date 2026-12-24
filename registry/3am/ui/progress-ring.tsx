"use client"

import * as React from "react"
import { useInView, animate } from "framer-motion"
import { useStill, type, c, num, small } from "@/registry/3am/lib/kit"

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

export interface ProgressRingProps {
  /** How much is done, in percent. */
  value?: number
  /** Width in pixels. */
  size?: number
  /** What is being measured. */
  label?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A ring of 48 small marks.
 *
 * Keyboard and screen readers: Announced as progress with your label and the percent.
 *
 * When not to use it: Skip it under 48 pixels. The number no longer fits.
 *
 * @example
 * <ProgressRing
 *   value={72}
 *   size={148}
 *   label="Complete"
 * />
 */
export function ProgressRing({ value = 72, size = 148, label = "Complete", style }: ProgressRingProps) {
  const [ref, v] = useGrow(value)
  const n = 48
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{ ...style, ...type, width: size, height: size, position: "relative", color: c.text }}
    >
      <svg aria-hidden viewBox="0 0 100 100" style={{ display: "block", width: "100%", height: "100%" }}>
        {Array.from({ length: n }, (_, i) => (
          <line
            key={i}
            x1={50}
            x2={50}
            y1={3}
            y2={13}
            transform={"rotate(" + (i * 360) / n + " 50 50)"}
            stroke={(i + 0.5) / n <= v / 100 ? (value >= 100 ? c.good : c.arc) : c.control}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
        ))}
      </svg>
      <span
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ ...num, fontSize: size * 0.22, lineHeight: 1.1, fontWeight: 400, letterSpacing: "-0.04em" }}>
          {Math.round(v)}%
        </span>
        {size >= 110 && <span style={small}>{label}</span>}
      </span>
    </div>
  )
}
