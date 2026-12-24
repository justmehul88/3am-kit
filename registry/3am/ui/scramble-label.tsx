"use client"

import * as React from "react"

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/"

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(q.matches)
    const on = () => setReduced(q.matches)
    q.addEventListener("change", on)
    return () => q.removeEventListener("change", on)
  }, [])
  return reduced
}

function useInViewOnce(ref: React.RefObject<Element | null>, off: boolean) {
  const [seen, setSeen] = React.useState(off)
  React.useEffect(() => {
    if (off || seen || !ref.current) return
    const io = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [off, seen, ref])
  return seen
}

export interface ScrambleLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The label. It settles letter by letter. */
  text?: string
  /** Seconds until every letter is settled. */
  duration?: number
  /** Shows the label in capitals. */
  uppercase?: boolean
  /** Plays again when the pointer is over it. */
  hoverReplay?: boolean
}

/** A mono label that resolves from random glyphs, start to end, once when it appears or its text changes. */
export function ScrambleLabel({
  text = "Writing partitions",
  duration = 0.4,
  uppercase = true,
  hoverReplay = true,
  className = "",
  ...props
}: ScrambleLabelProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const seen = useInViewOnce(ref, reduced)
  const label = uppercase ? text.toUpperCase() : text
  const [shown, setShown] = React.useState(label)
  const [run, setRun] = React.useState(0)

  React.useEffect(() => {
    if (reduced || !seen) {
      setShown(label)
      return
    }
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / (duration * 1000))
      const done = Math.floor(p * label.length)
      let out = ""
      for (let i = 0; i < label.length; i++) {
        out += i < done || label[i] === " " ? label[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      }
      setShown(p >= 1 ? label : out)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [label, duration, seen, reduced, run])

  return (
    <span
      ref={ref}
      aria-label={label}
      onPointerEnter={hoverReplay && !reduced ? () => setRun((n) => n + 1) : undefined}
      className={
        "inline-block whitespace-pre font-mono text-[13px] leading-[1.4] tracking-[0.06em] tabular-nums text-[var(--kit-text,#F5F3EE)] " +
        className
      }
      {...props}
    >
      <span aria-hidden>{shown}</span>
    </span>
  )
}
