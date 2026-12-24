import * as React from "react"
import { addPropertyControls } from "framer"
import { c, card, row, between, strong, small, num, bare, Icon, series, path, S, N, L, useReveal, rise, wipe, D } from "./Kit.tsx"

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function SideNavigation(props: any) {
    const [ref, shown] = useReveal()
    const { title, items = [], style } = props
    const [on, setOn] = React.useState(0)
    let group = ""
    return (
        <nav ref={ref} aria-label={title} style={{ ...style, ...card, padding: 10 }}>
            <div style={{ ...strong, padding: "8px 10px 6px" }}>{title}</div>
            {items.map((i: any, k: number) => { const first = i.group && i.group !== group; group = i.group; return <React.Fragment key={k}>{first && <div style={{ ...small, padding: "14px 10px 4px" }}>{i.group}</div>}<div style={rise(k, shown)}><button type="button" aria-current={k === on ? "page" : undefined} onClick={() => setOn(k)} style={{ ...bare, ...row, width: "100%", height: 38, padding: "0 10px", boxSizing: "border-box", borderRadius: 0, background: k === on ? c.control : "transparent", color: k === on ? c.text : c.soft }}><Icon name={i.icon} color={k === on ? c.arc : "currentColor"} /><span style={{ flex: 1 }}>{i.label}</span>{i.count > 0 && <span style={{ ...small, ...num }}>{i.count}</span>}</button></div></React.Fragment> })}
        </nav>
    )
}
const icons = { type: "enum", title: "Icon", options: ["home", "people", "file", "gear", "bell", "lock", "chart", "card", "star", "search"], defaultValue: "home" } as any
addPropertyControls(SideNavigation, D({ title: S("Title", "Harbor Office"), items: L("Items", { label: S("Label", "Page"), icon: icons, group: S("Group", ""), count: N("Count", 0, 0, 999) }, [{ label: "Overview", icon: "home", group: "", count: 0 }, { label: "Reports", icon: "chart", group: "Work", count: 4 }, { label: "Documents", icon: "file", group: "Work", count: 0 }, { label: "Invoices", icon: "card", group: "Work", count: 12 }, { label: "Team", icon: "people", group: "Office", count: 0 }, { label: "Settings", icon: "gear", group: "Office", count: 0 }]) }, { title: "Name read out for this menu.", items: "Pages, with an icon, a group and an optional count." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function RankList(props: any) {
    const [ref, shown] = useReveal()
    const { title, items = [], unit, style } = props
    const list = [...items].sort((a: any, b: any) => b.value - a.value), max = Math.max(1, ...list.map((i: any) => i.value))
    return (
        <div ref={ref} style={{ ...style, ...card, padding: "18px 18px 10px" }}><div style={{ ...between, marginBottom: 10 }}><span style={strong}>{title}</span><span style={small}>{unit}</span></div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>{list.map((i: any, k: number) => <li key={k} className="kit-row" style={{ position: "relative", ...row, height: 40, padding: "0 10px", marginBottom: 4, ...rise(k, shown) }}><span aria-hidden style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: shown ? (i.value / max) * 100 + "%" : "0%", transition: "width .7s cubic-bezier(.2,.8,.2,1) " + (120 + k * 70) + "ms", background: k === 0 ? "color-mix(in srgb, " + c.arc + " 24%, transparent)" : c.raised, borderRadius: 0 }} /><span style={{ ...num, position: "relative", width: 16, color: k === 0 ? c.arc : c.dim }}>{k + 1}</span><span style={{ position: "relative", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{i.name}</span><span style={{ ...num, position: "relative" }}>{i.value.toLocaleString("en-US")}</span></li>)}</ol>
        </div>
    )
}
addPropertyControls(RankList, D({ title: S("Title", "Busiest stations"), unit: S("Unit", "Riders today"), items: L("Items", { name: S("Name", "Name"), value: N("Value", 100, 0, 100000000) }, [{ name: "Old Harbor", value: 18420 }, { name: "Market Hall", value: 15210 }, { name: "University", value: 11870 }, { name: "North Gate", value: 7340 }, { name: "Mill Road", value: 4980 }]) }, { title: "Heading above the list.", unit: "Word after the numbers.", items: "Names and values. The longest bar is the biggest value." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function AssetSummary(props: any) {
    const [ref, shown] = useReveal()
    const { name, code, value, change, facts = [], seed, style } = props
    const [saved, setSaved] = React.useState(false)
    const s = React.useMemo(() => series(seed, 24, 50, 10), [seed])
    return (
        <div ref={ref} style={{ ...style, ...card }}>
            <div style={{ ...between, flexWrap: "wrap", padding: 20 }}><div style={{ ...row, gap: 14 }}><span aria-hidden style={{ width: 44, height: 44, borderRadius: 0, background: c.wash, color: c.arc, boxShadow: "inset 0 0 0 1px " + c.arc, display: "grid", placeItems: "center", fontWeight: 400, fontSize: 18 }}>{name.slice(0, 1)}</span><div><div style={{ ...strong, fontSize: 18 }}>{name}</div><div style={small}>{code}</div></div></div>
                <div style={{ ...row, gap: 18 }}><svg aria-hidden width={96} height={36} viewBox="0 0 96 36" style={wipe(shown)}><path d={path(s, 96, 36, 3)} fill="none" stroke={c.arc} strokeWidth={1.5} /></svg><div style={{ textAlign: "right", ...num }}><div style={{ ...strong, fontSize: 18 }}>{value}</div><div style={{ fontSize: 13, color: change.startsWith("-") ? c.bad : c.good }}>{change}</div></div><button type="button" aria-label="Save" aria-pressed={saved} onClick={() => setSaved(!saved)} style={{ ...bare, width: 36, height: 36, display: "grid", placeItems: "center", color: saved ? c.arc : c.dim }}><span key={saved ? "y" : "n"} style={{ display: "block", animation: saved ? "kit-pop .3s cubic-bezier(.2,.8,.2,1)" : undefined }}><Icon name="star" size={18} /></span></button></div></div>
            <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", borderTop: "1px solid " + c.line }}>{facts.map((f: any, i: number) => <div key={i} style={{ padding: "14px 20px", ...rise(i, shown) }}><dt style={small}>{f.label}</dt><dd style={{ margin: 0, ...num }}>{f.value}</dd></div>)}</dl>
        </div>
    )
}
addPropertyControls(AssetSummary, D({ name: S("Name", "Solar Fund"), code: S("Code", "SLRF, energy"), value: S("Value", "48.20"), change: S("Change", "+2.1% today"), seed: N("Pattern", 9, 1, 999), facts: L("Facts", { label: S("Label", "Label"), value: S("Value", "0") }, [{ label: "Year high", value: "52.90" }, { label: "Year low", value: "36.15" }, { label: "Holders", value: "28,410" }, { label: "Yearly cost", value: "0.35%" }]) }, { name: "Full name.", code: "Short code.", value: "Current value.", change: "Change, with its sign.", seed: "Any number. Changes the shape of the sample line.", facts: "Extra numbers under the header." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function RateHistory(props: any) {
    const { title, first, second, seed, months, style } = props
    const [hover, setHover] = React.useState<number | null>(null)
    const a = React.useMemo(() => series(seed, months, 5, 0.9), [seed, months]), b = React.useMemo(() => series(seed + 4, months, 2.4, 0.5), [seed, months])
    const max = Math.max(...a, ...b), at = hover ?? months - 1
    return (
        <div style={{ ...style, ...card, padding: 20 }}>
            <div style={{ ...between, flexWrap: "wrap", marginBottom: 18 }}><span style={strong}>{title}</span><span style={{ ...row, ...num, gap: 16 }}><span style={{ color: c.arc }}>{first} {a[at].toFixed(2)}%</span><span style={{ color: c.soft }}>{second} {b[at].toFixed(2)}%</span></span></div>
            <div role="img" aria-label={title} onPointerLeave={() => setHover(null)} style={{ display: "flex", alignItems: "flex-end", height: 170, gap: 3 }}>{a.map((v, i) => <div key={i} onPointerEnter={() => setHover(i)} style={{ flex: 1, height: "100%", display: "flex", alignItems: "flex-end", position: "relative", opacity: hover === null || hover === i ? 1 : 0.45, transition: "opacity .15s" }}><span style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: (v / max) * 100 + "%", borderRadius: 0, background: "color-mix(in srgb, " + c.arc + " 30%, " + c.surface + ")", borderTop: "2px solid " + c.arc, boxSizing: "border-box" }} /><span style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: (b[i] / max) * 100 + "%", background: c.control, borderTop: "2px solid " + c.soft, boxSizing: "border-box" }} /></div>)}</div>
            <div style={{ ...between, ...small, marginTop: 10 }}><span>{months} months ago</span><span>Now</span></div>
        </div>
    )
}
addPropertyControls(RateHistory, D({ title: S("Title", "Rates over time"), first: S("First", "Loan"), second: S("Second", "Savings"), months: N("Months", 24, 6, 60), seed: N("Pattern", 7, 1, 990) }, { title: "Heading above the chart.", first: "Name of the first line.", second: "Name of the second line.", months: "How many months to show.", seed: "Any number. Changes the shape of the sample lines." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function RateCurve(props: any) {
    const [ref, shown] = useReveal()
    const { title, label, base, bend, top, style } = props
    const [use, setUse] = React.useState(62)
    const rate = (u: number) => (u <= bend ? base + (u / bend) * 4 : base + 4 + ((u - bend) / (100 - bend)) * (top - base - 4))
    const y = (r: number) => 150 - (r / top) * 140
    const line = Array.from({ length: 51 }, (_, i) => (i ? "L" : "M") + i * 8 + " " + y(rate(i * 2)).toFixed(1)).join(" ")
    const hot = use > bend
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 20 }}>
            <div style={{ ...between, marginBottom: 12 }}><span style={strong}>{title}</span><span style={{ ...num, fontSize: 22, fontWeight: 400, color: hot ? c.bad : c.arc, transition: "color .24s" }}>{rate(use).toFixed(1)}%</span></div>
            <svg aria-hidden viewBox="0 0 400 156" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 156, ...wipe(shown) }}><rect x={bend * 4} y={0} width={400 - bend * 4} height={156} fill={c.bad} opacity={0.08} /><line x1={0} x2={400} y1={150} y2={150} stroke={c.line} vectorEffect="non-scaling-stroke" /><path d={line} fill="none" stroke={c.soft} strokeWidth={2} vectorEffect="non-scaling-stroke" /><line x1={use * 4} x2={use * 4} y1={y(rate(use))} y2={150} stroke={hot ? c.bad : c.arc} style={{ transition: "stroke .24s" }} strokeWidth={2} vectorEffect="non-scaling-stroke" /></svg>
            <label style={{ display: "block", marginTop: 14 }}><span style={{ ...between }}><span style={{ color: c.soft }}>{label}</span><span style={num}>{use}%</span></span><input type="range" min={0} max={100} value={use} onChange={(e) => setUse(Number(e.target.value))} style={{ width: "100%", height: 32, margin: 0, accentColor: c.arc }} /></label>
        </div>
    )
}
addPropertyControls(RateCurve, D({ title: S("Title", "What borrowing costs"), label: S("Label", "Money lent out"), base: N("Base", 1.5, 0, 20, 0.1, "%"), bend: N("Bend", 80, 10, 95, 1, "%"), top: N("Top", 38, 6, 200, 1, "%") }, { title: "Heading above the curve.", label: "Name of the slider.", base: "Rate when nothing is in use.", bend: "Point where the rate starts to climb fast.", top: "Rate when everything is in use." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function FactTable(props: any) {
    const [ref, shown] = useReveal()
    const { title, rows = [], style } = props
    const [copied, setCopied] = React.useState(-1)
    React.useEffect(() => { if (copied < 0) return; const t = window.setTimeout(() => setCopied(-1), 1400); return () => window.clearTimeout(t) }, [copied])
    const copy = (v: string, i: number) => { navigator.clipboard?.writeText(v).then(() => setCopied(i)).catch(() => {}) }
    return (
        <div ref={ref} style={{ ...style, ...card, padding: "18px 20px 8px" }}><div style={{ ...strong, marginBottom: 8 }}>{title}</div><dl style={{ margin: 0 }}>{rows.map((r: any, i: number) => <div key={i} className="kit-row" style={{ ...between, minHeight: 44, borderTop: i ? "1px solid " + c.line : 0, ...rise(i, shown) }}><dt style={{ color: c.soft }}>{r.label}</dt><dd style={{ margin: 0, textAlign: "right", ...num }}>{r.copy ? <button type="button" onClick={() => copy(r.value, i)} aria-label={"Copy " + r.label} style={{ ...bare, minHeight: 32, color: c.arc }}>{copied === i ? "Copied" : r.value}</button> : r.value}</dd></div>)}</dl></div>
    )
}
addPropertyControls(FactTable, D({ title: S("Title", "Lease details"), rows: L("Rows", { label: S("Label", "Label"), value: S("Value", "Value"), copy: { type: "boolean", title: "Copy", defaultValue: false } }, [{ label: "Reference", value: "HB-20418", copy: true }, { label: "Deposit", value: "$2,400", copy: false }, { label: "Notice period", value: "60 days", copy: false }, { label: "Late fee", value: "1.5% a month", copy: false }, { label: "Renews", value: "March 1, 2028", copy: false }]) }, { title: "Heading above the table.", rows: "Names and values. Turn on Copy to add a copy button." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function BackingMix(props: any) {
    const [ref, shown] = useReveal()
    const { title, total, items = [], style } = props
    const [on, setOn] = React.useState<number | null>(null)
    const sum = items.reduce((n: number, i: any) => n + i.share, 0) || 1
    const tone = (i: number) => "color-mix(in srgb, " + c.arc + " " + Math.max(18, 100 - i * (82 / Math.max(1, items.length - 1))) + "%, " + c.control + ")"
    return (
        <div ref={ref} style={{ ...style, ...card, padding: 20 }}><div style={{ ...between, marginBottom: 16 }}><span style={strong}>{title}</span><span style={num}>{total}</span></div>
            <div aria-hidden style={{ display: "flex", gap: 3, height: 44, marginBottom: 14 }}>{items.map((i: any, k: number) => <span key={k} onPointerEnter={() => setOn(k)} onPointerLeave={() => setOn(null)} style={{ flex: i.share, borderRadius: 0, background: tone(k), opacity: on === null || on === k ? 1 : 0.35, transformOrigin: "left", transform: shown ? "none" : "scaleX(0)", transition: "opacity .15s, transform .7s cubic-bezier(.2,.8,.2,1) " + k * 80 + "ms" }} />)}</div>
            {items.map((i: any, k: number) => <div key={k} onPointerEnter={() => setOn(k)} onPointerLeave={() => setOn(null)} style={{ ...row, height: 32, opacity: on === null || on === k ? 1 : 0.5 }}><span aria-hidden style={{ width: 10, height: 10, borderRadius: 0, background: tone(k) }} /><span style={{ flex: 1 }}>{i.name}</span><span style={{ ...num, color: c.soft }}>{Math.round((i.share / sum) * 100)}%</span></div>)}
        </div>
    )
}
addPropertyControls(BackingMix, D({ title: S("Title", "What backs this fund"), total: S("Total", "$8.4M"), items: L("Items", { name: S("Name", "Name"), share: N("Share", 10, 0, 1000) }, [{ name: "Government bonds", share: 46 }, { name: "Property", share: 27 }, { name: "Cash", share: 18 }, { name: "Gold", share: 9 }]) }, { title: "Heading above the bar.", total: "The full amount in words.", items: "Parts and their share in percent." }))
