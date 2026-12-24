import * as React from "react"
import { addPropertyControls } from "framer"
import { motion } from "framer-motion"
import { c, card, type, row, between, strong, small, num, bare, button, Icon, useStill, S, N, L, D } from "./Kit.tsx"

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function VoiceNote(props: any) {
    const { hint, style } = props
    const still = useStill()
    const [mode, setMode] = React.useState<"idle" | "on" | "done">("idle")
    const [sec, setSec] = React.useState(0)
    React.useEffect(() => { if (mode !== "on") return; const t = window.setInterval(() => setSec((s) => s + 1), 1000); return () => window.clearInterval(t) }, [mode])
    const time = Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0")
    return (
        <div style={{ ...style, ...card, ...row, background: c.raised, padding: 8 }}>
            <button type="button" aria-label={mode === "on" ? "Stop" : "Record"} onClick={() => { if (mode === "on") setMode("done"); else { setSec(0); setMode("on") } }} style={{ ...button(mode === "on" ? "main" : "accent"), width: 40, padding: 0 }}><Icon name={mode === "on" ? "stop" : "mic"} /></button>
            <div aria-hidden style={{ flex: 1, minWidth: 0, height: 28, display: "flex", alignItems: "center", gap: 3, overflow: "hidden" }}>
                {mode === "idle" ? <span style={{ color: c.dim, whiteSpace: "nowrap" }}>{hint}</span> : Array.from({ length: 34 }, (_, i) => { const h = 5 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)) * 21; return <motion.span key={i} animate={mode === "on" && !still ? { height: [h, 5 + ((i * 11) % 20), h] } : { height: h }} transition={mode === "on" && !still ? { duration: 0.7 + (i % 5) * 0.12, repeat: Infinity } : { duration: 0.2 }} style={{ flex: 1, maxWidth: 4, borderRadius: 0, background: mode === "on" ? c.arc : c.soft }} /> })}
            </div>
            <span style={{ ...small, ...num, paddingRight: 6 }}>{mode === "idle" ? "" : time}</span>
            {mode === "done" && <button type="button" onClick={() => { setMode("idle"); setSec(0) }} style={button("quiet")}>Clear</button>}
        </div>
    )
}
addPropertyControls(VoiceNote, D({ hint: S("Hint", "Say what you need") }, { hint: "Text before recording starts." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function AssistantThread(props: any) {
    const { messages = [], work, reply, placeholder, style } = props
    const [extra, setExtra] = React.useState<any[]>([])
    const [text, setText] = React.useState("")
    const [open, setOpen] = React.useState(false)
    const send = (e: React.FormEvent) => { e.preventDefault(); const t = text.trim(); if (!t) return; setExtra([...extra, { from: "you", text: t }, { from: "assistant", text: reply }]); setText("") }
    const all = [...messages, ...extra]
    const log = React.useRef<HTMLDivElement>(null)
    const count = String(work || "").split("\n").filter(Boolean).length
    React.useEffect(() => { if (extra.length && log.current) log.current.scrollTop = log.current.scrollHeight }, [extra.length])
    return (
        <div style={{ ...style, ...card }}>
            <div ref={log} role="log" style={{ padding: 20, display: "flex", flexDirection: "column", gap: 16, maxHeight: 440, overflowY: "auto" }}>
                {all.map((m: any, i: number) => m.from === "you" ? <div key={i} style={{ alignSelf: "flex-end", maxWidth: "82%", padding: "10px 14px", borderRadius: 0, background: c.control, overflowWrap: "anywhere" }}>{m.text}</div> : (
                    <div key={i} style={{ maxWidth: "92%", color: c.soft, fontSize: 15, lineHeight: "1.55em" }}>{m.text}{i === 1 && <div style={{ marginTop: 10 }}><button type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={{ ...bare, ...row, gap: 6, color: c.dim }}><Icon name="file" size={14} />Read {count} {count === 1 ? "file" : "files"}<span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}><Icon name="chevron" size={12} /></span></button>{open && <div style={{ ...small, padding: "8px 0 0 20px", whiteSpace: "pre-line" }}>{work}</div>}</div>}</div>))}
            </div>
            <form onSubmit={send} style={{ ...row, padding: 10, borderTop: "1px solid " + c.line }}><input value={text} onChange={(e) => setText(e.target.value)} aria-label={placeholder} placeholder={placeholder} style={{ ...type, fontSize: 16, flex: 1, minWidth: 0, height: 40, padding: "0 10px", border: 0, background: "transparent", color: c.text }} /><button type="submit" aria-label="Send" style={{ ...button("accent"), width: 40, padding: 0 }}><Icon name="up" /></button></form>
        </div>
    )
}
addPropertyControls(AssistantThread, D({ messages: L("Messages", { from: { type: "enum", title: "From", options: ["you", "assistant"], optionTitles: ["You", "Assistant"], defaultValue: "you" }, text: S("Text", "", true) }, [{ from: "you", text: "Why did sign-ups drop on Tuesday?" }, { from: "assistant", text: "The confirmation email was delayed for about three hours. People signed up, but most did not come back to confirm." }, { from: "you", text: "Can we win them back?" }, { from: "assistant", text: "Yes. 412 addresses are still unconfirmed. I can draft a short reminder for you to check." }]), work: S("Files", "signups-may.csv\nemail-log.txt\nstatus-page.md", true), reply: S("Reply", "I have added that to the draft. Nothing is sent until you approve it.", true), placeholder: S("Hint", "Ask a follow-up") }, { messages: "The conversation so far.", work: "What the assistant says it is doing while it thinks.", reply: "Answer to the next message in the demo.", placeholder: "Hint inside the message field." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function ChangeReview(props: any) {
    const { title, files = [], font, style } = props
    const [open, setOpen] = React.useState(0)
    const line = (kind: string, text: string) => <div style={{ display: "flex", gap: 10, padding: "3px 16px", background: kind === "+" ? "rgba(140, 199, 154,0.12)" : "rgba(255, 107, 87,0.12)", color: c.text, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}><span style={{ color: kind === "+" ? c.good : c.bad }}>{kind}</span><span>{text}</span></div>
    return (
        <div style={{ ...style, ...card }}>
            <div style={{ ...between, padding: "14px 16px" }}><span style={strong}>{title}</span><span style={small}>{files.length} files</span></div>
            {files.map((f: any, i: number) => <div key={i} style={{ borderTop: "1px solid " + c.line }}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} style={{ ...bare, ...row, width: "100%", boxSizing: "border-box", padding: "12px 16px" }}><span style={{ transform: open === i ? "none" : "rotate(-90deg)", transition: "transform .2s", color: c.dim }}><Icon name="chevron" size={14} /></span><span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{f.name}</span><span style={{ color: c.good, ...num }}>+{f.added}</span><span style={{ color: c.bad, ...num }}>-{f.removed}</span></button>
                {open === i && <div style={{ padding: "6px 0 12px", ...font }}>{line("-", f.before)}{line("+", f.after)}</div>}
            </div>)}
        </div>
    )
}
addPropertyControls(ChangeReview, D({ title: S("Title", "Round prices to cents"), files: L("Files", { name: S("Name", "file.ts"), added: N("Added", 1, 0, 9999), removed: N("Removed", 1, 0, 9999), before: S("Before", "", true), after: S("After", "", true) }, [{ name: "cart/total.ts", added: 6, removed: 2, before: "return items.sum(price)", after: "return toCents(items.sum(price))" }, { name: "cart/receipt.tsx", added: 3, removed: 3, before: "<Total>{total}</Total>", after: "<Total>{format(total)}</Total>" }, { name: "tests/total.test.ts", added: 18, removed: 0, before: "// no rounding test", after: "expect(total(3)).toBe(29.97)" }]), font: { type: "font", title: "Code Font", controls: "extended", defaultFontType: "monospace" } as any }, { title: "Heading above the files.", files: "Files with the lines before and after.", font: "Typeface of the code." }))
