import * as React from "react"
import { addPropertyControls } from "framer"
import { animate, useInView } from "framer-motion"
import { c, type, between, small, num, strong, useStill, Icon, S, N, E, D } from "./Kit.tsx"

function useGrow(value: number) {
    const still = useStill()
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.5 })
    const [v, setV] = React.useState(value)
    React.useEffect(() => { if (still) { setV(value); return } if (!inView) { setV(0); return } const a = animate(0, value, { duration: 1.2, ease: [0.2, 0.8, 0.2, 1], onUpdate: setV }); return () => a.stop() }, [still, inView, value])
    return [ref, v] as const
}

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function ProgressRing(props: any) {
    const { value, size, label, style } = props
    const [ref, v] = useGrow(value)
    const n = 48
    return <div ref={ref} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} style={{ ...style, ...type, width: size, height: size, position: "relative", color: c.text }}><svg aria-hidden viewBox="0 0 100 100" style={{ display: "block", width: "100%", height: "100%" }}>{Array.from({ length: n }, (_, i) => <line key={i} x1={50} x2={50} y1={3} y2={13} transform={"rotate(" + (i * 360) / n + " 50 50)"} stroke={(i + 0.5) / n <= v / 100 ? (value >= 100 ? c.good : c.arc) : c.control} strokeWidth={2.6} strokeLinecap="round" />)}</svg><span style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}><span style={{ ...num, fontSize: size * 0.22, lineHeight: 1.1, fontWeight: 400, letterSpacing: "-0.04em" }}>{Math.round(v)}%</span>{size >= 110 && <span style={small}>{label}</span>}</span></div>
}
addPropertyControls(ProgressRing, D({ value: N("Value", 72, 0, 100), size: N("Size", 148, 48, 400), label: S("Label", "Complete") }, { value: "How much is done, in percent.", size: "Width in pixels.", label: "What is being measured." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function ProgressLine(props: any) {
    const { value, label, note, style } = props
    const [ref, v] = useGrow(value)
    return <div ref={ref} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} style={{ ...style, ...type, width: "100%", color: c.text }}><div style={{ ...between, marginBottom: 10 }}><span style={strong}>{label}</span><span style={num}>{Math.round(v)}%</span></div><div style={{ height: 8, borderRadius: 0, background: c.control, position: "relative" }}><span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: v + "%", borderRadius: 0, background: value >= 100 ? c.good : c.arc }} /><span style={{ position: "absolute", left: "calc(" + v + "% - 2px)", top: -4, width: 4, height: 16, borderRadius: 0, background: c.text }} /></div><div style={{ ...small, marginTop: 10 }}>{note}</div></div>
}
addPropertyControls(ProgressLine, D({ value: N("Value", 46, 0, 100), label: S("Label", "Importing contacts"), note: S("Note", "About two minutes left") }, { value: "How much is done, in percent.", label: "What is being measured.", note: "Small line under the bar." }))

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function ProgressDial(props: any) {
    const { value, size, label, low, high, style } = props
    const [ref, v] = useGrow(value)
    const len = Math.PI * 42, a = Math.PI - (v / 100) * Math.PI
    return <div ref={ref} role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} style={{ ...style, ...type, width: size, color: c.text }}><svg aria-hidden viewBox="0 0 100 54" style={{ display: "block", width: "100%" }}><path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke={c.control} strokeWidth={8} /><path d="M8 50 A42 42 0 0 1 92 50" fill="none" stroke={c.arc} strokeWidth={8} strokeDasharray={(v / 100) * len + " " + len} /><line x1={50 + Math.cos(a) * 22} y1={50 - Math.sin(a) * 22} x2={50 + Math.cos(a) * 35} y2={50 - Math.sin(a) * 35} stroke={c.text} strokeWidth={2} strokeLinecap="round" /></svg><div style={{ ...between, ...small, marginTop: 6 }}><span>{low}</span><span style={{ ...num, color: c.text, fontWeight: 400 }}>{Math.round(v)}</span><span>{high}</span></div></div>
}
addPropertyControls(ProgressDial, D({ value: N("Value", 64, 0, 100), size: N("Size", 200, 80, 500), label: S("Label", "Confidence"), low: S("Low", "Low"), high: S("High", "High") }, { value: "Where the needle points, in percent.", size: "Width in pixels.", label: "What is being measured.", low: "Word at the left end.", high: "Word at the right end." }))

// Each pattern returns how bright one dot is at time t (0 to 1). x and y run from 0 to 4.
const tau = Math.PI * 2, wave = (v: number) => (Math.sin(v * tau) + 1) / 2, fall = (v: number, w: number) => Math.max(0, 1 - (((v % 1) + 1) % 1) / w)
const patterns: Record<string, (x: number, y: number, t: number) => number> = {
    tide: (x, y, t) => wave(t - x * 0.14 + Math.sin(y) * 0.06), rain: (x, y, t) => fall(t - y / 6 + ((x * 3) % 5) / 5, 0.45), beacon: (x, y, t) => fall(t - (Math.atan2(y - 2, x - 2) / tau + 0.5), 0.5), bloom: (x, y, t) => fall(t - Math.hypot(x - 2, y - 2) / 4.2, 0.45),
    stairs: (x, y, t) => (4 - y <= Math.floor(((t * 6 + 5 - x) % 6 + 6) % 6) ? 0.95 : 0), weave: (x, y, t) => wave(t + ((x + y) % 2) * 0.5), snake: (x, y, t) => fall(t - (y * 5 + (y % 2 ? 4 - x : x)) / 25, 0.32), cross: (x, y, t) => (x === 2 || y === 2 ? wave(t - (Math.abs(x - 2) + Math.abs(y - 2)) * 0.18) : 0),
    border: (x, y, t) => { if (x > 0 && x < 4 && y > 0 && y < 4) return 0; const p = y === 0 ? x : x === 4 ? 4 + y : y === 4 ? 12 - x : 16 - y; return fall(t - p / 16, 0.5) }, bars: (x, y, t) => (4 - y < 1 + wave(t + x * 0.27) * 4 ? 0.95 : 0), blink: (x, y, t) => wave(t + ((x * 7 + y * 11) % 13) / 13), gate: (x, y, t) => (Math.abs(x - 2) <= wave(t) * 2.4 ? 0.9 : 0),
    heart: (x, y, t) => { const on = [[0, 1, 0, 1, 0], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1], [0, 1, 1, 1, 0], [0, 0, 1, 0, 0]][y][x]; return on ? 0.35 + 0.65 * Math.pow(wave(t * 2), 3) : 0 }, corners: (x, y, t) => fall(t - ((x > 2 ? 1 : 0) + (y > 2 ? (x > 2 ? 1 : 3) : 0)) / 4, 0.6) * (x !== 2 && y !== 2 ? 1 : 0), slope: (x, y, t) => fall(t - (x + y) / 9, 0.4), orbit: (x, y, t) => Math.max(0, 1 - Math.hypot(x - 2 - Math.cos(t * tau) * 1.7, y - 2 - Math.sin(t * tau) * 1.7) / 1.5),
    scan: (x, y, t) => Math.max(0, 1 - Math.abs(y - wave(t) * 4) / 1.2), fold: (x, y, t) => fall(t - Math.min(x, 4 - x, y, 4 - y) / 4, 0.5), drift: (x, y, t) => wave(t - (x * 0.2 - y * 0.12)) * wave(t * 2 + y * 0.2),
}
/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function DotGrid(props: any) {
    const { pattern, size, seconds, square, label, style } = props
    const still = useStill()
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref)
    React.useEffect(() => {
        const dots = ref.current?.children
        if (still || !inView || !dots) return
        const f = patterns[pattern] || patterns.tide
        let id = 0
        const tick = (now: number) => { const t = (now / 1000 / seconds) % 1; for (let i = 0; i < dots.length; i++) (dots[i] as HTMLElement).style.opacity = String(0.12 + 0.88 * Math.min(1, f(i % 5, Math.floor(i / 5), t))); id = requestAnimationFrame(tick) }
        id = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(id)
    }, [pattern, seconds, still, inView])
    const f = patterns[pattern] || patterns.tide
    return <div ref={ref} role="status" aria-label={label} style={{ ...style, width: size, height: size, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: size * 0.07 }}>{Array.from({ length: 25 }, (_, i) => <span key={i} style={{ borderRadius: 0, background: c.arc, opacity: Number((0.12 + 0.88 * Math.min(1, f(i % 5, Math.floor(i / 5), 0.3))).toFixed(3)) }} />)}</div>
}
const names = Object.keys(patterns)
addPropertyControls(DotGrid, D({ pattern: E("Pattern", names, names.map((n) => n[0].toUpperCase() + n.slice(1)), "tide"), size: N("Size", 56, 16, 300), seconds: N("Seconds", 1.6, 0.4, 8, 0.1), square: { type: "boolean", title: "Square", defaultValue: false } as any, label: S("Label", "Loading") }, { pattern: "Which of the nineteen patterns to play.", size: "Width in pixels.", seconds: "Time for one full loop.", square: "Square dots instead of round ones.", label: "What screen readers hear." }))
