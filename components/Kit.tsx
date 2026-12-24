import * as React from "react"
import { ControlType, useIsStaticRenderer } from "framer"
import { useReducedMotion } from "framer-motion"

// 3AM Kit color styles. Editing a style in Assets updates every component.
export const c = {
    page: "var(--token-iHlTtHELG, #141412)", surface: "var(--token-oGuXYdZkU, #1C1B19)", raised: "var(--token-kHZwha4EM, #22211E)", control: "var(--token-XF1DMbj3c, #262521)",
    line: "var(--token-LLjI4iQF1, #2C2A25)", strong: "var(--token-cjVv6gJXV, #736D61)",
    text: "var(--token-G8nDZuBz7, #F5F3EE)", soft: "var(--token-gLm_ko8kU, #C4C0B6)", dim: "var(--token-h9L8YjGoJ, #A19C90)",
    arc: "var(--token-iX7vfXGBH, #FFD400)", wash: "var(--token-oVB9ZLDQF, #3A3107)", warn: "var(--token-v9bitu5A4, #FF9A52)", good: "var(--token-fH0vLT5m4, #8CC79A)", bad: "var(--token-iTVo46HCh, #FF6B57)", ink: "var(--token-i76IfyKhK, #141412)",
}
export const type: React.CSSProperties = { fontFamily: '"Inter Display", "Inter", sans-serif', fontSize: 14, lineHeight: "20px", letterSpacing: "0em", fontWeight: 400 }
export const card: React.CSSProperties = { ...type, ["--kit-card" as any]: 1, boxSizing: "border-box", width: "100%", background: c.surface, border: "1px solid " + c.line, borderRadius: 0, boxShadow: "none", color: c.text, colorScheme: "dark", overflow: "hidden" }
export const row: React.CSSProperties = { display: "flex", alignItems: "center", gap: 10 }
export const between: React.CSSProperties = { ...row, justifyContent: "space-between" }
export const strong: React.CSSProperties = { fontWeight: 400, color: c.text }
export const small: React.CSSProperties = { fontSize: 13, color: c.dim }
export const num: React.CSSProperties = { fontVariantNumeric: "tabular-nums" }
export const bare: React.CSSProperties = { ...type, appearance: "none", background: "transparent", border: 0, margin: 0, padding: 0, color: "inherit", textAlign: "left", cursor: "pointer" }
export const ease = [0.2, 0.8, 0.2, 1] as any

export function button(kind: "main" | "quiet" | "accent" = "quiet"): React.CSSProperties {
    const primary = kind !== "quiet"; const fill = primary ? c.wash : "transparent"
    return { ...bare, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, height: 36, padding: "0 14px", boxSizing: "border-box", borderRadius: 0, background: fill, border: "1px solid " + (primary ? c.arc : c.strong), color: primary ? c.arc : c.text, fontFamily: '"JetBrains Mono", ui-monospace, monospace', fontSize: 13, letterSpacing: "0.04em", textTransform: "uppercase", fontWeight: 400, whiteSpace: "nowrap" }
}
export const field: React.CSSProperties = { ...type, fontSize: 15, boxSizing: "border-box", width: "100%", height: 36, padding: "0 12px", borderRadius: 0, border: "1px solid " + c.strong, background: c.page, color: c.text }

const shapes: Record<string, string> = {
    plus: "M8 3v10M3 8h10", x: "M4 4l8 8M12 4l-8 8", check: "M3 8.5l3.2 3.2L13 5", up: "M8 13V3M4 7l4-4 4 4", down: "M8 3v10M4 9l4 4 4-4", right: "M3 8h10M9 4l4 4-4 4", chevron: "M4 6l4 4 4-4",
    search: "M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM11 11l3 3", star: "M8 2l1.8 3.9 4.2.5-3.1 2.9.8 4.2L8 11.4l-3.7 2.1.8-4.2L2 6.4l4.2-.5z", mic: "M8 2a2 2 0 0 1 2 2v4a2 2 0 0 1-4 0V4a2 2 0 0 1 2-2zM3.5 8a4.5 4.5 0 0 0 9 0M8 12.5V14",
    stop: "M4.5 4.5h7v7h-7z", play: "M5 3.5l7 4.5-7 4.5z", swap: "M5 3v10M5 13l-2.5-2.5M5 13l2.5-2.5M11 13V3M11 3L8.5 5.5M11 3l2.5 2.5", home: "M2.5 7.5L8 3l5.5 4.5V13h-11z", people: "M6 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM2 13c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5M11 8.5c1.8 0 3 1.2 3 3",
    file: "M4 2h5l3 3v9H4zM9 2v3h3", gear: "M2 5h7M12 5h2M2 11h2M7 11h7M10.5 3.5v3M5.5 9.5v3", bell: "M4 11V7a4 4 0 0 1 8 0v4l1 1H3zM7 14h2", lock: "M4 7.5h8V13H4zM5.5 7.5V5.5a2.5 2.5 0 0 1 5 0v2", chart: "M3 13V8M8 13V3M13 13V6", card: "M2 4h12v8H2zM2 7h12", eye: "M2 8c1.5-2.7 3.5-4 6-4s4.5 1.3 6 4c-1.5 2.7-3.5 4-6 4s-4.5-1.3-6-4zM8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z", again: "M13 8a5 5 0 1 1-1.5-3.5M13 2.5V5h-2.5",
}
export function Icon({ name, size = 16, color = "currentColor" }: { name: string; size?: number; color?: string }) {
    return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", display: "block" }}><path d={shapes[name] || shapes.plus} /></svg>
}
export function useStill() {
    const isStatic = useIsStaticRenderer()
    const reduced = useReducedMotion()
    return Boolean(isStatic || reduced)
}

// Reveal on scroll: returns a ref for the component root and whether it has come into view. Stays on for reduced motion.
export function useReveal(): [React.RefObject<any>, boolean] {
    const ref = React.useRef<any>(null)
    const still = useStill()
    const [on, setOn] = React.useState(still)
    React.useEffect(() => {
        const el = ref.current
        if (still || !el || typeof IntersectionObserver === "undefined") { setOn(true); return }
        const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setOn(true); io.disconnect() } }, { threshold: 0.15 })
        io.observe(el)
        return () => io.disconnect()
    }, [still])
    return [ref, on || still]
}
// Row entrance: fade and rise 6px, staggered by 45ms per row (first ten rows).
export const rise = (i: number, on: boolean): React.CSSProperties => {
    const d = Math.min(i, 10) * 45 + "ms"
    return { opacity: on ? 1 : 0, transform: on ? "none" : "translateY(6px)", transition: "opacity .36s cubic-bezier(.2,.8,.2,1) " + d + ", transform .36s cubic-bezier(.2,.8,.2,1) " + d }
}

// Sound and touch feedback. Silent until a Sound Switch on the page turns it on.
export function feel(kind: "tick" | "press" | "done" = "tick") {
    if (typeof window === "undefined") return
    const w = window as any
    if (!w.__kitSound) return
    try {
        navigator.vibrate?.(kind === "done" ? [14, 40, 20] : kind === "press" ? 10 : 4)
        const Ctx = w.AudioContext || w.webkitAudioContext
        const a: AudioContext = (w.__kitAudio = w.__kitAudio || new Ctx())
        if (a.state === "suspended") a.resume()
        const play = (hz: number, at: number, long: number, loud: number) => {
            const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + at
            o.type = kind === "done" ? "sine" : "triangle"
            o.frequency.setValueAtTime(hz, t)
            o.frequency.exponentialRampToValueAtTime(hz * (kind === "done" ? 1 : 0.55), t + long)
            g.gain.setValueAtTime(loud, t)
            g.gain.exponentialRampToValueAtTime(0.0001, t + long)
            o.connect(g).connect(a.destination)
            o.start(t)
            o.stop(t + long + 0.02)
        }
        if (kind === "done") { play(523, 0, 0.16, 0.07); play(784, 0.09, 0.26, 0.07) } else if (kind === "press") play(320, 0, 0.07, 0.09)
        else play(1500, 0, 0.022, 0.035)
    } catch { /* sound is optional */ }
}
// Scroll progress from 0 to 1, either inside the component's own box or along the page.
export function useStory(box: boolean) {
    const ref = React.useRef<HTMLDivElement>(null), track = React.useRef<HTMLDivElement>(null), bar = React.useRef<HTMLDivElement>(null)
    const progress = React.useRef(0), calls = React.useRef(new Set<(p: number) => void>())
    React.useEffect(() => {
        const el = ref.current, tr = track.current
        if (!el || !tr) return
        let raf = 0
        const read = () => {
            raf = 0
            const pin = tr.firstElementChild as HTMLElement | null, room = tr.offsetHeight - (pin?.offsetHeight || 0)
            const gone = box ? el.scrollTop : (pin ? parseFloat(getComputedStyle(pin).top) || 0 : 0) - tr.getBoundingClientRect().top
            const p = room > 0 ? Math.max(0, Math.min(1, gone / room)) : 0
            progress.current = p
            if (bar.current) bar.current.style.transform = "scaleX(" + p + ")"
            calls.current.forEach((f) => f(p))
        }
        const ask = () => { if (!raf) raf = requestAnimationFrame(read) }
        const src: HTMLElement | Window = box ? el : window
        src.addEventListener("scroll", ask, { passive: true })
        window.addEventListener("resize", ask)
        read()
        return () => { cancelAnimationFrame(raf); src.removeEventListener("scroll", ask); window.removeEventListener("resize", ask) }
    }, [box])
    const onMove = (f: (p: number) => void) => { calls.current.add(f); f(progress.current); return () => { calls.current.delete(f) } }
    return { ref, track, bar, progress, onMove, scrollProps: box ? { tabIndex: 0, role: "region" } : { role: "group" } }
}
// Page mode needs overflow left open, or the pinned part cannot stick.
export const storyBox = (box: boolean, height: number): React.CSSProperties => (box ? { height, overflowY: "auto", overflowX: "hidden", overscrollBehavior: "auto", scrollbarWidth: "none", position: "relative" } : { overflow: "visible", background: "transparent", border: 0 })
// The part that stays in place. In page mode it rests in the middle of the screen and carries the card's own fill and border.
export const pin = (box: boolean, height: number, fill: string = c.surface): React.CSSProperties => ({ position: "sticky", top: box ? 0 : "max(0px, calc(50vh - " + height / 2 + "px))", height, boxSizing: "border-box", overflow: "hidden", ...(box ? {} : { background: fill, border: "1px solid " + c.line }) })
// Text or a panel that just changed: give it a key and spread this to fade it in.
export const enter: React.CSSProperties = { animation: "kit-in .26s cubic-bezier(.2,.8,.2,1) both" }
// Draws a chart from left to right (or from the middle) the first time it is seen.
export const wipe = (on: boolean, middle = false): React.CSSProperties => ({ clipPath: on ? "inset(0 0 0 0)" : middle ? "inset(0 50% 0 50%)" : "inset(0 100% 0 0)", transition: "clip-path .9s cubic-bezier(.2,.8,.2,1)" })
// Counts from the last value to the new one.
export function useTween(value: number, ms = 320): number {
    const still = useStill()
    const [v, setV] = React.useState(value)
    const now = React.useRef(value)
    React.useEffect(() => {
        const from = now.current
        if (still || from === value || !isFinite(value) || !isFinite(from)) { now.current = value; setV(value); return }
        const t0 = performance.now()
        let raf = 0
        const step = (t: number) => {
            const p = Math.min(1, Math.max(0, (t - t0) / ms))
            now.current = p === 1 ? value : from + (value - from) * (1 - Math.pow(1 - p, 3))
            setV(now.current)
            if (p < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
        return () => cancelAnimationFrame(raf)
    }, [value, ms, still])
    return v
}
// Repeatable sample data, so the page looks the same on every load.
export function series(seed: number, count: number, start = 50, swing = 6) {
    const out: number[] = []
    let v = start
    let s = Math.max(1, Math.floor(seed)) * 7919
    for (let i = 0; i < count; i++) { s = (s * 16807) % 2147483647; v = Math.max(start * 0.4, v + (s / 2147483647 - 0.47) * swing); out.push(v) }
    return out
}
export function path(values: number[], w: number, h: number, pad = 4) {
    const lo = Math.min(...values), hi = Math.max(...values), d = hi - lo || 1
    return values.map((v, i) => (i ? "L" : "M") + ((i / Math.max(1, values.length - 1)) * w).toFixed(1) + " " + (h - pad - ((v - lo) / d) * (h - pad * 2)).toFixed(1)).join(" ")
}
export const S = (title: string, defaultValue: string, area = false) => ({ type: ControlType.String, title, defaultValue, displayTextArea: area }) as any
export const N = (title: string, defaultValue: number, min = 0, max = 100, step = 1, unit?: string) => ({ type: ControlType.Number, title, defaultValue, min, max, step, unit }) as any
export const L = (title: string, controls: any, defaultValue: any[]) => ({ type: ControlType.Array, title, control: { type: ControlType.Object, controls }, defaultValue }) as any
export const E = (title: string, options: string[], optionTitles: string[], defaultValue: string) => ({ type: ControlType.Enum, title, options, optionTitles, defaultValue }) as any
// Adds a short explanation to each control. It shows as help text in the properties panel.
export const D = (controls: any, notes: Record<string, string>) => { for (const k in notes) if (controls[k]) controls[k].description = notes[k]; return controls }

// Interaction states and motion, timed like Sodium: light 240ms, press 80ms, state 120ms, overlay 160ms.
const KIT_FX = `
button[type="button"]{transition:filter .24s cubic-bezier(.22,.8,.24,1),background-color .24s cubic-bezier(.22,.8,.24,1),color .24s cubic-bezier(.22,.8,.24,1),border-color .24s cubic-bezier(.22,.8,.24,1),opacity .12s cubic-bezier(.2,.8,.2,1),transform .16s cubic-bezier(.2,.8,.2,1)}
@media (hover:hover){button[type="button"]:not(:disabled):hover{filter:brightness(1.18)}}
button[type="button"]:not(:disabled):active{filter:brightness(.9);transform:scale(.97);transition-duration:.08s}
.kit-row{transition:background-color .16s cubic-bezier(.2,.8,.2,1)}
@media (hover:hover){.kit-row:hover{background:color-mix(in srgb,var(--token-G8nDZuBz7,#F5F3EE) 4%,transparent)}}
[style*="--kit-card"]{transition:border-color .2s cubic-bezier(.2,.8,.2,1)}
@media (hover:hover){[style*="--kit-card"]:hover{border-color:var(--token-cjVv6gJXV,#736D61) !important}}
input[type="checkbox"]:checked{animation:kit-pop .28s cubic-bezier(.2,.8,.2,1)}
@keyframes kit-wipe{0%{clip-path:inset(0 100% 0 0)}100%{clip-path:inset(0 0 0 0)}}
@keyframes kit-pop{0%{transform:scale(.8)}55%{transform:scale(1.14)}100%{transform:none}}
.kit-knob:focus-visible{outline:2px solid #FFD400;outline-offset:4px}
@keyframes kit-shake{0%,100%{transform:none}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
button[type="button"]:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid #FFD400;outline-offset:2px}
input,textarea,select{transition:border-color .12s cubic-bezier(.2,.8,.2,1),box-shadow .12s cubic-bezier(.2,.8,.2,1)}
input:focus,textarea:focus,select:focus{border-color:#FFD400 !important;box-shadow:0 0 0 2px #3A3107}
@keyframes kit-in{0%{opacity:0;transform:translateY(6px) scale(.98)}}
@keyframes kit-lit{0%,25%{background:var(--kit-lit)}25.01%,100%{background:var(--kit-off)}}
@media (prefers-reduced-motion:reduce){[style*="kit-"],[style*="--kit-card"] *{animation-duration:.001ms !important;animation-iteration-count:1 !important;transition-duration:.001ms !important;transition-delay:0ms !important}button[type="button"],input,textarea,select,.kit-row{transition:none !important}*{animation-duration:.001ms !important}}
`
if (typeof document !== "undefined" && !document.getElementById("kit-fx")) {
    const s = document.createElement("style"); s.id = "kit-fx"; s.textContent = KIT_FX; document.head.appendChild(s)
}
