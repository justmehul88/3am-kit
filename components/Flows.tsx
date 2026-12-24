import * as React from "react"
import { addPropertyControls } from "framer"
import { motion, animate, useInView, useMotionValue, useTransform } from "framer-motion"
import { c, card, row, between, strong, small, num, bare, button, ease, Icon, useStill, S, N, L, D } from "./Kit.tsx"

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function BranchStory(props: any) {
    const { title, steps = [], pace, style } = props
    const still = useStill()
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { amount: 0.4 })
    const [at, setAt] = React.useState(steps.length)
    React.useEffect(() => { if (still) setAt(steps.length); else setAt(0) }, [still, steps.length])
    React.useEffect(() => { if (still || !inView || at >= steps.length) return; const t = window.setTimeout(() => setAt(at + 1), pace * 1000); return () => window.clearTimeout(t) }, [still, inView, at, pace, steps.length])
    const done = at >= steps.length
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
            <div style={{ ...between, minHeight: 28, marginBottom: 14 }}><span style={strong}>{title}</span>{done ? <button type="button" onClick={() => setAt(0)} style={{ ...bare, ...row, gap: 6, color: c.soft }}><Icon name="again" size={14} />Replay</button> : <span style={{ ...small, color: c.arc }}>Running</span>}</div>
            {steps.map((s: any, i: number) => { const past = i < at, now = i === at; return (
                <div key={i} style={{ display: "flex", gap: 14, minHeight: 50 }}>
                    <div style={{ width: 12, display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <motion.span animate={{ rotate: now ? 45 : 0 }} style={{ width: 10, height: 10, marginTop: 5, borderRadius: 0, flex: "none", background: past ? c.good : now ? c.arc : c.control }} />
                        {i < steps.length - 1 && <span style={{ position: "relative", flex: 1, width: 2, marginTop: 5, background: c.control }}><motion.span initial={false} animate={{ scaleY: past ? 1 : 0 }} transition={{ duration: 0.4, ease }} style={{ position: "absolute", inset: 0, background: c.good, transformOrigin: "top" }} /></span>}
                    </div>
                    <div style={{ opacity: past || now ? 1 : 0.55, transition: "opacity .3s" }}><div style={strong}>{s.label}</div><div style={small}>{s.note}</div></div>
                </div>) })}
        </div>
    )
}
addPropertyControls(BranchStory, D({ title: S("Title", "Fix slow search"), pace: N("Pace", 1.1, 0.3, 5, 0.1, "s"), steps: L("Steps", { label: S("Label", "Step"), note: S("Note", "") }, [{ label: "Report opened", note: "Search takes four seconds" }, { label: "Branch started", note: "search-index" }, { label: "Tests passed", note: "212 of 212" }, { label: "Review approved", note: "By Tomas" }, { label: "Released", note: "Search takes 90 ms" }]) }, { title: "Heading above the story.", pace: "Seconds for each step.", steps: "What happened, in order." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function ImageMaker(props: any) {
    const { prompt, image, seconds, style } = props
    const still = useStill()
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.4 })
    const [pct, setPct] = React.useState(still ? 58 : 0)
    const [run, setRun] = React.useState(0)
    React.useEffect(() => { if (still) { setPct(58); return } if (!inView) return; const a = animate(0, 100, { duration: seconds, ease: "linear", onUpdate: setPct }); return () => a.stop() }, [still, inView, run, seconds])
    const cols = 12, rows = 8, ready = pct >= 100
    const art = image?.src ? "center / cover url(" + image.src + ")" : "radial-gradient(60% 70% at 72% 28%, #F6E9D8 0%, #E8A98C 22%, transparent 48%), linear-gradient(180deg, #24435A 0%, #5E8FA8 46%, #1C3A38 47%, #0F2322 100%)"
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 12 }}>
            <div role="img" aria-label={prompt} style={{ position: "relative", aspectRatio: "3 / 2", borderRadius: 0, overflow: "hidden", background: art }}>
                <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "repeat(" + cols + ", 1fr)", gridTemplateRows: "repeat(" + rows + ", 1fr)" }}>
                    {Array.from({ length: cols * rows }, (_, i) => { const x = i % cols, y = Math.floor(i / cols); const turn = ((x * 5 + y * 7) % 13) / 13 * 34 + (x + y) / (cols + rows) * 62; const open = pct > turn; return <span key={i} style={{ background: (x + y) % 2 ? c.raised : c.control, transform: open ? "scale(0)" : "scale(1.02)", transition: "transform .45s cubic-bezier(.2,.8,.2,1)" }} /> })}
                </div>
            </div>
            <div style={{ ...between, padding: "12px 4px 2px" }}><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{prompt}</span>{ready ? <button type="button" onClick={() => setRun(run + 1)} style={{ ...bare, color: c.arc, whiteSpace: "nowrap" }}>Draw again</button> : <span style={{ ...small, ...num }}>{Math.round(pct)}%</span>}</div>
        </div>
    )
}
addPropertyControls(ImageMaker, D({ prompt: S("Prompt", "A lake at first light"), image: { type: "responsiveimage", title: "Image" } as any, seconds: N("Seconds", 4, 1, 20, 0.5) }, { prompt: "What the picture was asked to be.", image: "Picture shown at the end. Leave empty for the drawn sample.", seconds: "How long the making takes in the demo." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function RevealCard(props: any) {
    const { prompt, prize, note, action, style } = props
    const [open, setOpen] = React.useState(false)
    return (
        <div style={{ ...style, ...card, padding: 12 }}>
            <div style={{ position: "relative", height: 190, borderRadius: 0, overflow: "hidden", background: c.wash, color: c.arc }}>
                <div aria-live="polite" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, visibility: open ? "visible" : "hidden" }}><span style={{ fontSize: 44, lineHeight: 1, fontWeight: 400, letterSpacing: "-0.04em" }}>{prize}</span><span>{note}</span></div>
                <div aria-hidden style={{ position: "absolute", inset: 0, display: "flex" }}>{Array.from({ length: 9 }, (_, i) => <motion.span key={i} initial={false} animate={{ scaleY: open ? 0 : 1 }} transition={{ duration: 0.55, delay: open ? Math.abs(4 - i) * 0.05 : 0, ease }} style={{ flex: 1, background: i % 2 ? c.raised : c.control, transformOrigin: i % 2 ? "top" : "bottom" }} />)}</div>
            </div>
            <div style={{ ...between, padding: "12px 4px 2px" }}><span style={{ color: c.soft }}>{open ? "It is yours" : prompt}</span><button type="button" onClick={() => setOpen(!open)} style={button(open ? "quiet" : "main")}>{open ? "Close" : action}</button></div>
        </div>
    )
}
addPropertyControls(RevealCard, D({ prompt: S("Prompt", "Something is behind here"), prize: S("Prize", "20% off"), note: S("Note", "Your next order"), action: S("Button", "Open it") }, { prompt: "Text on the closed side.", prize: "What is inside.", note: "Small line under the prize.", action: "Text of the button." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function SlideToConfirm(props: any) {
    const { amount, person, reason, label, onConfirm, style } = props
    const track = React.useRef<HTMLDivElement>(null)
    const x = useMotionValue(0)
    const fade = useTransform(x, [0, 120], [1, 0])
    const [sent, setSent] = React.useState(false)
    const room = () => Math.max(1, (track.current?.offsetWidth || 300) - 52)
    const finish = () => { animate(x, room(), { duration: 0.2 }); setSent(true); onConfirm?.() }
    const reset = () => { setSent(false); animate(x, 0, { duration: 0.35, ease }) }
    return (
        <div style={{ ...style, ...card, padding: 20 }}>
            <div style={{ color: c.soft }}>{sent ? "Sent to " : "Send to "}{person}</div>
            <div style={{ fontSize: 40, lineHeight: "1.2em", fontWeight: 400, letterSpacing: "-0.04em", ...num }}>{amount}</div>
            <div style={{ ...small, marginBottom: 20 }}>{reason}</div>
            <div ref={track} style={{ position: "relative", height: 52, borderRadius: 0, background: sent ? c.good : c.control, transition: "background .3s", overflow: "hidden" }}>
                <motion.span aria-hidden={sent} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: c.soft, opacity: sent ? 0 : fade }}>{label}</motion.span>
                {sent && <span role="status" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: c.ink, fontWeight: 400 }}>Done</span>}
                <motion.button type="button" aria-label={sent ? "Undo" : label} drag={sent ? false : "x"} dragConstraints={track} dragElastic={0} dragMomentum={false} onDragEnd={() => (x.get() > room() * 0.8 ? finish() : animate(x, 0, { duration: 0.3, ease }))} onKeyDown={(e: any) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sent ? reset() : finish() } }} style={{ ...bare, position: "absolute", left: 4, top: 4, width: 44, height: 44, borderRadius: 0, background: c.text, color: c.ink, display: "grid", placeItems: "center", cursor: sent ? "default" : "grab", touchAction: "pan-y", x }}><Icon name={sent ? "check" : "right"} size={18} /></motion.button>
            </div>
            <div style={{ minHeight: 24, marginTop: 10 }}>{sent ? <button type="button" onClick={reset} style={{ ...bare, color: c.soft }}>Undo</button> : <span style={small}>Slide, or press Enter</span>}</div>
        </div>
    )
}
addPropertyControls(SlideToConfirm, D({ amount: S("Amount", "$84.00"), person: S("Person", "Marta Lind"), reason: S("Reason", "Train tickets"), label: S("Label", "Slide to send"), onConfirm: { type: "eventhandler" } as any }, { amount: "Amount to send.", person: "Who gets it.", reason: "What it is for.", label: "Text on the track.", onConfirm: "Runs when the handle reaches the end." }))
