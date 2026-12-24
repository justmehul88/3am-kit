"use client"

import * as React from "react"
import { useInView, motion } from "framer-motion"
import { useStill, card, between, strong, bare, row, c, Icon, small, ease } from "@/registry/3am/lib/kit"

export interface BranchStoryProps {
  /** Heading above the story. */
  title?: string
  /** Seconds for each step. */
  pace?: number
  /** What happened, in order. */
  steps?: Array<{ label: string; note: string }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_BRANCH_STORY_STEPS: NonNullable<BranchStoryProps["steps"]> = [
  { label: "Report opened", note: "Search takes four seconds" },
  { label: "Branch started", note: "search-index" },
  { label: "Tests passed", note: "212 of 212" },
  { label: "Review approved", note: "By Tomas" },
  { label: "Released", note: "Search takes 90 ms" },
]

/**
 * A piece of work moving from report to release.
 *
 * Keyboard and screen readers: Steps are plain text in order, and the button starts it again.
 *
 * When not to use it: Skip it for more than about six steps. Pinned Story gives each one room.
 *
 * @example
 * <BranchStory
 *   title="Fix slow search"
 *   pace={1.1}
 *   steps={[
 *     { label: "Report opened", note: "Search takes four seconds" },
 *     { label: "Branch started", note: "search-index" },
 *   ]}
 * />
 */
export function BranchStory({
  title = "Fix slow search",
  steps = DEFAULT_BRANCH_STORY_STEPS,
  pace = 1.1,
  style,
}: BranchStoryProps) {
  const still = useStill()
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const [at, setAt] = React.useState(steps.length)
  React.useEffect(() => {
    if (still) setAt(steps.length)
    else setAt(0)
  }, [still, steps.length])
  React.useEffect(() => {
    if (still || !inView || at >= steps.length) return
    const t = window.setTimeout(() => setAt(at + 1), pace * 1000)
    return () => window.clearTimeout(t)
  }, [still, inView, at, pace, steps.length])
  const done = at >= steps.length
  return (
    <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
      <div style={{ ...between, minHeight: 28, marginBottom: 14 }}>
        <span style={strong}>{title}</span>
        {done ? (
          <button className="kit-btn" type="button" onClick={() => setAt(0)} style={{ ...bare, ...row, gap: 6, color: c.soft }}>
            <Icon name="again" size={14} />
            Replay
          </button>
        ) : (
          <span style={{ ...small, color: c.arc }}>Running</span>
        )}
      </div>
      {steps.map((s: any, i: number) => {
        const past = i < at,
          now = i === at
        return (
          <div key={i} style={{ display: "flex", gap: 14, minHeight: 50 }}>
            <div style={{ width: 12, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <motion.span
                animate={{ rotate: now ? 45 : 0 }}
                style={{
                  width: 10,
                  height: 10,
                  marginTop: 5,
                  borderRadius: 0,
                  flex: "none",
                  background: past ? c.good : now ? c.arc : c.control,
                }}
              />
              {i < steps.length - 1 && (
                <span style={{ position: "relative", flex: 1, width: 2, marginTop: 5, background: c.control }}>
                  <motion.span
                    initial={false}
                    animate={{ scaleY: past ? 1 : 0 }}
                    transition={{ duration: 0.4, ease }}
                    style={{ position: "absolute", inset: 0, background: c.good, transformOrigin: "top" }}
                  />
                </span>
              )}
            </div>
            <div style={{ opacity: past || now ? 1 : 0.55, transition: "opacity .3s" }}>
              <div style={strong}>{s.label}</div>
              <div style={small}>{s.note}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
