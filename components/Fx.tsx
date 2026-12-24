import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"
import { useReducedMotion } from "framer-motion"

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/"

// Starts when the element scrolls into view, and again whenever "replay" changes.
function useInViewOnce(ref: React.RefObject<HTMLElement>, off: boolean) {
    const [seen, setSeen] = React.useState(off)
    React.useEffect(() => {
        if (off || seen || !ref.current) return
        const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.2 })
        io.observe(ref.current)
        return () => io.disconnect()
    }, [off, seen])
    return seen
}

interface ScrambleProps { text: string; duration: number; uppercase: boolean; hoverReplay: boolean; color: string; font: any; style?: React.CSSProperties }

/**
 * A mono label that resolves from random glyphs, start to end, once when it first appears or its text changes.
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function ScrambleLabel(props: ScrambleProps) {
    const { text, duration, uppercase, hoverReplay, color, font, style } = props
    const isStatic = useIsStaticRenderer()
    const reduced = useReducedMotion()
    const still = Boolean(isStatic || reduced)
    const ref = React.useRef<HTMLSpanElement>(null)
    const seen = useInViewOnce(ref as any, Boolean(still))
    const [shown, setShown] = React.useState(text)
    const [run, setRun] = React.useState(0)
    const label = uppercase ? text.toUpperCase() : text
    React.useEffect(() => {
        if (still || !seen) { setShown(label); return }
        let raf = 0
        const t0 = performance.now()
        const tick = (now: number) => {
            const p = Math.min(1, (now - t0) / (duration * 1000))
            const done = Math.floor(p * label.length)
            let out = ""
            for (let i = 0; i < label.length; i++) out += i < done || label[i] === " " ? label[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            setShown(p >= 1 ? label : out)
            if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
    }, [label, duration, seen, still, run])
    return (
        <span ref={ref} aria-label={label} onPointerEnter={hoverReplay && !still ? () => setRun((n) => n + 1) : undefined} style={{ ...font, ...style, color, letterSpacing: "0.06em", whiteSpace: "pre", display: "inline-block", fontVariantNumeric: "tabular-nums" }}>
            <span aria-hidden>{shown}</span>
        </span>
    )
}
ScrambleLabel.defaultProps = { text: "Writing partitions", duration: 0.4, uppercase: true, hoverReplay: true, color: "var(--token-G8nDZuBz7, #F5F3EE)", font: { fontFamily: '"JetBrains Mono", ui-monospace, monospace', fontSize: 13, lineHeight: "1.4em" } }
addPropertyControls(ScrambleLabel, {
    text: { type: ControlType.String, title: "Text", defaultValue: "Writing partitions" , description: "The label. It settles letter by letter." },
    duration: { type: ControlType.Number, title: "Duration", defaultValue: 0.4, min: 0.1, max: 3, step: 0.05, unit: "s" , description: "Seconds until every letter is settled." },
    uppercase: { type: ControlType.Boolean, title: "Capitals", defaultValue: true , description: "Shows the label in capitals." },
    hoverReplay: { type: ControlType.Boolean, title: "Replay on hover", defaultValue: true , description: "Plays again when the pointer is over it." },
    color: { type: ControlType.Color, title: "Color", defaultValue: "var(--token-G8nDZuBz7, #F5F3EE)" , description: "Text color." },
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "monospace", defaultValue: { fontFamily: "JetBrains Mono", variant: "Regular", fontSize: 13, lineHeight: "1.4em" } as any , description: "Typeface and size." },
})

interface TypedProps { text: string; speed: number; caret: boolean; color: string; caretColor: string; font: any; style?: React.CSSProperties }

/**
 * A line that types in one character at a time behind a square caret, then the caret goes.
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function TypedLine(props: TypedProps) {
    const { text, speed, caret, color, caretColor, font, style } = props
    const isStatic = useIsStaticRenderer()
    const reduced = useReducedMotion()
    const still = Boolean(isStatic || reduced)
    const ref = React.useRef<HTMLSpanElement>(null)
    const seen = useInViewOnce(ref as any, Boolean(still))
    const [n, setN] = React.useState(still ? text.length : 0)
    React.useEffect(() => {
        if (still) { setN(text.length); return }
        if (!seen) { setN(0); return }
        setN(0)
        let i = 0
        const id = window.setInterval(() => { i += 1; setN(i); if (i >= text.length) window.clearInterval(id) }, speed)
        return () => window.clearInterval(id)
    }, [text, speed, seen, still])
    const typing = n < text.length && seen
    return (
        <span ref={ref} aria-label={text} style={{ ...font, ...style, color, display: "inline-block", whiteSpace: "pre-wrap" }}>
            <span aria-hidden>
                {text.slice(0, n)}
                {caret && <span style={{ display: "inline-block", width: "0.5em", height: "0.9em", marginRight: "-0.5em", verticalAlign: "-0.1em", background: caretColor, opacity: typing ? 1 : 0 }} />}
                <span style={{ visibility: "hidden" }}>{text.slice(n)}</span>
            </span>
        </span>
    )
}
TypedLine.defaultProps = { text: "Ship the backfill before Friday.", speed: 18, caret: true, color: "var(--token-G8nDZuBz7, #F5F3EE)", caretColor: "var(--token-iX7vfXGBH, #FFD400)", font: { fontFamily: '"Inter Display", "Inter", sans-serif', fontSize: 32, lineHeight: "1.1em", letterSpacing: "-0.035em" } }
addPropertyControls(TypedLine, {
    text: { type: ControlType.String, title: "Text", defaultValue: "Ship the backfill before Friday.", displayTextArea: true , description: "The line that types itself." },
    speed: { type: ControlType.Number, title: "Speed", defaultValue: 18, min: 8, max: 120, step: 1, unit: "ms" , description: "Milliseconds per character." },
    caret: { type: ControlType.Boolean, title: "Caret", defaultValue: true , description: "Shows the blinking caret." },
    color: { type: ControlType.Color, title: "Color", defaultValue: "var(--token-G8nDZuBz7, #F5F3EE)" , description: "Text color." },
    caretColor: { type: ControlType.Color, title: "Caret", defaultValue: "var(--token-iX7vfXGBH, #FFD400)" , description: "Color of the caret." },
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontFamily: "Inter Display", variant: "Regular", fontSize: 32, lineHeight: "1.1em", letterSpacing: "-0.035em" } as any , description: "Typeface and size." },
})
