"use client"

import * as React from "react"

export interface TickMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What is being measured. */
  label?: string
  /** Current value. */
  value?: number
  /** Highest value. */
  max?: number
  /** Word after the numbers. */
  unit?: string
  /** Number of small bars. */
  ticks?: number
  /** Percent at which it turns to the warning color. */
  warnAt?: number
}

/** A meter drawn as a row of ticks that fill in when it scrolls into view. */
export function TickMeter({
  label = "Exports",
  value = 34,
  max = 50,
  unit = "",
  ticks = 40,
  warnAt = 90,
  className = "",
  ...props
}: TickMeterProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [now, setNow] = React.useState(value)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setNow(value)
      return
    }
    setNow(0)
    let raf = 0
    const io = new IntersectionObserver(
      (e) => {
        if (!e[0].isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1100)
          setNow(value * (1 - Math.pow(1 - p, 3)))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  const share = max > 0 ? Math.min(1, now / max) : 0
  const warn = (max > 0 ? value / max : 0) * 100 >= warnAt
  return (
    <div
      ref={ref}
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={"w-full text-sm leading-[1.4] text-[var(--kit-text,#F5F3EE)] " + className}
      {...props}
    >
      <div className="mb-2.5 flex justify-between gap-3">
        <span>{label}</span>
        <span className="tabular-nums text-[var(--kit-dim,#A19C90)]">
          <span className="text-[var(--kit-text,#F5F3EE)]">{Math.round(now)}</span> of {max}
          {unit ? " " + unit : ""}
        </span>
      </div>
      <div aria-hidden className="flex h-[18px] gap-[3px]">
        {Array.from({ length: ticks }, (_, i) => (
          <span
            key={i}
            className={
              "flex-1 " +
              ((i + 0.5) / ticks <= share
                ? warn
                  ? "bg-[var(--kit-bad,#FF6B57)]"
                  : "bg-[var(--kit-accent,#FFD400)]"
                : "bg-[var(--kit-track,rgba(255,255,255,0.1))]")
            }
          />
        ))}
      </div>
    </div>
  )
}
