import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"
import { motion, useReducedMotion } from "framer-motion"
import "./Kit.tsx" // loads the shared interaction styles and the kit-lit keyframes

interface Props { kind: "relay" | "latch" | "tumble" | "squares"; size: number; duration: number; color: string; track: string; label: string; style?: React.CSSProperties }

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function Loader(props: Props) {
    const { kind, size, duration, color, track, label, style } = props
    const isStatic = useIsStaticRenderer()
    const reduced = useReducedMotion()
    const run = !isStatic && !reduced
    const t = { duration, repeat: Infinity, ease: "easeInOut" as const }
    const dot = size / 6
    return (
        <div role="status" aria-label={label} style={{ ...style, width: size, height: size, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {kind === "squares" && <div style={{ display: "flex", gap: dot * 0.6, ["--kit-lit" as any]: color, ["--kit-off" as any]: track }}>{[0, 1, 2, 3].map((i) => <span key={i} style={{ width: dot * 1.1, height: dot * 1.1, background: i === 0 ? color : track, animation: run ? `kit-lit ${duration}s steps(1) infinite` : undefined, animationDelay: run ? `${(i * duration) / 4}s` : undefined }} />)}</div>}
            {kind === "relay" && <div style={{ display: "flex", gap: dot * 0.8 }}>{[0, 1, 2].map((i) => <motion.span key={i} animate={run ? { y: [0, -dot * 1.4, 0], backgroundColor: [track, color, track] } : undefined} transition={{ ...t, delay: (i * duration) / 5 }} style={{ width: dot, height: dot, borderRadius: 0, backgroundColor: i === 1 ? color : track }} />)}</div>}
            {kind === "latch" && [0, 1].map((i) => <motion.span key={i} animate={run ? { x: i ? [size * 0.22, 0, size * 0.22] : [-size * 0.22, 0, -size * 0.22] } : undefined} transition={t} style={{ position: "absolute", width: size * 0.26, height: size * 0.6, boxSizing: "border-box", border: "2px solid " + color, borderRight: i ? "2px solid " + color : 0, borderLeft: i ? 0 : "2px solid " + color, borderRadius: 0, left: i ? "50%" : undefined, right: i ? undefined : "50%", x: i ? size * 0.1 : -size * 0.1 }} />)}
            {kind === "tumble" && <motion.span animate={run ? { rotate: [0, 90, 180], borderRadius: [0, 0, 0] } : undefined} transition={t} style={{ width: size * 0.5, height: size * 0.5, boxSizing: "border-box", border: "2px solid " + color, borderRadius: 0 }} />}
        </div>
    )
}

addPropertyControls(Loader, {
    kind: { type: ControlType.Enum, title: "Kind", options: ["relay", "latch", "tumble", "squares"], optionTitles: ["Relay", "Latch", "Tumble", "Squares"], defaultValue: "relay" , description: "Which of the four movements to show." },
    size: { type: ControlType.Number, title: "Size", defaultValue: 48, min: 16, max: 160, step: 1 , description: "Size in pixels." },
    duration: { type: ControlType.Number, title: "Duration", defaultValue: 1.2, min: 0.4, max: 5, step: 0.1, unit: "s" , description: "Seconds for one full loop." },
    color: { type: ControlType.Color, title: "Color", defaultValue: "var(--token-iX7vfXGBH, #FFD400)" , description: "Color of the moving parts." },
    track: { type: ControlType.Color, title: "Track", defaultValue: "var(--token-cjVv6gJXV, rgba(255,255,255,0.22))" , description: "Color of the resting parts." },
    label: { type: ControlType.String, title: "Label", defaultValue: "Loading" , description: "What screen readers hear." },
})
