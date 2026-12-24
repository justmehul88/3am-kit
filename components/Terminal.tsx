import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"
import { useInView, useReducedMotion } from "framer-motion"

interface Line { kind: "command" | "output" | "success"; text: string }
interface Props { title: string; prompt: string; lines: Line[]; speed: number; background: string; line: string; text: string; muted: string; accent: string; success: string; font: any; style?: React.CSSProperties }

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function Terminal(props: Props) {
    const { title, prompt, lines = [], speed, background, line, text, muted, accent, success, font, style } = props
    const isStatic = useIsStaticRenderer()
    const reduced = useReducedMotion()
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.4 })
    const total = lines.reduce((n, l) => n + (l.kind === "command" ? l.text.length : 6), 0)
    const [count, setCount] = React.useState(total)
    const still = isStatic || reduced
    React.useEffect(() => {
        if (still) { setCount(total); return }
        setCount(0)
        if (!inView) return
        let n = 0
        const id = window.setInterval(() => { n += 1; setCount(n); if (n >= total) window.clearInterval(id) }, 1000 / Math.max(5, speed))
        return () => window.clearInterval(id)
    }, [still, inView, total, speed])
    let used = 0
    return (
        <div ref={ref} style={{ ...style, width: "100%", background, border: "1px solid " + line, borderRadius: 0, overflow: "hidden", boxSizing: "border-box", boxShadow: "none" }}>
            <div style={{ padding: "11px 16px", borderBottom: "1px solid " + line, color: muted, ...font, fontSize: 12, lineHeight: "18px" }}>{title}</div>
            <div style={{ padding: "16px", color: text, ...font }}>
                {lines.map((l, i) => {
                    const size = l.kind === "command" ? l.text.length : 6
                    const start = used
                    used += size
                    const shown = still ? size : Math.max(0, Math.min(size, count - start))
                    const typing = !still && shown > 0 && shown < size
                    const color = l.kind === "command" ? text : l.kind === "success" ? success : muted
                    return (
                        <div key={i} style={{ opacity: shown > 0 ? 1 : 0, color, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                            {l.kind === "command" && <span style={{ color: accent }}>{prompt} </span>}
                            {l.kind === "command" ? (<><span>{l.text.slice(0, shown)}</span>{typing && <span style={{ background: accent, color: background }}>&nbsp;</span>}<span style={{ opacity: 0 }}>{l.text.slice(shown + (typing ? 1 : 0))}</span></>) : l.text}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

addPropertyControls(Terminal, {
    title: { type: ControlType.String, title: "Title", defaultValue: "relay — build" , description: "Text in the title bar." },
    prompt: { type: ControlType.String, title: "Prompt", defaultValue: "›" , description: "Sign in front of each command." },
    lines: { type: ControlType.Array, title: "Lines", control: { type: ControlType.Object, controls: { kind: { type: ControlType.Enum, title: "Kind", options: ["command", "output", "success"], optionTitles: ["Command", "Output", "Success"], defaultValue: "output" }, text: { type: ControlType.String, title: "Text", defaultValue: "Ready" } } }, defaultValue: [ { kind: "command", text: "relay check --all" }, { kind: "output", text: "Reading 48 screens" }, { kind: "output", text: "Contrast    48 passed" }, { kind: "output", text: "Focus order 47 passed, 1 fixed" }, { kind: "command", text: "relay ship preview" }, { kind: "success", text: "Preview is live in 6.2s" } ] , description: "Commands and their output, in order." },
    speed: { type: ControlType.Number, title: "Speed", defaultValue: 28, min: 5, max: 80, step: 1 , description: "Characters per second." },
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "monospace", defaultValue: { fontFamily: "JetBrains Mono", variant: "Regular", fontSize: 13, lineHeight: "1.85em" } as any , description: "Typeface and size." },
    background: { type: ControlType.Color, title: "Fill", defaultValue: "var(--token-oGuXYdZkU, #1C1B19)" , description: "Color behind the text." },
    line: { type: ControlType.Color, title: "Border", defaultValue: "var(--token-LLjI4iQF1, #2C2A25)" , description: "Color of the borders." },
    text: { type: ControlType.Color, title: "Text", defaultValue: "var(--token-G8nDZuBz7, #F5F3EE)" , description: "Main text color." },
    muted: { type: ControlType.Color, title: "Muted", defaultValue: "var(--token-h9L8YjGoJ, #A19C90)" , description: "Color of normal output." },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "var(--token-iX7vfXGBH, #FFD400)" , description: "Color of the prompt sign." },
    success: { type: ControlType.Color, title: "Success", defaultValue: "var(--token-fH0vLT5m4, #8CC79A)" , description: "Color of good results." },
})
