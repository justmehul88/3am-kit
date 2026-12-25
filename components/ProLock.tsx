import * as React from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, useIsStaticRenderer } from "framer"
import { useStill } from "./Kit.tsx"

// A locked Pro component. It shows a short clip, never the part itself. A click opens a popup with the buy button.
const MONO = '"JetBrains Mono", ui-monospace, monospace'
const text = "var(--token-G8nDZuBz7, #F5F3EE)", soft = "var(--token-gLm_ko8kU, #C4C0B6)", dim = "var(--token-h9L8YjGoJ, #A19C90)", line = "var(--token-LLjI4iQF1, #2C2A25)", strong = "var(--token-cjVv6gJXV, #736D61)", arc = "var(--token-iX7vfXGBH, #FFD400)", page = "var(--token-iHlTtHELG, #141412)", surface = "var(--token-oGuXYdZkU, #1C1B19)"
const CSS = `.pl-btn{display:inline-flex;align-items:center;justify-content:center;height:44px;padding:0 18px;box-sizing:border-box;text-decoration:none;font-family:${MONO};font-size:12px;letter-spacing:.06em;text-transform:uppercase;transition:filter .2s,border-color .2s,transform .12s}
.pl-main{background:${arc};color:#141412}
.pl-ghost{border:1px solid ${strong};color:${text}}
@media(hover:hover){.pl-main:hover{filter:brightness(1.1)}.pl-ghost:hover{border-color:${text}}}
.pl-btn:active{transform:scale(.97)}
.pl-btn:focus-visible,.pl-card:focus-visible,.pl-x:focus-visible{outline:2px solid ${arc};outline-offset:2px}
@keyframes pl-in{from{opacity:0;transform:translateY(8px) scale(.98)}to{opacity:1;transform:none}}
@keyframes pl-fade{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.pl-pop,.pl-bg{animation:none!important}}`
const Lock = ({ size = 22 }: { size?: number }) => <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="square"><rect x="5" y="11" width="14" height="9" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>

type Props = { slug: string; name: string; line: string; base: string; buyUrl: string; proUrl: string; price: string; mode: "Card" | "Page"; style?: React.CSSProperties }

function Popup({ p, close }: { p: Props; close: () => void }) {
    const box = React.useRef<HTMLDivElement>(null)
    React.useEffect(() => {
        const prev = document.activeElement as HTMLElement | null, scroll = document.documentElement.style.overflow
        document.documentElement.style.overflow = "hidden"
        box.current?.focus()
        const key = (e: KeyboardEvent) => {
            if (e.key === "Escape") { e.preventDefault(); close(); return }
            if (e.key !== "Tab" || !box.current) return
            const f = [...box.current.querySelectorAll<HTMLElement>("a[href],button")], first = f[0], last = f[f.length - 1]
            if (e.shiftKey && document.activeElement === box.current) { e.preventDefault(); last?.focus() } else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
        }
        document.addEventListener("keydown", key)
        return () => { document.removeEventListener("keydown", key); document.documentElement.style.overflow = scroll; prev?.focus?.() }
    }, [])
    return createPortal(
        <div className="pl-bg" onMouseDown={(e) => { if (e.target === e.currentTarget) close() }} style={{ position: "fixed", inset: 0, zIndex: 100000, background: "rgba(0,0,0,.66)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, animation: "pl-fade .18s ease both" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div ref={box} className="pl-pop" role="dialog" aria-modal="true" aria-labelledby="pl-title" tabIndex={-1} style={{ position: "relative", width: "min(100%, 400px)", maxHeight: "calc(100vh - 32px)", overflow: "auto", boxSizing: "border-box", background: surface, border: "1px solid " + strong, padding: 24, color: text, fontFamily: '"Inter Display", "Inter", sans-serif', fontSize: 14, lineHeight: "21px", outline: "none", animation: "pl-in .24s cubic-bezier(.2,.8,.2,1) both" }}>
                <button type="button" className="pl-x" aria-label="Close" onClick={close} style={{ appearance: "none", position: "absolute", right: 8, top: 8, width: 40, height: 40, display: "grid", placeItems: "center", background: "transparent", border: 0, color: dim, cursor: "pointer" }}><svg aria-hidden width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4}><path d="M3 3l10 10M13 3L3 13" /></svg></button>
                <div style={{ width: 44, height: 44, background: arc, color: "#141412", display: "grid", placeItems: "center", marginBottom: 16 }}><Lock /></div>
                <h2 id="pl-title" style={{ margin: "0 0 8px", fontWeight: 500, fontSize: 20, lineHeight: "26px", letterSpacing: "-0.02em", color: text }}>{p.name} is a Pro component</h2>
                <p style={{ margin: "0 0 16px", color: soft }}>Get all 322 pieces for Framer and React, from buttons to full pages, in a private GitHub repo. Every new part is included.</p>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 18 }}><span style={{ fontSize: 28, lineHeight: "32px", fontWeight: 500, fontVariantNumeric: "tabular-nums" }}>{p.price}</span><span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: ".06em", textTransform: "uppercase", color: dim }}>Paid once</span></div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <a className="pl-btn pl-main" href={p.buyUrl} target="_blank" rel="noopener noreferrer">Buy for {p.price}</a>
                    <a className="pl-btn pl-ghost" href={p.proUrl}>See what is in Pro</a>
                </div>
                <p style={{ margin: "16px 0 0", fontSize: 13, color: dim }}>Already bought? Accept the invite we send to your GitHub account.</p>
            </div>
        </div>,
        document.body,
    )
}

/**
 * Locked Pro component with a short clip and a buy popup.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ProLock(props: Props) {
    const { slug, name, line: sub, base, mode, price, buyUrl, style } = props
    const isStatic = useIsStaticRenderer(), still = useStill()
    const [open, setOpen] = React.useState(false), [near, setNear] = React.useState(false), [ready, setReady] = React.useState(false)
    const box = React.useRef<HTMLDivElement>(null), vid = React.useRef<HTMLVideoElement>(null)
    React.useEffect(() => {
        const el = box.current
        if (!el || typeof IntersectionObserver === "undefined") return
        const io = new IntersectionObserver((e) => { const on = e[e.length - 1].isIntersecting; setNear(on); if (!on) setReady(false) }, { rootMargin: "80px", threshold: 0.2 })
        io.observe(el)
        return () => io.disconnect()
    }, [still, slug])
    const card = mode === "Card"
    const src = base + slug + ".mp4", poster = base + slug + ".jpg"
    const stage = (
        <div ref={box} style={{ position: "relative", width: "100%", aspectRatio: card ? "16 / 10" : "16 / 9", background: surface, border: "1px solid " + line, overflow: "hidden" }}>
            <img src={poster} alt="" draggable={false} loading="lazy" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: ready ? 0 : 0.6, transition: "opacity .3s" }} />
            {!isStatic && !still && near && <video ref={vid} src={src} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-hidden onPlaying={() => setReady(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.55 }} />}
            <div aria-hidden style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(135deg, rgba(20,20,18,.28) 0 8px, rgba(20,20,18,.5) 8px 16px)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, textAlign: "center", padding: 12 }}>
                <span style={{ width: 44, height: 44, display: "grid", placeItems: "center", background: "rgba(20,20,18,.82)", border: "1px solid " + arc, color: arc }}><Lock /></span>
                <span style={{ fontSize: 14, color: text, textShadow: "0 1px 8px rgba(0,0,0,.8)" }}>Pro component</span>
                {!card && <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: ".06em", textTransform: "uppercase", color: soft }}>Preview clip, no code</span>}
            </div>
            <span style={{ position: "absolute", left: 8, bottom: 8, fontFamily: MONO, fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: soft, background: page, border: "1px solid " + line, padding: "2px 6px" }}>Clip</span>
        </div>
    )
    const font: React.CSSProperties = { width: "100%", color: text, fontFamily: '"Inter Display", "Inter", sans-serif', fontSize: 14, lineHeight: "21px" }
    return (
        <div style={{ ...style, ...font }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            {card ? (
                <div className="pl-card" role="button" tabIndex={0} aria-haspopup="dialog" aria-label={name + ", Pro component. Opens the unlock popup."} onClick={() => setOpen(true)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOpen(true) } }} style={{ cursor: "pointer" }}>{stage}<div style={{ marginTop: 10, color: dim, fontSize: 13 }}>{sub}</div></div>
            ) : (
                <div style={{ display: "grid", gap: 16 }}>
                    {stage}
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                        <a className="pl-btn pl-main" href={buyUrl} target="_blank" rel="noopener noreferrer">Unlock for {price}</a>
                        <a className="pl-btn pl-ghost" href={props.proUrl}>See what is in Pro</a>
                        <span style={{ fontFamily: MONO, fontSize: 12, letterSpacing: ".06em", textTransform: "uppercase", color: dim }}>Paid once, all 322</span>
                    </div>
                </div>
            )}
            {open && !isStatic && <Popup p={props} close={() => setOpen(false)} />}
        </div>
    )
}
ProLock.defaultProps = { slug: "take-apart", name: "Take Apart", line: "A 3D clock that comes apart as you scroll.", base: "https://cdn.jsdelivr.net/gh/justmehul88/3am-kit@ede53b85b8eb761adb02d8d40c38155dd9f2d95f/previews/", buyUrl: "https://buy.polar.sh/polar_cl_A7qEnALMXEs9XH9p4RtTWUNmKooJLNPiLLrKj0glUZ0", proUrl: "/pricing", price: "$99", mode: "Card" }
addPropertyControls(ProLock, {
    slug: { type: "string" as any, title: "Name in URL", defaultValue: "take-apart", description: "Slug of the part. The clip is base + slug + .mp4." } as any,
    name: { type: "string" as any, title: "Name", defaultValue: "Take Apart" } as any,
    line: { type: "string" as any, title: "Line", defaultValue: "A 3D clock that comes apart as you scroll.", description: "Short line under the card." } as any,
    mode: { type: "enum" as any, title: "Layout", options: ["Card", "Page"], defaultValue: "Card", description: "Card opens a popup. Page shows the buy buttons under the clip." } as any,
    price: { type: "string" as any, title: "Price", defaultValue: "$99" } as any,
    buyUrl: { type: "string" as any, title: "Buy link", defaultValue: "https://buy.polar.sh/polar_cl_A7qEnALMXEs9XH9p4RtTWUNmKooJLNPiLLrKj0glUZ0", description: "Polar checkout link." } as any,
    proUrl: { type: "string" as any, title: "Pro page", defaultValue: "/pricing" } as any,
    base: { type: "string" as any, title: "Clip folder", defaultValue: "https://cdn.jsdelivr.net/gh/justmehul88/3am-kit@ede53b85b8eb761adb02d8d40c38155dd9f2d95f/previews/", description: "Folder address that holds the .mp4 and .jpg files." } as any,
})
