"use client"

import * as React from "react"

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

export interface TypedLineProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** The line that types itself. */
  text?: string
  /** Milliseconds per character. */
  speed?: number
  /** Shows the blinking caret. */
  caret?: boolean
}

/** A line that types in one character at a time behind a square caret, then the caret goes. */
export function TypedLine({
  text = "Ship the backfill before Friday.",
  speed = 18,
  caret = true,
  className = "",
  ...props
}: TypedLineProps) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const seen = useInViewOnce(ref, reduced)
  const [n, setN] = React.useState(0)

  React.useEffect(() => {
    if (reduced) {
      setN(text.length)
      return
    }
    setN(0)
    if (!seen) return
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setN(i)
      if (i >= text.length) window.clearInterval(id)
    }, speed)
    return () => window.clearInterval(id)
  }, [text, speed, seen, reduced])

  const typing = seen && n < text.length
  return (
    <span
      ref={ref}
      aria-label={text}
      className={
        "inline-block whitespace-pre-wrap text-[32px] leading-[1.1] tracking-[-0.035em] text-[var(--kit-text,#F5F3EE)] " +
        className
      }
      {...props}
    >
      <span aria-hidden>
        {text.slice(0, n)}
        {caret && (
          <span
            className="mr-[-0.5em] inline-block h-[0.9em] w-[0.5em] align-[-0.1em] bg-[var(--kit-accent,#FFD400)]"
            style={{ opacity: typing ? 1 : 0 }}
          />
        )}
        <span className="invisible">{text.slice(n)}</span>
      </span>
    </span>
  )
}
