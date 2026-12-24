"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { button, c, Icon } from "@/registry/3am/lib/kit"

export interface StatusButtonProps {
  /** Text before the click. */
  idle?: string
  /** Text while it works. */
  busy?: string
  /** Text when it is finished. */
  done?: string
  /** How long the working state lasts in the demo. */
  seconds?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A button that says what it is doing.
 *
 * Keyboard and screen readers: Marked as busy while it works, and each new state is announced.
 *
 * When not to use it: Skip it when the result can fail in many ways. Pair it with Toast Stack to explain.
 *
 * @example
 * <StatusButton
 *   idle="Request access"
 *   busy="Asking"
 *   done="Asked"
 *   seconds={1.6}
 * />
 */
export function StatusButton({
  idle = "Request access",
  busy = "Asking",
  done = "Asked",
  seconds = 1.6,
  style,
}: StatusButtonProps) {
  const [s, setS] = React.useState(0)
  React.useEffect(() => {
    if (s === 0) return
    const t = window.setTimeout(() => setS(s === 1 ? 2 : 0), s === 1 ? seconds * 1000 : 1800)
    return () => window.clearTimeout(t)
  }, [s, seconds])
  return (
    <button
      className="kit-btn"
      type="button"
      aria-live="polite"
      aria-busy={s === 1}
      onClick={() => s === 0 && setS(1)}
      style={{
        ...button(s === 2 ? "accent" : s === 1 ? "quiet" : "main"),
        ...style,
        position: "relative",
        overflow: "hidden",
        height: 44,
        minWidth: 156,
        borderRadius: 0,
        transition: "background .25s",
      }}
    >
      {s === 1 && (
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: seconds, ease: "linear" }}
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 3, background: c.arc, transformOrigin: "left" }}
        />
      )}
      {s === 2 && <Icon name="check" />}
      {s === 0 ? idle : s === 1 ? busy : done}
    </button>
  )
}
