"use client"

import * as React from "react"
import { useMotionValue, useTransform, animate, motion } from "framer-motion"
import { ease, card, c, num, small, bare, Icon } from "@/registry/3am/lib/kit"

export interface SlideToConfirmProps {
  /** Amount to send. */
  amount?: string
  /** Who gets it. */
  person?: string
  /** What it is for. */
  reason?: string
  /** Text on the track. */
  label?: string
  /** Runs when the handle reaches the end. */
  onConfirm?: () => void
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A slide that guards an important action.
 *
 * Keyboard and screen readers: Dragging is not required. Focus the handle and press Enter to confirm.
 *
 * When not to use it: Skip it for small, safe actions. The effort should match the risk.
 *
 * @example
 * <SlideToConfirm
 *   amount="$84.00"
 *   person="Marta Lind"
 *   reason="Train tickets"
 *   label="Slide to send"
 * />
 */
export function SlideToConfirm({
  amount = "$84.00",
  person = "Marta Lind",
  reason = "Train tickets",
  label = "Slide to send",
  onConfirm,
  style,
}: SlideToConfirmProps) {
  const track = React.useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const fade = useTransform(x, [0, 120], [1, 0])
  const [sent, setSent] = React.useState(false)
  const room = () => Math.max(1, (track.current?.offsetWidth || 300) - 52)
  const finish = () => {
    animate(x, room(), { duration: 0.2 })
    setSent(true)
    onConfirm?.()
  }
  const reset = () => {
    setSent(false)
    animate(x, 0, { duration: 0.35, ease })
  }
  return (
    <div style={{ ...style, ...card, padding: 20 }}>
      <div style={{ color: c.soft }}>
        {sent ? "Sent to " : "Send to "}
        {person}
      </div>
      <div style={{ fontSize: 40, lineHeight: "1.2em", fontWeight: 400, letterSpacing: "-0.04em", ...num }}>{amount}</div>
      <div style={{ ...small, marginBottom: 20 }}>{reason}</div>
      <div
        ref={track}
        style={{
          position: "relative",
          height: 52,
          borderRadius: 0,
          background: sent ? c.good : c.control,
          transition: "background .3s",
          overflow: "hidden",
        }}
      >
        <motion.span
          aria-hidden={sent}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: c.soft,
            opacity: sent ? 0 : fade,
          }}
        >
          {label}
        </motion.span>
        {sent && (
          <span
            role="status"
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: c.ink,
              fontWeight: 400,
            }}
          >
            Done
          </span>
        )}
        <motion.button
          className="kit-btn"
          type="button"
          aria-label={sent ? "Undo" : label}
          drag={sent ? false : "x"}
          dragConstraints={track}
          dragElastic={0}
          dragMomentum={false}
          onDragEnd={() => (x.get() > room() * 0.8 ? finish() : animate(x, 0, { duration: 0.3, ease }))}
          onKeyDown={(e: any) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              sent ? reset() : finish()
            }
          }}
          style={{
            ...bare,
            position: "absolute",
            left: 4,
            top: 4,
            width: 44,
            height: 44,
            borderRadius: 0,
            background: c.text,
            color: c.ink,
            display: "grid",
            placeItems: "center",
            cursor: sent ? "default" : "grab",
            touchAction: "pan-y",
            x,
          }}
        >
          <Icon name={sent ? "check" : "right"} size={18} />
        </motion.button>
      </div>
      <div style={{ minHeight: 24, marginTop: 10 }}>
        {sent ? (
          <button className="kit-btn" type="button" onClick={reset} style={{ ...bare, color: c.soft }}>
            Undo
          </button>
        ) : (
          <span style={small}>Slide, or press Enter</span>
        )}
      </div>
    </div>
  )
}
