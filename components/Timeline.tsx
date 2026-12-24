import * as React from "react"
import { addPropertyControls } from "framer"
import { c, card, type, row, between, strong, small, num, bare, button, Icon, useStill, enter, feel, S, N, L, E, D } from "./Kit.tsx"

// Parts that move with GSAP. The library is loaded only when one of these scrolls into view.

// Framer cannot bundle libraries that load on demand, so they come from jsDelivr with a fixed version.
const fromCdn = (path: string): Promise<any> => import(/* webpackIgnore: true */ /* @vite-ignore */ "https://cdn.jsdelivr.net/npm/" + path)

// Runs `play` once the element is seen, with GSAP and the plugins it asked for. Skipped for reduced motion.
function useGsap(plugins: string[], play: (gsap: any, plugin: any, el: any) => void | (() => void), deps: any[]) {
    const ref = React.useRef<any>(null)
    const still = useStill()
    const [ready, setReady] = React.useState(false)
    React.useEffect(() => {
        const el = ref.current
        if (!el) return
        if (still || typeof IntersectionObserver === "undefined") { setReady(true); return }
        let dead = false, ctx: any, undo: any
        const io = new IntersectionObserver(async (e) => {
            if (!e[0].isIntersecting) return
            io.disconnect()
            try {
                const load: Record<string, () => Promise<any>> = {
                    SplitText: () => fromCdn("gsap@3.15.1/SplitText.js"), Flip: () => fromCdn("gsap@3.15.1/Flip.js"), DrawSVGPlugin: () => fromCdn("gsap@3.15.1/DrawSVGPlugin.js"), MotionPathPlugin: () => fromCdn("gsap@3.15.1/MotionPathPlugin.js"),
                    MorphSVGPlugin: () => fromCdn("gsap@3.15.1/MorphSVGPlugin.js"), Draggable: () => fromCdn("gsap@3.15.1/Draggable.js"), InertiaPlugin: () => fromCdn("gsap@3.15.1/InertiaPlugin.js"),
                }
                const [core, ...mods] = await Promise.all([fromCdn("gsap@3.15.1/index.js"), ...plugins.map((p) => load[p]())])
                if (plugins.includes("SplitText")) await document.fonts?.ready
                if (dead) return
                const gsap = core.gsap || core.default, plugin: any = {}
                plugins.forEach((p, i) => { plugin[p] = mods[i][p] || mods[i].default; gsap.registerPlugin(plugin[p]) })
                ctx = gsap.context(() => { undo = play(gsap, plugin, el) }, el)
            } catch (err) { console.warn("GSAP did not load", err) }
            if (!dead) setReady(true)
        }, { threshold: 0.2 })
        io.observe(el)
        return () => { dead = true; io.disconnect(); undo?.(); ctx?.revert() }
    }, [still, ...deps])
    return { ref, still, ready }
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function SplitHeadline(props: any) {
    const { text, by, tag, size, replay, style } = props
    const [run, setRun] = React.useState(0)
    const { ref, ready } = useGsap(["SplitText"], (gsap, { SplitText }, el) => {
        const line = el.querySelector("[data-line]")
        const split = SplitText.create(line, { type: by === "Letters" ? "words,chars" : by === "Words" ? "words" : "lines", mask: by === "Letters" ? "words" : by === "Words" ? "words" : "lines" })
        split.masks?.forEach((m: HTMLElement) => { m.style.paddingBottom = "0.16em"; m.style.marginBottom = "-0.16em" })
        const bits = by === "Letters" ? split.chars : by === "Words" ? split.words : split.lines
        gsap.from(bits, { yPercent: 115, rotate: by === "Lines" ? 2 : 7, transformOrigin: "0% 100%", duration: 0.95, ease: "expo.out", stagger: by === "Letters" ? 0.022 : by === "Words" ? 0.07 : 0.12 })
        gsap.fromTo(el.querySelector("[data-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.inOut" })
        return () => split.revert()
    }, [text, by, tag, run])
    const Tag = tag as any
    return (
        <div ref={ref} style={{ ...style, ...type, width: "100%", color: c.text }}>
            <Tag key={text + by} data-line style={{ margin: 0, fontWeight: 400, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.035em", textWrap: "balance", visibility: ready ? "visible" : "hidden" }}>{text}</Tag>
            <span data-bar aria-hidden style={{ display: "block", height: 2, marginTop: 20, background: c.arc, transformOrigin: "0 50%" }} />
            {replay && <button type="button" onClick={() => setRun(run + 1)} style={{ ...bare, ...row, gap: 8, minHeight: 40, marginTop: 8, color: c.dim }}><Icon name="again" />Replay</button>}
        </div>
    )
}
addPropertyControls(SplitHeadline, D({ text: S("Text", "Nobody ships at noon. The good commits land after three.", true), by: E("Split by", ["Letters", "Words", "Lines"], ["Letters", "Words", "Lines"], "Letters"), tag: E("Tag", ["h1", "h2", "h3", "p"], ["h1", "h2", "h3", "p"], "p"), size: N("Size", 40, 16, 160), replay: { type: "boolean" as any, title: "Replay", defaultValue: true } }, { text: "The headline.", by: "What moves: letters, words or whole lines.", tag: "Heading level for search engines and screen readers. Use h1 once per page.", size: "Size of the text in pixels.", replay: "Shows a button that plays it again." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function FilterGrid(props: any) {
    const { items = [], style } = props
    const [group, setGroup] = React.useState("All")
    const tools = React.useRef<any>(null), before = React.useRef<any>(null)
    const { ref } = useGsap(["Flip"], (gsap, { Flip }) => { tools.current = { gsap, Flip }; return () => { tools.current = null } }, [])
    const groups: string[] = ["All", ...Array.from(new Set<string>(items.map((i: any) => i.group)))]
    const pick = (g: string) => {
        if (g === group) return
        const grid = ref.current?.querySelector("[data-grid]") as HTMLElement | null
        if (grid) { grid.style.minHeight = Math.max(grid.offsetHeight, parseFloat(grid.style.minHeight) || 0) + "px"; if (tools.current) before.current = tools.current.Flip.getState(grid.children, { props: "opacity" }) }
        setGroup(g)
    }
    React.useEffect(() => {
        if (!before.current || !tools.current) return
        const { gsap, Flip } = tools.current
        const move = Flip.from(before.current, { duration: 0.65, ease: "expo.out", stagger: 0.02, absoluteOnLeave: true, onEnter: (e: any) => gsap.fromTo(e, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5, ease: "expo.out" }), onLeave: (e: any) => gsap.to(e, { opacity: 0, scale: 0.85, duration: 0.22 }) })
        before.current = null
        return () => { move.progress(1) }
    }, [group])
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 16 }}>
            <div role="group" aria-label="Filter" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>{groups.map((g) => { const on = g === group, n = g === "All" ? items.length : items.filter((i: any) => i.group === g).length; return <button key={g} type="button" aria-pressed={on} onClick={() => pick(g)} style={{ ...button("quiet"), height: 32, padding: "0 12px", fontSize: 12, borderColor: on ? c.arc : c.line, background: on ? c.wash : "transparent", color: on ? c.arc : c.soft }}>{g}<span style={{ ...num, opacity: 0.7 }}>{n}</span></button> })}</div>
            <div data-grid style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(104px, 1fr))", gap: 8, alignContent: "start" }}>{items.map((i: any, k: number) => <div key={k} data-flip-id={"t" + k} style={{ display: group === "All" || group === i.group ? "flex" : "none", flexDirection: "column", justifyContent: "space-between", minHeight: 84, padding: 12, boxSizing: "border-box", background: c.raised, border: "1px solid " + c.line }}><span aria-hidden style={{ width: 10, height: 10, background: [c.arc, c.good, c.bad, c.soft][Math.max(0, groups.indexOf(i.group) - 1) % 4] }} /><span><span style={{ display: "block" }}>{i.label}</span><span style={small}>{i.group}</span></span></div>)}</div>
        </div>
    )
}
addPropertyControls(FilterGrid, D({ items: L("Items", { label: S("Label", "Item"), group: S("Group", "Group") }, [{ label: "Night bus", group: "City" }, { label: "Desk lamp", group: "Home" }, { label: "Cold noodles", group: "Food" }, { label: "Rooftop", group: "City" }, { label: "Kettle", group: "Home" }, { label: "Toast", group: "Food" }, { label: "Underpass", group: "City" }, { label: "Blanket", group: "Home" }, { label: "Cereal", group: "Food" }]) }, { items: "Tiles with a label and a group. Groups become the filter buttons." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function RouteLine(props: any) {
    const { title, stops = [], seconds, style } = props
    const [at, setAt] = React.useState(0), [on, setOn] = React.useState(false)
    const line = React.useRef<any>(null), lib = React.useRef<any>(null), run = React.useRef<any>(null), slider = React.useRef<HTMLInputElement>(null)
    const n = Math.max(2, stops.length), W = 600, H = 170
    const pts = React.useMemo(() => Array.from({ length: n }, (_, i) => [24 + (i / (n - 1)) * (W - 48), i === 0 ? H - 34 : i === n - 1 ? 34 : i % 2 ? 48 : H - 48]), [n])
    const d = pts.map(([x, y], i) => { if (!i) return "M" + x + " " + y; const [a, b] = pts[i - 1], m = (a + x) / 2; return "C" + m + " " + b + " " + m + " " + y + " " + x + " " + y }).join(" ")
    const { ref, still } = useGsap(["DrawSVGPlugin", "MotionPathPlugin"], (gsap, _p, el) => {
        const path = el.querySelector("[data-path]") as SVGPathElement, total = path.getTotalLength()
        const marks = pts.map(([x]) => { let lo = 0, hi = total; for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2; if (path.getPointAtLength(m).x < x) lo = m; else hi = m } return hi / total })
        const tl = gsap.timeline({ paused: true, defaults: { duration: seconds, ease: "none" }, onUpdate: () => { const p = tl.progress(); if (slider.current) slider.current.value = String(p * 100); setAt(marks.filter((m) => p >= m - 0.004).length - 1) } })
        tl.fromTo(path, { drawSVG: "0%" }, { drawSVG: "100%" }, 0).to(el.querySelector("[data-dot]"), { motionPath: { path, align: path, alignOrigin: [0.5, 0.5], autoRotate: true } }, 0)
        line.current = tl; lib.current = gsap
        setOn(true)
        run.current = gsap.to(tl, { progress: 1, duration: seconds, ease: "power2.inOut", onComplete: () => setOn(false) })
        return () => { run.current?.kill(); line.current = null }
    }, [d, seconds])
    const scrub = (v: number) => { run.current?.kill(); setOn(false); line.current?.progress(v / 100) }
    const play = () => {
        const tl = line.current
        if (!tl) return
        run.current?.kill()
        if (on) { setOn(false); return }
        const from = tl.progress() > 0.99 ? 0 : tl.progress()
        tl.progress(from)
        setOn(true)
        run.current = lib.current.to(tl, { progress: 1, duration: Math.max(0.4, seconds * (1 - from)), ease: from ? "power2.out" : "power2.inOut", onComplete: () => setOn(false) })
    }
    const last = still ? n - 1 : at
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
            <div style={{ ...between, minHeight: 24 }}><span style={strong}>{title}</span><span key={last} role="status" style={{ ...small, ...enter, color: last === n - 1 ? c.good : c.arc }}>{stops[last]?.note}</span></div>
            <svg aria-hidden viewBox={"0 0 " + W + " " + H} style={{ display: "block", width: "100%", margin: "10px 0", overflow: "visible" }}>
                <path d={d} fill="none" stroke={c.line} strokeWidth={2} strokeDasharray="4 6" />
                <path data-path d={d} fill="none" stroke={c.arc} strokeWidth={3} />
                {pts.map(([x, y], i) => <rect key={i} x={x - 7} y={y - 7} width={14} height={14} fill={i <= last ? c.arc : c.surface} stroke={i <= last ? c.arc : c.strong} strokeWidth={2} style={{ transformBox: "fill-box", transformOrigin: "center", transform: i === last ? "rotate(45deg) scale(1.15)" : "none", transition: "transform .4s cubic-bezier(.2,.8,.2,1), fill .2s, stroke .2s" }} />)}
                <path data-dot d="M0 -8L20 0L0 8Z" fill={c.text} style={{ visibility: still ? "hidden" : "visible" }} />
            </svg>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(" + n + ", minmax(0, 1fr))", gap: 8 }}>{stops.map((s: any, i: number) => <span key={i} style={{ fontSize: 13, textAlign: i === 0 ? "left" : i === n - 1 ? "right" : "center", color: i <= last ? c.text : c.dim, transition: "color .3s" }}>{s.name}</span>)}</div>
            {!still && <div style={{ ...row, marginTop: 14 }}><button type="button" aria-label={on ? "Pause" : "Play"} onClick={play} style={{ ...button("quiet"), width: 40, height: 40, padding: 0 }}><Icon name={on ? "stop" : "play"} /></button><input ref={slider} aria-label="Move along the route" type="range" min={0} max={100} step={0.1} defaultValue={0} onChange={(e) => scrub(Number(e.target.value))} style={{ flex: 1, minWidth: 0, height: 40, margin: 0, accentColor: c.arc } as React.CSSProperties} /></div>}
        </div>
    )
}
addPropertyControls(RouteLine, D({ title: S("Title", "Parcel 0317"), stops: L("Stops", { name: S("Name", "Stop"), note: S("Note", "On the way") }, [{ name: "Depot", note: "Left at 03:02" }, { name: "Bridge", note: "Crossed the river" }, { name: "Old town", note: "Two streets away" }, { name: "Your door", note: "Delivered" }]), seconds: N("Seconds", 4, 1, 20, 0.5) }, { title: "Name of the trip.", stops: "Stops with a name and a short note.", seconds: "Time for the full route." }))

// Four solid shapes on a 24 grid. GSAP turns one into the next.
const MORPHS = [
    { name: "Play", d: "M6 4L20 12L6 20Z" },
    { name: "Pause", d: "M6 4H10V20H6ZM14 4H18V20H14Z" },
    { name: "Stop", d: "M5 5H19V19H5Z" },
    { name: "Done", d: "M9.4 19L3 12.6L5.4 10.2L9.4 14.2L18.6 5L21 7.4Z" },
]

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function MorphIcon(props: any) {
    const { size, first, onStep, style } = props
    const [at, setAt] = React.useState(Math.max(0, MORPHS.findIndex((m) => m.name === first)))
    const start = React.useRef(at), tools = React.useRef<any>(null)
    const { ref, still } = useGsap(["MorphSVGPlugin"], (gsap) => { tools.current = gsap; return () => { tools.current = null } }, [])
    const next = () => {
        const n = (at + 1) % MORPHS.length, path = ref.current?.querySelector("path")
        setAt(n); onStep?.()
        if (!path) return
        if (still || !tools.current) { path.setAttribute("d", MORPHS[n].d); return }
        const gsap = tools.current
        gsap.to(path, { morphSVG: { shape: MORPHS[n].d, type: "rotational" }, duration: 0.55, ease: "expo.inOut", overwrite: true })
        gsap.fromTo(path.parentNode, { rotate: -14, scale: 0.86 }, { rotate: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, .55)", transformOrigin: "50% 50%" })
    }
    return (
        <div ref={ref} style={{ ...style, ...type, display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 12, color: c.text }}>
            <button type="button" aria-label={MORPHS[at].name} onClick={next} style={{ ...button("accent"), width: size, height: size, padding: 0 }}><svg aria-hidden width={size * 0.46} height={size * 0.46} viewBox="0 0 24 24" style={{ display: "block", overflow: "visible" }}><path d={MORPHS[start.current].d} fill="currentColor" /></svg></button>
            <span key={at} aria-hidden style={{ ...small, ...enter }}>{MORPHS[at].name}</span>
        </div>
    )
}
addPropertyControls(MorphIcon, D({ size: N("Size", 88, 40, 240), first: E("First", ["Play", "Pause", "Stop", "Done"], ["Play", "Pause", "Stop", "Done"], "Play"), onStep: { type: "eventhandler" as any } }, { size: "Width in pixels.", first: "Shape shown at the start.", onStep: "Runs on every click." }))

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function MagnetButton(props: any) {
    const { label, link, look, glow, reach, pull, onPress, style } = props
    const { ref } = useGsap([], (gsap, _p, el) => {
        if (!window.matchMedia("(hover: hover)").matches) return
        const btn = el.querySelector("[data-btn]"), txt = el.querySelector("[data-txt]"), o = { duration: 0.9, ease: "elastic.out(1, .45)" }
        const bx = gsap.quickTo(btn, "x", o), by = gsap.quickTo(btn, "y", o), tx = gsap.quickTo(txt, "x", o), ty = gsap.quickTo(txt, "y", o)
        const sx = gsap.quickTo(btn, "scaleX", { duration: 0.35, ease: "power3.out" }), sy = gsap.quickTo(btn, "scaleY", { duration: 0.35, ease: "power3.out" }), arrow = el.querySelector("[data-arrow]"), turn = gsap.quickTo(arrow, "rotation", { duration: 0.5, ease: "power3.out" })
        const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(), x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2), k = pull / 100; bx(x * k); by(y * k); tx(x * k * 0.45); ty(y * k * 0.45); const near = Math.max(0, 1 - Math.hypot(x / r.width, y / r.height) * 1.4); sx(1 + near * 0.05 + (Math.abs(x) / r.width) * k * 0.18); sy(1 + near * 0.05 - (Math.abs(x) / r.width) * k * 0.12); turn(Math.max(-35, Math.min(35, (y / r.height) * 90))); btn.style.setProperty("--mx", e.clientX - btn.getBoundingClientRect().left + "px"); btn.style.setProperty("--my", e.clientY - btn.getBoundingClientRect().top + "px"); btn.style.setProperty("--mo", "1") }
        const out = () => { bx(0); by(0); tx(0); ty(0); sx(1); sy(1); turn(0); btn.style.setProperty("--mo", "0") }
        el.addEventListener("pointermove", move); el.addEventListener("pointerleave", out)
        return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", out) }
    }, [pull, reach, look])
    const solid = look === "Solid", face: React.CSSProperties = { ...button(look === "Quiet" ? "quiet" : "accent"), ...(solid ? { background: c.arc, color: c.ink } : {}), position: "relative", overflow: "hidden", height: 52, padding: "0 26px", textDecoration: "none", transition: "none" }
    const inside = <><span aria-hidden style={{ position: "absolute", inset: 0, opacity: glow ? "var(--mo, 0)" : 0, transition: "opacity .3s", background: "radial-gradient(90px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, " + (solid ? c.text : c.arc) + " " + (solid ? 70 : 38) + "%, transparent), transparent)" } as React.CSSProperties} /><span data-txt style={{ ...row, position: "relative" }}>{label}<span data-arrow style={{ display: "block" }}><Icon name="right" /></span></span></>
    return <div ref={ref} style={{ ...style, display: "inline-block", padding: reach }}>{link ? <a data-btn href={link} onClick={onPress} style={face}>{inside}</a> : <button data-btn type="button" onClick={onPress} style={face}>{inside}</button>}</div>
}
addPropertyControls(MagnetButton, D({ label: S("Label", "Stay up late"), link: { type: "link" as any, title: "Link" }, look: E("Style", ["Outlined", "Solid", "Quiet"], ["Outlined", "Solid", "Quiet"], "Outlined"), glow: { type: "boolean" as any, title: "Glow", defaultValue: true }, reach: N("Reach", 40, 0, 120), pull: N("Pull", 32, 0, 80, 1, "%"), onPress: { type: "eventhandler" as any } }, { label: "Text on the button.", link: "Where it leads. Leave empty for a plain button.", look: "Style of the button: outlined, solid or quiet.", glow: "Light that follows the pointer inside the button.", reach: "Space around the button that attracts it, in pixels.", pull: "How far it leans toward the pointer, in percent.", onPress: "Runs on click." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function DialKnob(props: any) {
    const { label, unit, low, high, step, start, style } = props
    const span = Math.max(step, high - low), count = Math.round(span / step), fit = (v: number) => Math.max(low, Math.min(high, low + Math.round((v - low) / step) * step))
    const [value, setValue] = React.useState(fit(start))
    const turn = (v: number) => ((v - low) / span) * 270 - 135
    const live = React.useRef(value), tools = React.useRef<any>(null)
    const { ref, still } = useGsap(["Draggable", "InertiaPlugin"], (gsap, { Draggable }, el) => {
        const knob = el.querySelector("[data-knob]"), read = (deg: number) => { const v = fit(low + ((deg + 135) / 270) * span); if (v !== live.current) { live.current = v; setValue(v); feel("tick") } }
        gsap.set(knob, { rotation: turn(live.current) })
        const drag = Draggable.create(knob, { type: "rotation", inertia: true, bounds: { minRotation: -135, maxRotation: 135 }, snap: (deg: number) => turn(fit(low + ((deg + 135) / 270) * span)), onDrag() { read(this.rotation) }, onThrowUpdate() { read(this.rotation) }, onPress() { knob.focus({ preventScroll: true }) } })[0]
        tools.current = { gsap, knob, drag }
        return () => { tools.current = null; drag.kill() }
    }, [low, high, step])
    const to = (v: number) => { const n = fit(v); if (n !== live.current) feel("tick"); live.current = n; setValue(n); const t = tools.current; if (t) t.gsap.to(t.knob, { rotation: turn(n), duration: 0.45, ease: "back.out(2.2)", overwrite: true, onComplete: () => t.drag.update() }) }
    const keys = (e: React.KeyboardEvent) => { const k: Record<string, number> = { ArrowUp: value + step, ArrowRight: value + step, ArrowDown: value - step, ArrowLeft: value - step, PageUp: value + step * 5, PageDown: value - step * 5, Home: low, End: high }; if (e.key in k) { e.preventDefault(); to(k[e.key]) } }
    const ticks = Math.min(54, count)
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 20, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ position: "relative", width: "100%", maxWidth: 220, aspectRatio: "1" }}>
                <svg aria-hidden viewBox="0 0 200 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>{Array.from({ length: ticks + 1 }, (_, i) => { const a = -135 + (i / ticks) * 270, on = a <= turn(value) + 0.5; return <line key={i} x1={100} x2={100} y1={4} y2={on ? 17 : 12} stroke={on ? c.arc : c.strong} strokeWidth={2.5} transform={"rotate(" + a.toFixed(2) + " 100 100)"} style={{ transition: "stroke .16s" }} /> })}</svg>
                <div data-knob role="slider" tabIndex={0} aria-label={label} aria-valuemin={low} aria-valuemax={high} aria-valuenow={value} aria-valuetext={value + " " + unit} onKeyDown={keys} className="kit-knob" style={{ position: "absolute", inset: "16%", borderRadius: "50%", background: c.control, border: "1px solid " + c.strong, cursor: "grab", touchAction: "none", transform: still ? "rotate(" + turn(value) + "deg)" : undefined }}><span aria-hidden style={{ position: "absolute", left: "50%", top: "7%", width: 4, height: "17%", marginLeft: -2, background: c.arc }} /></div>
                <div aria-hidden style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", pointerEvents: "none", textAlign: "center" }}><span><span style={{ ...num, display: "block", fontSize: 34, lineHeight: 1.1, letterSpacing: "-0.03em" }}>{+value.toFixed(2)}</span><span style={small}>{unit}</span></span></div>
            </div>
            <div style={{ color: c.soft, marginTop: 2 }}>{label}</div>
        </div>
    )
}
addPropertyControls(DialKnob, D({ label: S("Label", "Screen warmth"), unit: S("Unit", "percent"), low: N("Lowest", 0, -1000, 1000), high: N("Highest", 100, -1000, 1000), step: N("Step", 2, 0.1, 100, 0.1), start: N("Start", 64, -1000, 1000) }, { label: "What the knob changes.", unit: "Word under the number.", low: "Lowest value.", high: "Highest value.", step: "Size of one step.", start: "Value at the start." }))
