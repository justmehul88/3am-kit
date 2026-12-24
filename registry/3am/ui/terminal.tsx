"use client"

import * as React from "react"

export interface TerminalLine {
  kind: "command" | "output" | "success"
  text: string
}

const DEFAULT_LINES: TerminalLine[] = [
  { kind: "command", text: "relay check --all" },
  { kind: "output", text: "Reading 48 screens" },
  { kind: "output", text: "Contrast    48 passed" },
  { kind: "output", text: "Focus order 47 passed, 1 fixed" },
  { kind: "command", text: "relay ship preview" },
  { kind: "success", text: "Preview is live in 6.2s" },
]

export interface TerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Text in the title bar. */
  title?: string
  /** Sign in front of each command. */
  prompt?: string
  /** Commands and their output, in order. */
  lines?: TerminalLine[]
  /** Characters per second. */
  speed?: number
}

/** A terminal window that types its commands in when it scrolls into view. */
export function Terminal({
  title = "relay — build",
  prompt = "›",
  lines = DEFAULT_LINES,
  speed = 28,
  className = "",
  ...props
}: TerminalProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const total = lines.reduce((n, l) => n + (l.kind === "command" ? l.text.length : 6), 0)
  const [count, setCount] = React.useState(total)
  const [still, setStill] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStill(true)
      setCount(total)
      return
    }
    setCount(0)
    let id = 0
    const io = new IntersectionObserver(
      (e) => {
        if (!e[0].isIntersecting) return
        io.disconnect()
        let n = 0
        id = window.setInterval(
          () => {
            n += 1
            setCount(n)
            if (n >= total) window.clearInterval(id)
          },
          1000 / Math.max(5, speed)
        )
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(id)
    }
  }, [total, speed])

  let used = 0
  return (
    <div
      ref={ref}
      className={
        "w-full overflow-hidden border border-[var(--kit-line,#2C2A25)] bg-[var(--kit-surface,#1C1B19)] font-mono text-[13px] leading-[1.85] text-[var(--kit-text,#F5F3EE)] " +
        className
      }
      {...props}
    >
      <div className="border-b border-[var(--kit-line,#2C2A25)] px-4 py-[11px] text-xs leading-[18px] text-[var(--kit-dim,#A19C90)]">
        {title}
      </div>
      <div className="p-4">
        {lines.map((l, i) => {
          const size = l.kind === "command" ? l.text.length : 6
          const start = used
          used += size
          const shown = still ? size : Math.max(0, Math.min(size, count - start))
          const typing = !still && shown > 0 && shown < size
          const color =
            l.kind === "command"
              ? "text-[var(--kit-text,#F5F3EE)]"
              : l.kind === "success"
                ? "text-[var(--kit-good,#8CC79A)]"
                : "text-[var(--kit-dim,#A19C90)]"
          return (
            <div key={i} className={"whitespace-pre-wrap break-words " + color} style={{ opacity: shown > 0 ? 1 : 0 }}>
              {l.kind === "command" && <span className="text-[var(--kit-accent,#FFD400)]">{prompt} </span>}
              {l.kind === "command" ? (
                <>
                  <span>{l.text.slice(0, shown)}</span>
                  {typing && <span className="bg-[var(--kit-accent,#FFD400)] text-[var(--kit-surface,#1C1B19)]">&nbsp;</span>}
                  <span className="opacity-0">{l.text.slice(shown + (typing ? 1 : 0))}</span>
                </>
              ) : (
                l.text
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
