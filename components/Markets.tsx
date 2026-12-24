import * as React from "react"
import { addPropertyControls } from "framer"
import { c, card, type, row, between, strong, small, num, bare, button, Icon, series, path, S, N, L, useReveal, rise, enter, useTween, wipe, D } from "./Kit.tsx"

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function ConvertCard(props: any) {
    const { from, to, rate, amount, fee, action, style } = props
    const [text, setText] = React.useState(String(amount))
    const [flip, setFlip] = React.useState(false)
    React.useEffect(() => setText(String(amount)), [amount])
    const r = flip ? 1 / rate : rate
    const value = (parseFloat(text) || 0) * r * (1 - fee / 100)
    const show = useTween(value)
    const a = flip ? to : from, b = flip ? from : to
    const box: React.CSSProperties = { ...between, padding: "14px 16px", background: c.raised, borderRadius: 0 }
    const big: React.CSSProperties = { ...type, ...num, fontSize: 28, lineHeight: "1.3em", fontWeight: 400, letterSpacing: "-0.03em", color: c.text, minWidth: 0, width: "100%", border: 0, padding: 0, background: "transparent" }
    return (
        <div style={{ ...style, ...card, padding: 12 }}>
            <label style={box}><span style={{ flex: 1, minWidth: 0 }}><span style={small}>You pay</span><input inputMode="decimal" value={text} onChange={(e) => setText(e.target.value.replace(/[^0-9.]/g, ""))} style={big} /></span><span key={a} style={{ ...strong, ...enter }}>{a}</span></label>
            <div style={{ height: 6, position: "relative", zIndex: 1 }}><button type="button" aria-label="Switch direction" onClick={() => setFlip(!flip)} style={{ ...button("quiet"), position: "absolute", left: "50%", top: -17, marginLeft: -20, width: 40, padding: 0, border: "3px solid " + c.surface }}><span style={{ display: "block", transform: flip ? "rotate(180deg)" : "none", transition: "transform .36s cubic-bezier(.2,.8,.2,1)" }}><Icon name="swap" /></span></button></div>
            <div style={box}><span style={{ flex: 1, minWidth: 0 }}><span style={small}>You get</span><output style={{ ...big, display: "block" }}>{show.toLocaleString("en-US", { maximumFractionDigits: 2, minimumFractionDigits: 2 })}</output></span><span key={b} style={{ ...strong, ...enter }}>{b}</span></div>
            <div style={{ ...between, ...small, padding: "14px 4px" }}><span style={num}>1 {a} = {r.toFixed(4)} {b}</span><span>Fee {fee}%</span></div>
            <button type="button" style={{ ...button("main"), width: "100%", height: 44 }}>{action}</button>
        </div>
    )
}
addPropertyControls(ConvertCard, D({ from: S("From", "EUR"), to: S("To", "JPY"), rate: N("Rate", 162.4, 0.0001, 100000, 0.0001), amount: N("Amount", 250, 0, 1000000), fee: N("Fee", 0.4, 0, 20, 0.1, "%"), action: S("Button", "Convert") }, { from: "First currency or unit.", to: "Second currency or unit.", rate: "How much one of the first is worth in the second.", amount: "Amount filled in at the start.", fee: "Fee in percent.", action: "Text of the main button." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function PriceChart(props: any) {
    const [ref, shown] = useReveal()
    const { name, unit, seed, start, style } = props
    const [range, setRange] = React.useState(1)
    const [mode, setMode] = React.useState<"bars" | "line">("bars")
    const [hover, setHover] = React.useState<number | null>(null)
    const count = [16, 32, 48][range]
    const s = React.useMemo(() => series(seed, count + 1, start, start * 0.07), [seed, start, count])
    const W = 600, H = 220
    const data = Array.from({ length: count }, (_, i) => { const o = s[i], e = s[i + 1], w = Math.abs(o - e) * 0.6 + start * 0.008; return { o, e, hi: Math.max(o, e) + w, lo: Math.min(o, e) - w } })
    const hi = Math.max(...data.map((d) => d.hi)), lo = Math.min(...data.map((d) => d.lo)), y = (v: number) => 8 + ((hi - v) / (hi - lo)) * (H - 16)
    const at = data[hover ?? count - 1], move = ((at.e - data[0].o) / data[0].o) * 100, step = W / count
    const tab = (on: boolean): React.CSSProperties => ({ ...bare, height: 32, padding: "0 10px", borderRadius: 0, background: on ? c.control : "transparent", color: on ? c.text : c.dim })
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
            <div style={{ ...between, flexWrap: "wrap", marginBottom: 16 }}><div><div style={{ color: c.soft }}>{name}</div><div style={{ ...row, alignItems: "baseline" }}><span style={{ ...num, fontSize: 28, lineHeight: "1.3em", fontWeight: 400, letterSpacing: "-0.03em" }}>{at.e.toFixed(2)}</span><span style={small}>{unit}</span><span style={{ ...num, color: move < 0 ? c.bad : c.good }}>{move < 0 ? "" : "+"}{move.toFixed(1)}%</span></div></div>
                <div style={{ ...row, gap: 2 }}>{["1W", "1M", "3M"].map((t, i) => <button key={t} type="button" aria-pressed={i === range} onClick={() => { setRange(i); setHover(null) }} style={tab(i === range)}>{t}</button>)}<button type="button" onClick={() => setMode(mode === "bars" ? "line" : "bars")} style={{ ...tab(false), marginLeft: 6 }}>{mode === "bars" ? "Line" : "Bars"}</button></div></div>
            <svg key={range + mode} role="img" aria-label={name + " price chart"} viewBox={"0 0 " + W + " " + H} preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 220, animation: shown ? "kit-wipe .7s cubic-bezier(.2,.8,.2,1) both" : undefined, visibility: shown ? "visible" : "hidden" }} onPointerLeave={() => setHover(null)} onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); setHover(Math.max(0, Math.min(count - 1, Math.floor(((e.clientX - b.left) / b.width) * count)))) }}>
                {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={W} y1={H * g} y2={H * g} stroke={c.line} vectorEffect="non-scaling-stroke" />)}
                {mode === "line" ? <path d={path(data.map((d) => d.e), W, H, 10)} fill="none" stroke={c.arc} strokeWidth={2} vectorEffect="non-scaling-stroke" /> : data.map((d, i) => { const up = d.e >= d.o, x = i * step + step / 2; return <g key={i} opacity={hover === null || hover === i ? 1 : 0.45} style={{ transition: "opacity .16s" }}><line x1={x} x2={x} y1={y(d.hi)} y2={y(d.lo)} stroke={up ? c.arc : c.dim} vectorEffect="non-scaling-stroke" /><rect x={x - step * 0.3} width={step * 0.6} y={y(Math.max(d.o, d.e))} height={Math.max(2, Math.abs(y(d.o) - y(d.e)))} fill={up ? c.arc : c.dim} /></g> })}
                {hover !== null && <line x1={hover * step + step / 2} x2={hover * step + step / 2} y1={0} y2={H} stroke={c.strong} vectorEffect="non-scaling-stroke" />}
            </svg>
        </div>
    )
}
addPropertyControls(PriceChart, D({ name: S("Name", "Coffee, Arabica"), unit: S("Unit", "USD per kg"), seed: N("Pattern", 12, 1, 999), start: N("Start", 6.4, 0.1, 100000, 0.1) }, { name: "What the chart is about.", unit: "Sign in front of the price.", seed: "Any number. Changes the sample shape.", start: "Price at the start." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function BidLadder(props: any) {
    const [ref, shown] = useReveal()
    const { title, middle, step, seed, depth, style } = props
    const s = React.useMemo(() => series(seed, depth * 2, 60, 46), [seed, depth])
    const max = Math.max(...s)
    const cell = (v: number, i: number, buy: boolean) => <div key={i} className="kit-row" style={{ position: "relative", height: 30, display: "flex", alignItems: "center", justifyContent: "space-between", flexDirection: buy ? "row" : "row-reverse", padding: "0 10px", ...num }}><span aria-hidden style={{ position: "absolute", top: 3, bottom: 3, [buy ? "right" : "left"]: 0, width: shown ? (v / max) * 100 + "%" : "0%", background: buy ? c.good : c.bad, opacity: 0.16, borderRadius: 0, transition: "width .6s cubic-bezier(.2,.8,.2,1) " + i * 40 + "ms" } as any} /><span style={{ position: "relative", color: c.soft }}>{Math.round(v * 10).toLocaleString("en-US")}</span><span style={{ position: "relative", color: buy ? c.good : c.bad }}>{(middle + (buy ? -1 : 1) * step * (i + 1)).toFixed(2)}</span></div>
    return (
        <div ref={ref} style={{ ...style, ...card, padding: "18px 10px 10px" }}>
            <div style={{ ...between, padding: "0 10px 14px" }}><span style={strong}>{title}</span><span style={num}>{middle.toFixed(2)}</span></div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}><div><div style={{ ...between, ...small, padding: "0 10px 6px" }}><span>Amount</span><span>Buy</span></div>{s.slice(0, depth).map((v, i) => cell(v, i, true))}</div><div><div style={{ ...between, ...small, padding: "0 10px 6px" }}><span>Sell</span><span>Amount</span></div>{s.slice(depth).map((v, i) => cell(v, i, false))}</div></div>
        </div>
    )
}
addPropertyControls(BidLadder, D({ title: S("Title", "Open orders"), middle: N("Price", 18.42, 0, 100000, 0.01), step: N("Step", 0.02, 0.01, 100, 0.01), depth: N("Rows", 7, 3, 14), seed: N("Pattern", 5, 1, 999) }, { title: "Heading above the ladder.", middle: "Price in the center.", step: "Difference between two rows.", depth: "Rows on each side.", seed: "Any number. Changes the sample amounts." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function Watchlist(props: any) {
    const [ref, shown] = useReveal()
    const { items = [], placeholder, style } = props
    const [q, setQ] = React.useState("")
    const [by, setBy] = React.useState<"name" | "price" | "change">("change")
    const [saved, setSaved] = React.useState<string[]>([])
    const list = items.filter((i: any) => i.name.toLowerCase().includes(q.toLowerCase())).sort((a: any, b: any) => (by === "name" ? a.name.localeCompare(b.name) : b[by] - a[by]))
    const grid: React.CSSProperties = { display: "grid", gridTemplateColumns: "32px minmax(0,1fr) 84px 76px", alignItems: "center", padding: "0 14px" }
    const top = (key: any, label: string, right = false) => <button type="button" aria-pressed={by === key} onClick={() => setBy(key)} style={{ ...bare, fontSize: 13, height: 32, color: by === key ? c.text : c.dim, textAlign: right ? "right" : "left" }}>{label}</button>
    return (
        <div ref={ref} style={{ ...style, ...card, paddingBottom: 6 }}>
            <label style={{ ...row, padding: "0 16px", height: 48, borderBottom: "1px solid " + c.line, color: c.dim }}><Icon name="search" /><input value={q} onChange={(e) => setQ(e.target.value)} aria-label={placeholder} placeholder={placeholder} style={{ ...type, fontSize: 16, flex: 1, minWidth: 0, height: 40, border: 0, background: "transparent", color: c.text }} /></label>
            <div style={grid}><span />{top("name", "Name")}{top("price", "Price", true)}{top("change", "Today", true)}</div>
            {list.map((i: any, ix: number) => { const on = saved.includes(i.name); return <div key={i.name} className="kit-row" style={{ ...grid, height: 44, ...rise(ix, shown) }}><button type="button" aria-label={(on ? "Unsave " : "Save ") + i.name} aria-pressed={on} onClick={() => setSaved(on ? saved.filter((n) => n !== i.name) : [...saved, i.name])} style={{ ...bare, height: 32, color: on ? c.arc : c.dim }}><Icon name="star" /></button><span style={{ ...strong, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{i.name}</span><span style={{ ...num, textAlign: "right" }}>{i.price.toFixed(2)}</span><span style={{ ...num, textAlign: "right", color: i.change < 0 ? c.bad : c.good }}>{i.change < 0 ? "" : "+"}{i.change.toFixed(1)}%</span></div> })}
            {!list.length && <div style={{ padding: 16, color: c.dim }}>No match for that name.</div>}
        </div>
    )
}
addPropertyControls(Watchlist, D({ placeholder: S("Hint", "Find a price"), items: L("Items", { name: S("Name", "Item"), price: N("Price", 10, 0, 1000000, 0.01), change: N("Change", 1, -100, 1000, 0.1) }, [{ name: "Copper", price: 9.12, change: 1.8 }, { name: "Wheat", price: 214.5, change: -0.7 }, { name: "Cotton", price: 1.74, change: 3.2 }, { name: "Cocoa", price: 7.38, change: -2.4 }, { name: "Rubber", price: 1.96, change: 0.4 }]) }, { placeholder: "Hint inside the filter field.", items: "Names, prices and changes." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function SectorMap(props: any) {
    const [ref, shown] = useReveal()
    const { title, items = [], style } = props
    const [pick, setPick] = React.useState(0)
    const big = [...items].sort((a: any, b: any) => b.size - a.size)
    const rows: any[][] = []; let left = big.slice(); const total = big.reduce((n: number, i: any) => n + i.size, 0) || 1
    while (left.length) { const take: any[] = []; let sum = 0; while (left.length && (sum < total / 3.2 || !take.length)) { const i = left.shift(); take.push(i); sum += i.size } rows.push(take) }
    const now = big[Math.min(pick, big.length - 1)]
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 16 }}>
            <div style={{ ...between, marginBottom: 14 }}><span style={strong}>{title}</span>{now && <span style={{ ...num, color: c.soft }}>{now.name} <span style={{ color: now.change < 0 ? c.bad : c.good }}>{now.change < 0 ? "" : "+"}{now.change}%</span></span>}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, height: 280 }}>{rows.map((r, k) => <div key={k} style={{ display: "flex", gap: 4, flex: r.reduce((n, i) => n + i.size, 0), minHeight: 0 }}>{r.map((i) => { const id = big.indexOf(i); const force = Math.min(60, 14 + Math.abs(i.change) * 11); return <button type="button" key={i.name} onPointerEnter={() => setPick(id)} onFocus={() => setPick(id)} style={{ ...bare, flex: i.size, minWidth: 0, padding: 8, borderRadius: 0, overflow: "hidden", display: "flex", alignItems: "flex-end", background: "color-mix(in srgb, " + (i.change < 0 ? c.bad : c.good) + " " + force + "%, " + c.raised + ")", boxShadow: "inset 0 0 0 1px " + (id === pick ? c.text : "transparent"), opacity: shown ? 1 : 0, transform: shown ? "none" : "scale(.92)", transition: "box-shadow .18s cubic-bezier(.2,.8,.2,1), filter .2s, opacity .4s cubic-bezier(.2,.8,.2,1) " + id * 45 + "ms, transform .4s cubic-bezier(.2,.8,.2,1) " + id * 45 + "ms" }}><span style={{ fontSize: 13, fontWeight: 400, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{i.name}</span></button> })}</div>)}</div>
        </div>
    )
}
addPropertyControls(SectorMap, D({ title: S("Title", "Where money moved today"), items: L("Items", { name: S("Name", "Sector"), size: N("Size", 10, 1, 1000), change: N("Change", 1, -100, 100, 0.1) }, [{ name: "Energy", size: 28, change: 2.6 }, { name: "Transport", size: 22, change: -1.4 }, { name: "Food", size: 17, change: 0.8 }, { name: "Health", size: 15, change: 3.1 }, { name: "Homes", size: 11, change: -2.7 }, { name: "Media", size: 9, change: 0.3 }, { name: "Travel", size: 8, change: 1.2 }, { name: "Water", size: 5, change: -0.6 }]) }, { title: "Heading above the map.", items: "Groups, their size and their change." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function BalanceCard(props: any) {
    const { label, amount, change, seed, style } = props
    const [hide, setHide] = React.useState(false)
    const s = React.useMemo(() => series(seed, 40, 50, 9), [seed])
    const d = path(s, 400, 90, 8)
    return (
        <div style={{ ...style, ...card, paddingTop: 20 }}>
            <div style={{ padding: "0 20px" }}><div style={{ ...between, color: c.soft }}>{label}<button type="button" aria-label={hide ? "Show balance" : "Hide balance"} aria-pressed={hide} onClick={() => setHide(!hide)} style={{ ...bare, width: 32, height: 32, display: "grid", placeItems: "center", color: hide ? c.arc : c.dim }}><Icon name="eye" /></button></div>
                <div style={{ ...num, fontSize: 38, lineHeight: "1.2em", fontWeight: 400, letterSpacing: "-0.04em", filter: hide ? "blur(12px)" : "none", transition: "filter .25s" }} aria-hidden={hide}>{amount}</div><div style={{ marginTop: 4, color: change.startsWith("-") ? c.bad : c.good }}>{change}</div></div>
            <svg aria-hidden viewBox="0 0 400 90" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 90, marginTop: 14 }}><path d={d + " L400 90 L0 90 Z"} fill={c.arc} opacity={0.12} /><path d={d} fill="none" stroke={c.arc} strokeWidth={2} vectorEffect="non-scaling-stroke" /></svg>
        </div>
    )
}
addPropertyControls(BalanceCard, D({ label: S("Label", "Savings"), amount: S("Amount", "$12,480.60"), change: S("Change", "+$320 this month"), seed: N("Pattern", 21, 1, 999) }, { label: "Name of the account.", amount: "Amount shown.", change: "Change over the period, with its sign.", seed: "Any number. Changes the sample line." }))
