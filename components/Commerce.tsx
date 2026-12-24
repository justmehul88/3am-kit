import * as React from "react"
import { addPropertyControls } from "framer"
import { motion } from "framer-motion"
import { c, card, type, row, between, strong, small, num, bare, button, Icon, S, N, L, useReveal, rise, D } from "./Kit.tsx"

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function PlanTable(props: any) {
    const [ref, shown] = useReveal()
    const { title, plans = [], rows = [], style } = props
    const [on, setOn] = React.useState(1)
    const cell = (v: string) => (v === "yes" ? <span role="img" aria-label="Included" style={{ display: "inline-block" }}><Icon name="check" color={c.good} /></span> : v === "no" ? <span aria-label="Not included" style={{ color: c.dim }}>None</span> : v)
    const read = (r: any, i: number) => [r.one, r.two, r.three][i] ?? ""
    return (
        <div ref={ref} style={{ ...style, ...card, overflowX: "auto" }}><table style={{ width: "100%", minWidth: 440, borderCollapse: "collapse", ...type }}><thead><tr><th scope="col" style={{ textAlign: "left", padding: "18px 20px", fontWeight: 400 }}>{title}</th>{plans.slice(0, 3).map((p: any, i: number) => <th key={i} scope="col" style={{ padding: 8, background: on === i ? c.raised : "transparent", fontWeight: 400 }}><button type="button" aria-pressed={on === i} onClick={() => setOn(i)} style={{ ...bare, width: "100%", padding: "8px 6px", textAlign: "center" }}><span style={{ ...strong, display: "block", color: on === i ? c.arc : c.text }}>{p.name}</span><span style={{ ...small, ...num }}>{p.price}</span></button></th>)}</tr></thead><tbody>{rows.map((r: any, k: number) => <tr key={k} className="kit-row" style={{ borderTop: "1px solid " + c.line, ...rise(k, shown) }}><th scope="row" style={{ textAlign: "left", fontWeight: 400, color: c.soft, padding: "13px 20px" }}>{r.label}</th>{plans.slice(0, 3).map((_: any, i: number) => <td key={i} style={{ textAlign: "center", padding: "13px 8px", background: on === i ? c.raised : "transparent", ...num }}>{cell(read(r, i))}</td>)}</tr>)}</tbody></table></div>
    )
}
addPropertyControls(PlanTable, D({ title: S("Title", "Compare plans"), plans: L("Plans", { name: S("Name", "Plan"), price: S("Price", "$0") }, [{ name: "Starter", price: "$0" }, { name: "Team", price: "$24" }, { name: "Office", price: "$80" }]), rows: L("Rows", { label: S("Label", "Feature"), one: S("First", "yes"), two: S("Second", "yes"), three: S("Third", "yes") }, [{ label: "Projects", one: "2", two: "10", three: "No limit" }, { label: "Shared files", one: "yes", two: "yes", three: "yes" }, { label: "Guest access", one: "no", two: "yes", three: "yes" }, { label: "History", one: "7 days", two: "1 year", three: "No limit" }, { label: "Single sign-on", one: "no", two: "no", three: "yes" }]) }, { title: "Heading above the table.", plans: "Plans across the top, with their price.", rows: "What each plan includes, one row per feature." }))

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function IconButtons(props: any) {
    const { items = [], style } = props
    return <div style={{ ...style, ...type, display: "flex", gap: 20, width: "max-content" }}>{items.map((i: any, k: number) => <motion.button key={k} type="button" style={{ ...bare, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: c.soft, fontSize: 13 }}><span style={{ width: 52, height: 52, borderRadius: 0, display: "grid", placeItems: "center", background: k === 0 ? c.wash : c.control, color: k === 0 ? c.arc : c.text, boxShadow: "none" }}><Icon name={i.icon} size={20} /></span>{i.label}</motion.button>)}</div>
}
addPropertyControls(IconButtons, D({ items: L("Items", { label: S("Label", "Action"), icon: { type: "enum", title: "Icon", options: ["plus", "up", "down", "swap", "card", "search", "star", "people"], defaultValue: "plus" } }, [{ label: "Add", icon: "plus" }, { label: "Send", icon: "up" }, { label: "Receive", icon: "down" }, { label: "Convert", icon: "swap" }]) }, { items: "Buttons, each with a label and an icon." }))

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function SplitButton(props: any) {
    const { options = [], style } = props
    const [open, setOpen] = React.useState(false)
    const [on, setOn] = React.useState(0)
    const now = options[on] || { label: "Save", note: "" }
    return (
        <div onKeyDown={(e) => { if (e.key === "Escape") setOpen(false) }} style={{ ...style, ...type, position: "relative", width: "max-content" }}><div style={{ display: "flex", gap: 1 }}><button type="button" style={{ ...button("main"), height: 44, borderRadius: 0, padding: "0 18px" }}>{now.label}</button><button type="button" aria-label="More choices" aria-expanded={open} onClick={() => setOpen(!open)} style={{ ...button("main"), height: 44, width: 44, padding: 0, borderRadius: 0 }}><span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}><Icon name="chevron" /></span></button></div>
            {open && <div style={{ ...card, position: "absolute", zIndex: 3, top: 50, left: 0, width: 250, padding: 6, background: c.raised, borderRadius: 0 }}>{options.map((o: any, i: number) => <button key={i} type="button" aria-pressed={i === on} onClick={() => { setOn(i); setOpen(false) }} style={{ ...bare, width: "100%", boxSizing: "border-box", padding: "9px 10px", borderRadius: 0, background: i === on ? c.control : "transparent" }}><span style={{ ...strong, display: "block" }}>{o.label}</span><span style={small}>{o.note}</span></button>)}</div>}
        </div>
    )
}
addPropertyControls(SplitButton, D({ options: L("Options", { label: S("Label", "Save"), note: S("Note", "") }, [{ label: "Buy now", note: "Pay with your saved card" }, { label: "Add to basket", note: "Keep shopping" }, { label: "Save for later", note: "We will hold the price for a day" }]) }, { options: "Actions in the menu. The first one is the main button." }))

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function StatusButton(props: any) {
    const { idle, busy, done, seconds, style } = props
    const [s, setS] = React.useState(0)
    React.useEffect(() => { if (s === 0) return; const t = window.setTimeout(() => setS(s === 1 ? 2 : 0), s === 1 ? seconds * 1000 : 1800); return () => window.clearTimeout(t) }, [s, seconds])
    return <button type="button" aria-live="polite" aria-busy={s === 1} onClick={() => s === 0 && setS(1)} style={{ ...button(s === 2 ? "accent" : s === 1 ? "quiet" : "main"), ...style, position: "relative", overflow: "hidden", height: 44, minWidth: 156, borderRadius: 0, transition: "background .25s" }}>{s === 1 && <motion.span aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: seconds, ease: "linear" }} style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 3, background: c.arc, transformOrigin: "left" }} />}{s === 2 && <Icon name="check" />}{s === 0 ? idle : s === 1 ? busy : done}</button>
}
addPropertyControls(StatusButton, D({ idle: S("Ready", "Request access"), busy: S("Working", "Asking"), done: S("Finished", "Asked"), seconds: N("Seconds", 1.6, 0.3, 10, 0.1) }, { idle: "Text before the click.", busy: "Text while it works.", done: "Text when it is finished.", seconds: "How long the working state lasts in the demo." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function NoteCard(props: any) {
    const [ref, shown] = useReveal()
    const { title, text, more, action, style } = props
    const [open, setOpen] = React.useState(false)
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 22 }}><svg aria-hidden viewBox="0 0 320 90" style={{ display: "block", width: "100%", marginBottom: 20 }}>{Array.from({ length: 33 }, (_, i) => { const h = 12 + Math.abs(Math.sin(i * 0.31)) * 64; return <rect key={i} x={i * 9.8} y={(90 - h) / 2} width={4} height={h} rx={1} fill={i > 12 && i < 20 ? c.arc : c.control} style={{ transformBox: "fill-box", transformOrigin: "center", transform: shown ? "none" : "scaleY(.06)", transition: "transform .6s cubic-bezier(.2,.8,.2,1) " + i * 14 + "ms" }} /> })}</svg><div style={{ ...strong, fontSize: 18, lineHeight: "1.35em" }}>{title}</div><div style={{ color: c.soft, lineHeight: "1.55em", margin: "8px 0 12px" }}>{text}<div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0, transition: "grid-template-rows .3s cubic-bezier(.2,.8,.2,1), opacity .3s" }}><div style={{ overflow: "hidden", visibility: open ? "visible" : "hidden", transition: "visibility .3s" }}><div style={{ paddingTop: 8 }}>{more}</div></div></div></div><button type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={{ ...bare, minHeight: 32, color: c.arc }}>{open ? "Show less" : action}</button></div>
    )
}
addPropertyControls(NoteCard, D({ title: S("Title", "Quiet hours work"), text: S("Text", "Teams that set two quiet hours a day finished their reviews sooner.", true), more: S("More", "Most chose the first two hours of the morning, before the first meeting.", true), action: S("Link", "Read the rest") }, { title: "Heading of the note.", text: "The part that is always visible.", more: "The part that opens.", action: "Text of the button that opens it." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function AgreementScale(props: any) {
    const { question, low, high, steps, style } = props
    const [v, setV] = React.useState(Math.ceil(steps / 2))
    const now = Math.min(v, steps), mid = (steps + 1) / 2
    const say = now === mid ? "No strong view" : now < mid ? (now === 1 ? "Strongly " : "Mostly ") + low.toLowerCase() : (now === steps ? "Strongly " : "Mostly ") + high.toLowerCase()
    return (
        <fieldset style={{ ...style, ...card, margin: 0, padding: 20, minWidth: 0 }}><legend style={{ ...strong, float: "left", width: "100%", padding: 0, marginBottom: 18 }}>{question}</legend><div style={{ clear: "both", display: "flex", alignItems: "flex-end", gap: 6, height: 64 }}>{Array.from({ length: steps }, (_, i) => { const n = i + 1, far = Math.abs(n - mid) / (mid - 1); return <button key={n} type="button" aria-pressed={n === now} aria-label={n + " of " + steps} onClick={() => setV(n)} style={{ ...bare, flex: 1, height: "100%", display: "flex", alignItems: "flex-end" }}><motion.span initial={false} animate={{ height: 18 + far * 28 + (n === now ? 14 : 0) }} style={{ width: "100%", borderRadius: 0, background: n === now ? c.arc : c.control }} /></button> })}</div><div style={{ ...between, ...small, marginTop: 12 }}><span>{low}</span><span role="status" style={{ color: c.text }}>{say}</span><span>{high}</span></div></fieldset>
    )
}
addPropertyControls(AgreementScale, D({ question: S("Question", "Meetings should end five minutes early"), low: S("Low", "Disagree"), high: S("High", "Agree"), steps: N("Steps", 7, 3, 11, 2) }, { question: "The statement people answer.", low: "Word at the left end.", high: "Word at the right end.", steps: "How many boxes there are." }))
