import * as React from "react"
import { addPropertyControls } from "framer"
import { motion } from "framer-motion"
import { c, card, type, row, between, strong, small, num, bare, button, Icon, useStill, series, S, N, L, useReveal, rise, enter, useTween, wipe, D } from "./Kit.tsx"

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function TopicTabs(props: any) {
    const { items = [], style } = props
    const [on, setOn] = React.useState(0)
    const box = React.useRef<HTMLDivElement>(null)
    const [bar, setBar] = React.useState({ x: 0, w: 0 })
    React.useEffect(() => {
        const root = box.current
        if (!root) return
        const fit = () => { const b = root.querySelectorAll("button")[on]; if (b) setBar({ x: b.offsetLeft, w: b.offsetWidth }) }
        fit()
        if (typeof ResizeObserver === "undefined") return
        const ro = new ResizeObserver(fit)
        ro.observe(root)
        return () => ro.disconnect()
    }, [on, items])
    const list = items.map((i: any) => i.label)
    return <div ref={box} role="group" aria-label="Topics" style={{ ...style, ...type, position: "relative", width: "100%", display: "flex", gap: 22, overflowX: "auto", borderBottom: "1px solid " + c.line, scrollbarWidth: "none" }}>{list.map((t: string, i: number) => <button key={i} type="button" aria-pressed={i === on} onClick={() => setOn(i)} style={{ ...bare, height: 44, whiteSpace: "nowrap", flex: "none", transition: "color .2s cubic-bezier(.2,.8,.2,1)", color: i === on ? c.text : c.soft, fontWeight: 400 }}>{t}</button>)}<span aria-hidden style={{ position: "absolute", left: 0, bottom: 0, height: 2, width: bar.w, background: c.arc, transform: "translateX(" + bar.x + "px)", transition: "transform .3s cubic-bezier(.2,.8,.2,1), width .3s cubic-bezier(.2,.8,.2,1)" }} /></div>
}
addPropertyControls(TopicTabs, D({ items: L("Items", { label: S("Label", "Topic") }, ["For you", "Weather", "Science", "Film", "Travel", "Food", "Space"].map((label) => ({ label }))) }, { items: "Names of the tabs." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function QuestionMarket(props: any) {
    const [ref, shown] = useReveal()
    const { question, closes, volume, options = [], style } = props
    const [pick, setPick] = React.useState<number | null>(null)
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 20 }}><div style={{ ...strong, fontSize: 18, lineHeight: "1.35em", marginBottom: 16 }}>{question}</div>
            <div style={{ display: "grid", gap: 8 }}>{options.map((o: any, i: number) => <button key={i} type="button" aria-pressed={pick === i} onClick={() => setPick(pick === i ? null : i)} style={{ ...bare, ...between, position: "relative", height: 46, padding: "0 14px", borderRadius: 0, overflow: "hidden", background: c.raised, outline: pick === i ? "1px solid " + c.arc : "none", outlineOffset: -1 }}><span aria-hidden style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: shown ? o.chance + "%" : "0%", transition: "width .7s cubic-bezier(.2,.8,.2,1) " + i * 90 + "ms, background-color .2s", background: pick === i ? "color-mix(in srgb, " + c.arc + " 26%, transparent)" : c.control }} /><span style={{ position: "relative" }}>{o.name}</span><span style={{ ...num, ...strong, position: "relative" }}>{o.chance}%</span></button>)}</div>
            <div style={{ ...between, ...small, marginTop: 16 }}><span>{pick === null ? volume : "You picked " + options[pick].name}</span><span>{closes}</span></div>
        </div>
    )
}
addPropertyControls(QuestionMarket, D({ question: S("Question", "When will the river ferry reopen?", true), closes: S("Closes", "Closes June 30"), volume: S("Votes", "3,180 forecasts"), options: L("Options", { name: S("Name", "Option"), chance: N("Chance", 50, 0, 100, 1, "%") }, [{ name: "Before July", chance: 58 }, { name: "In July", chance: 27 }, { name: "Later", chance: 15 }]) }, { question: "What people are guessing.", closes: "When it ends.", volume: "How much has been put in.", options: "Answers and their chance in percent." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function PriceTape(props: any) {
    const { items = [], seconds, style } = props
    const still = useStill()
    const [pause, setPause] = React.useState(false)
    const set = (hidden: boolean) => <div aria-hidden={hidden} style={{ display: "flex", flex: "none" }}>{items.map((i: any, k: number) => <span key={k} style={{ ...row, height: 48, padding: "0 20px", borderRight: "1px solid " + c.line, whiteSpace: "nowrap" }}><span style={{ color: c.soft }}>{i.name}</span><span style={num}>{i.value}</span><span style={{ ...num, color: i.change < 0 ? c.bad : c.good }}>{i.change < 0 ? "" : "+"}{i.change}%</span></span>)}</div>
    return <div onPointerEnter={() => setPause(true)} onPointerLeave={() => setPause(false)} style={{ ...style, ...card, borderRadius: 0 }}><style>{"@keyframes kit-tape{to{transform:translateX(-50%)}}"}</style><div style={{ display: "flex", width: "max-content", animation: still ? "none" : "kit-tape " + seconds + "s linear infinite", animationPlayState: pause ? "paused" : "running" }}>{set(false)}{set(true)}</div></div>
}
addPropertyControls(PriceTape, D({ seconds: N("Seconds", 28, 5, 120), items: L("Items", { name: S("Name", "Name"), value: S("Value", "0"), change: N("Change", 1, -100, 100, 0.1) }, [{ name: "Oats", value: "3.82", change: 1.1 }, { name: "Silver", value: "31.04", change: -0.6 }, { name: "Timber", value: "562.00", change: 2.3 }, { name: "Sugar", value: "0.21", change: 0.4 }, { name: "Nickel", value: "15.90", change: -1.8 }, { name: "Honey", value: "7.45", change: 0.9 }]) }, { seconds: "Time for one full pass.", items: "Names, prices and changes." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function DepthChart(props: any) {
    const [ref, shown] = useReveal()
    const { title, middle, spread, seed, style } = props
    const [at, setAt] = React.useState<number | null>(null)
    const n = 24
    const build = (s: number) => { let t = 0; return series(s, n, 20, 18).map((v) => (t += v)) }
    const buy = React.useMemo(() => build(seed), [seed]), sell = React.useMemo(() => build(seed + 3), [seed])
    const max = Math.max(buy[n - 1], sell[n - 1]), y = (v: number) => 170 - (v / max) * 155
    const stairs = (list: number[], left: boolean) => { let d = "M200 170"; list.forEach((v, i) => { const x0 = 200 + (left ? -1 : 1) * (4 + i * 8), x1 = 200 + (left ? -1 : 1) * (4 + (i + 1) * 8); d += " L" + x0 + " " + y(v).toFixed(1) + " L" + x1 + " " + y(v).toFixed(1) }); return d }
    const left = at !== null && at < 200, k = at === null ? 0 : Math.max(0, Math.min(n - 1, Math.floor((Math.abs(at - 200) - 4) / 8)))
    return (
        <div ref={ref} style={{ ...style, ...card, paddingTop: 20 }}><div style={{ ...between, padding: "0 20px 12px" }}><span style={strong}>{title}</span><span style={{ ...num, color: at === null ? c.soft : left ? c.good : c.bad }}>{at === null ? "Middle " + middle.toFixed(2) : Math.round((left ? buy : sell)[k]).toLocaleString("en-US") + " at " + (middle + (left ? -1 : 1) * spread * (k + 1)).toFixed(2)}</span></div>
            <svg role="img" aria-label={title} viewBox="0 0 400 170" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 180, ...wipe(shown, true) }} onPointerLeave={() => setAt(null)} onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); setAt(((e.clientX - b.left) / b.width) * 400) }}>{[[buy, true, c.good], [sell, false, c.bad]].map(([l, side, col]: any, i) => <g key={i}><path d={stairs(l, side) + (side ? " L4 170 Z" : " L396 170 Z")} fill={col} opacity={0.14} /><path d={stairs(l, side)} fill="none" stroke={col} strokeWidth={1.5} vectorEffect="non-scaling-stroke" /></g>)}{at !== null && <line x1={at} x2={at} y1={0} y2={170} stroke={c.strong} vectorEffect="non-scaling-stroke" />}</svg>
        </div>
    )
}
addPropertyControls(DepthChart, D({ title: S("Title", "Orders waiting"), middle: N("Price", 18.42, 0, 100000, 0.01), spread: N("Step", 0.05, 0.01, 100, 0.01), seed: N("Pattern", 14, 1, 990) }, { title: "Heading above the chart.", middle: "Price in the center.", spread: "Gap between buyers and sellers.", seed: "Any number. Changes the sample shape." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function RisingTopics(props: any) {
    const [ref, shown] = useReveal()
    const { title, items = [], style } = props
    const [follow, setFollow] = React.useState<number[]>([])
    return (
        <div ref={ref} style={{ ...style, ...card, padding: "18px 20px 10px" }}><div style={{ ...strong, marginBottom: 6 }}>{title}</div>{items.map((i: any, k: number) => { const s = series(k * 3 + 5, 9, 20 + k * 2, 12), m = Math.max(...s), on = follow.includes(k); return <div key={k} className="kit-row" style={{ ...row, height: 56, gap: 14, borderTop: k ? "1px solid " + c.line : 0, ...rise(k, shown) }}><span style={{ flex: 1, minWidth: 0 }}><span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{i.name}</span><span style={small}>{i.note}</span></span><span aria-hidden style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 22 }}>{s.map((v, j) => <span key={j} style={{ width: 4, height: shown ? Math.max(3, (v / m) * 22) : 3, transition: "height .5s cubic-bezier(.2,.8,.2,1) " + (k * 60 + j * 30) + "ms", borderRadius: 0, background: j > 6 ? c.arc : c.control }} />)}</span><button type="button" aria-pressed={on} onClick={() => setFollow(on ? follow.filter((f) => f !== k) : [...follow, k])} style={{ ...bare, minHeight: 32, width: 62, textAlign: "right", color: on ? c.arc : c.soft }}>{on ? "Following" : "Follow"}</button></div> })}</div>
    )
}
addPropertyControls(RisingTopics, D({ title: S("Title", "People are asking about"), items: L("Items", { name: S("Name", "Topic"), note: S("Note", "") }, [{ name: "Night trains", note: "840 new questions" }, { name: "Home batteries", note: "615 new questions" }, { name: "Sea temperature", note: "402 new questions" }, { name: "Paper maps", note: "188 new questions" }]) }, { title: "Heading above the list.", items: "Topics with a short note." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function QuickPoll(props: any) {
    const { question, yes, votes, first, second, style } = props
    const [pick, setPick] = React.useState<"a" | "b" | null>(null)
    const a = Math.round(((yes / 100) * votes + (pick === "a" ? 1 : 0)) / (votes + (pick ? 1 : 0)) * 100)
    const side = (key: "a" | "b", label: string, v: number) => <button type="button" aria-pressed={pick === key} onClick={() => setPick(pick === key ? null : key)} style={{ ...button(pick === key ? "accent" : "quiet"), flex: pick ? Math.max(28, v) : 50, minWidth: 0, justifyContent: "space-between", transition: "flex .4s cubic-bezier(.2,.8,.2,1)" }}><span>{label}</span>{pick && <span style={num}>{v}%</span>}</button>
    return <div style={{ ...style, ...card, padding: 18 }}><div style={{ ...strong, marginBottom: 14 }}>{question}</div><div style={{ display: "flex", gap: 6 }}>{side("a", first, a)}{side("b", second, 100 - a)}</div><div style={{ ...small, marginTop: 12 }}>{(votes + (pick ? 1 : 0)).toLocaleString("en-US")} votes</div></div>
}
addPropertyControls(QuickPoll, D({ question: S("Question", "Will it snow this weekend?"), first: S("First", "Yes"), second: S("Second", "No"), yes: N("First Share", 64, 0, 100, 1, "%"), votes: N("Votes", 1284, 1, 10000000) }, { question: "What you ask.", first: "First answer.", second: "Second answer.", yes: "Share of the first answer before anyone votes, in percent.", votes: "Votes counted before anyone votes." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function FixtureCard(props: any) {
    const [ref, shown] = useReveal()
    const { league, time, home, away, homeForm, awayForm, homeOdds, drawOdds, awayOdds, style } = props
    const [pick, setPick] = React.useState(-1)
    const team = (n: string, form: string, right: boolean) => <div style={{ flex: 1, minWidth: 0, textAlign: right ? "right" : "left" }}><div style={{ ...strong, fontSize: 20, lineHeight: "1.25em", letterSpacing: "-0.02em" }}>{n}</div><div aria-label={"Recent results " + form} style={{ display: "flex", gap: 4, marginTop: 10, justifyContent: right ? "flex-end" : "flex-start" }}>{form.split("").map((f, i) => <span aria-hidden key={i} style={{ width: 20, height: 20, borderRadius: 0, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 400, background: f === "W" ? c.good : f === "L" ? c.bad : c.control, color: f === "D" ? c.text : c.ink, ...rise(i, shown) }}>{f}</span>)}</div></div>
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 20 }}><div style={{ ...between, ...small, marginBottom: 20 }}><span>{league}</span><span>{time}</span></div><div style={{ display: "flex", gap: 16 }}>{team(home, homeForm, false)}<span style={{ color: c.dim, paddingTop: 4 }}>v</span>{team(away, awayForm, true)}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 22 }}>{[["Home", homeOdds], ["Draw", drawOdds], ["Away", awayOdds]].map(([l, v]: any, i) => <button key={l} type="button" aria-pressed={pick === i} onClick={() => setPick(pick === i ? -1 : i)} style={{ ...button(pick === i ? "accent" : "quiet"), flex: 1, minWidth: 0, flexWrap: "wrap", justifyContent: "space-between", alignContent: "center", height: "auto", minHeight: 44, gap: "0 6px", padding: "6px 12px" }}><span>{l}</span><span style={num}>{v}%</span></button>)}</div>
        </div>
    )
}
addPropertyControls(FixtureCard, D({ league: S("League", "Coast League"), time: S("Time", "Saturday, 15:00"), home: S("Home", "Port Alder"), away: S("Away", "Kestrel Bay"), homeForm: S("Home Form", "WWDLW"), awayForm: S("Away Form", "LDWWL"), homeOdds: N("Home Chance", 46, 0, 100), drawOdds: N("Draw Chance", 29, 0, 100), awayOdds: N("Away Chance", 25, 0, 100) }, { league: "Name of the league.", time: "When it starts.", home: "Home team.", away: "Away team.", homeForm: "Last results at home, such as WWDLW.", awayForm: "Last results away.", homeOdds: "Number for a home win.", drawOdds: "Number for a draw.", awayOdds: "Number for an away win." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function OrderTicket(props: any) {
    const { item, price, money, style } = props
    const [side, setSide] = React.useState<"buy" | "sell">("buy")
    const [n, setN] = React.useState(10)
    const [sent, setSent] = React.useState(false)
    const cost = n * price, over = side === "buy" && cost > money
    const show = useTween(cost, 240)
    const cash = (v: number) => "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    React.useEffect(() => setSent(false), [side, n])
    return (
        <div style={{ ...style, ...card, padding: 18 }}><div style={{ ...between, marginBottom: 16 }}><span style={strong}>{item}</span><span style={{ ...num, color: c.soft }}>{cash(price)}</span></div>
            <div style={{ position: "relative", display: "flex", gap: 4, padding: 4, borderRadius: 0, background: c.page, marginBottom: 14 }}><span aria-hidden style={{ position: "absolute", top: 4, bottom: 4, left: 4, width: "calc((100% - 12px) / 2)", boxSizing: "border-box", background: c.control, border: "1px solid " + c.strong, transform: side === "sell" ? "translateX(calc(100% + 4px))" : "none", transition: "transform .26s cubic-bezier(.2,.8,.2,1)" }} />{(["buy", "sell"] as const).map((s) => <button key={s} type="button" aria-pressed={side === s} onClick={() => setSide(s)} style={{ ...button("quiet"), position: "relative", flex: 1, height: 36, borderRadius: 0, borderColor: "transparent", color: side === s ? c.text : c.dim }}>{s === "buy" ? "Buy" : "Sell"}</button>)}</div>
            <div style={{ ...between, padding: 6, borderRadius: 0, background: c.raised }}><button type="button" aria-label="Less" onClick={() => setN(Math.max(1, n - 1))} style={{ ...button("quiet"), width: 40, padding: 0 }}><span aria-hidden style={{ width: 10, height: 1.5, background: "currentColor" }} /></button><input aria-label="Amount" inputMode="numeric" value={n} onChange={(e) => setN(Math.max(0, parseInt(e.target.value.replace(/\D/g, "") || "0")))} style={{ ...type, ...num, width: 90, textAlign: "center", fontSize: 24, fontWeight: 400, border: 0, background: "transparent", color: c.text }} /><button type="button" aria-label="More" onClick={() => setN(n + 1)} style={{ ...button("quiet"), width: 40, padding: 0 }}><Icon name="plus" /></button></div>
            <div style={{ ...between, padding: "16px 2px" }}><span style={{ color: c.soft }}>{side === "buy" ? "You pay" : "You receive"}</span><span style={{ ...num, ...strong }}>{cash(show)}</span></div>
            <button type="button" disabled={over || !n} onClick={() => setSent(true)} style={{ ...button("main"), width: "100%", height: 44, opacity: over || !n ? 0.5 : 1, cursor: over || !n ? "not-allowed" : "pointer" }}><span key={sent ? "sent" : side} style={{ ...enter, display: "block" }}>{sent ? "Order placed" : side === "buy" ? "Buy " + n : "Sell " + n}</span></button><div role="status" style={{ ...small, minHeight: 20, marginTop: 8, color: over ? c.bad : c.dim }}>{over ? "That is more than your balance." : "Balance " + cash(money)}</div>
        </div>
    )
}
addPropertyControls(OrderTicket, D({ item: S("Item", "Solar Fund"), price: N("Price", 48.2, 0.01, 1000000, 0.01), money: N("Balance", 900, 0, 100000000) }, { item: "What is being traded.", price: "Price of one.", money: "How much the person has." }))
