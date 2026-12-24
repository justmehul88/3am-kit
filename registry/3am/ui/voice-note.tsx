"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { useStill, card, row, c, button, Icon, small, num } from "@/registry/3am/lib/kit"

export interface VoiceNoteProps {
  /** Text before recording starts. */
  hint?: string
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A small recorder with a moving sound line.
 *
 * Keyboard and screen readers: Both buttons have names that change with the state.
 *
 * When not to use it: It is a demo of the screens. It does not record or send sound.
 *
 * @example
 * <VoiceNote
 *   hint="Say what you need"
 * />
 */
export function VoiceNote({ hint = "Say what you need", style }: VoiceNoteProps) {
  const still = useStill()
  const [mode, setMode] = React.useState<"idle" | "on" | "done">("idle")
  const [sec, setSec] = React.useState(0)
  React.useEffect(() => {
    if (mode !== "on") return
    const t = window.setInterval(() => setSec((s) => s + 1), 1000)
    return () => window.clearInterval(t)
  }, [mode])
  const time = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0")
  return (
    <div style={{ ...style, ...card, ...row, background: c.raised, padding: 8 }}>
      <button
        className="kit-btn"
        type="button"
        aria-label={mode === "on" ? "Stop" : "Record"}
        onClick={() => {
          if (mode === "on") setMode("done")
          else {
            setSec(0)
            setMode("on")
          }
        }}
        style={{ ...button(mode === "on" ? "main" : "accent"), width: 40, padding: 0 }}
      >
        <Icon name={mode === "on" ? "stop" : "mic"} />
      </button>
      <div
        aria-hidden
        style={{ flex: 1, minWidth: 0, height: 28, display: "flex", alignItems: "center", gap: 3, overflow: "hidden" }}
      >
        {mode === "idle" ? (
          <span style={{ color: c.dim, whiteSpace: "nowrap" }}>{hint}</span>
        ) : (
          Array.from({ length: 34 }, (_, i) => {
            const h = 5 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 21
            return (
              <motion.span
                key={i}
                animate={mode === "on" && !still ? { height: [h, 5 + ((i * 11) % 20), h] } : { height: h }}
                transition={mode === "on" && !still ? { duration: 0.7 + (i % 5) * 0.12, repeat: Infinity } : { duration: 0.2 }}
                style={{ flex: 1, maxWidth: 4, borderRadius: 0, background: mode === "on" ? c.arc : c.soft }}
              />
            )
          })
        )}
      </div>
      <span style={{ ...small, ...num, paddingRight: 6 }}>{mode === "idle" ? "" : time}</span>
      {mode === "done" && (
        <button
          className="kit-btn"
          type="button"
          onClick={() => {
            setMode("idle")
            setSec(0)
          }}
          style={button("quiet")}
        >
          Clear
        </button>
      )}
    </div>
  )
}
