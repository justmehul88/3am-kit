import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { c, type, row, between, num, bare, button, useReveal, field, enter, small, card, useTween, rise } from "./Kit.tsx"
import { Ico, Btn, Pic, Sect, Words, Mark, curve, line, mix, words, spring, up, H1, lead, useWidth, motion, MotionConfig, linkOf, artNames, Art, Roll, hair, H2, head, Tag, nums, Face } from "./Base.tsx"

// Free site parts of the 3AM Kit: hero, navbar, footer, countdown, 404, text field, product card, three charts and a dashboard. MIT license.
const two = { display: "flex", flexWrap: "wrap", gap: 10 } as React.CSSProperties
/**
 * Eclipse Hero: A centered headline in front of an eclipse that follows the pointer.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export function EclipseHero({ title = "Software for the hours nobody sees", text = "Handovers, rosters and alerts for teams that work while everyone else sleeps.", main = "Start free", other = "See a night in the life", href = "", otherHref = "", scene = "halo", image = "", style }: any) {
  const [ref, on] = useReveal()
  return <Sect ref={ref} data-art="" pad={false} wide style={{ ...style, overflow: "hidden" }}><div style={{ position: "relative", minHeight: "clamp(560px, 62cqw, 860px)", display: "grid", placeItems: "center", padding: "clamp(80px, 9cqw, 140px) 20px", boxSizing: "border-box", textAlign: "center" }}><div style={{ position: "absolute", inset: 0, opacity: on ? 1 : 0, transform: on ? "none" : "scale(1.06)", transition: "opacity 1.6s " + curve + ", transform 2.2s " + curve }}><Pic image={image} scene={scene} seed={1} px={4} live ratio="auto" style={{ position: "absolute", inset: 0 }} /></div><div style={{ position: "absolute", inset: 0, background: "radial-gradient(closest-side, " + mix(c.page, 80) + " 40%, transparent)" }} /><div style={{ position: "relative", maxWidth: 860 }}><Words as="h1" text={title} on={on} size={H1} /><p style={{ ...lead, maxWidth: 520, margin: "24px auto 36px", ...up(5, on) }}>{text}</p><div style={{ ...two, justifyContent: "center", ...up(7, on) }}><Btn kind="solid" size={50} icon="right" href={href}>{main}</Btn><Btn kind="quiet" size={50} href={otherHref} style={{ background: c.page }}>{other}</Btn></div></div></div></Sect>
}
addPropertyControls(EclipseHero, {
    title: { type: ControlType.String, title: "Title", defaultValue: "Software for the hours nobody sees" },
    text: { type: ControlType.String, title: "Text", defaultValue: "Handovers, rosters and alerts for teams that work while everyone else sleeps.", displayTextArea: true },
    main: { type: ControlType.String, title: "Main", defaultValue: "Start free" },
    other: { type: ControlType.String, title: "Other", defaultValue: "See a night in the life" },
    href: { type: ControlType.Link, title: "Href" },
    otherHref: { type: ControlType.Link, title: "Other Href" },
    scene: { type: ControlType.Enum, title: "Scene", options: artNames, optionTitles: artNames, defaultValue: "halo" },
    image: { type: ControlType.ResponsiveImage, title: "Image" },
})
/**
 * Simple Navbar: Logo, links and a button. Folds into a full menu on small screens.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export function SimpleNavbar({ brand = "Halfpast", links = "Product, Teams, Pricing, Field notes", login = "Log in", action = "Start free", home = "/", loginHref = "", href = "", style }: any) {
  const [ref, w] = useWidth(1200), [open, setOpen] = React.useState(false), slim = w < 760, list = words(links), [hot, setHot] = React.useState(-1), id = React.useId()
  React.useEffect(() => { if (!slim) setOpen(false) }, [slim])
  return <MotionConfig reducedMotion="user"><header ref={ref} style={{ ...style, ...type, width: "100%", position: "relative", background: c.page, color: c.text, borderBottom: line, colorScheme: "dark" }}><div style={{ ...between, height: 68, padding: "0 clamp(20px, 4%, 48px)" }}><a href={home || "/"} aria-label={brand + " home"} style={{ textDecoration: "none" }}><Mark name={brand} /></a>{!slim && <nav aria-label="Main" onPointerLeave={() => setHot(-1)} style={{ display: "flex" }}>{list.map((l, i) => <a key={l} {...linkOf(l).to} onPointerEnter={() => setHot(i)} className="kp-nav" style={{ position: "relative", padding: "10px 16px", color: hot === i ? c.text : c.soft, textDecoration: "none" }}>{hot === i && <motion.span layoutId={id} transition={spring} style={{ position: "absolute", inset: 0, background: c.control }} />}<span style={{ position: "relative" }}>{linkOf(l).label}</span></a>)}</nav>}{slim ? <button type="button" className="kit-btn" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)} style={{ ...bare, width: 44, height: 44, marginRight: -12, position: "relative" }}>{[-4, 4].map((y) => <span key={y} style={{ position: "absolute", left: 12, width: 20, height: 1.5, top: 21, background: c.text, transform: open ? "rotate(" + (y > 0 ? -45 : 45) + "deg)" : "translateY(" + y + "px)", transition: "transform .35s " + curve }} />)}</button> : <div style={{ ...row, gap: 16 }}>{login && <a href={loginHref || "#"} onClick={loginHref ? undefined : (e) => e.preventDefault()} className="kp-nav" style={{ color: c.soft, textDecoration: "none", padding: "10px 0" }}>{login}</a>}{action && <Btn size={40} href={href}>{action}</Btn>}</div>}</div>
    <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows .4s " + curve }}><div style={{ overflow: "hidden", visibility: open ? "visible" : "hidden", transition: "visibility .4s" }}><nav aria-label="Menu" style={{ padding: "8px 20px 24px", borderTop: line }}>{list.map((l, i) => <a key={l} {...linkOf(l).to} style={{ ...between, padding: "16px 0", borderBottom: line, fontSize: 24, lineHeight: "30px", letterSpacing: "-0.02em", color: c.text, textDecoration: "none", ...up(i, open, 12) }}>{linkOf(l).label}<Ico name="right" color={c.dim} /></a>)}<div style={{ display: "flex", gap: 8, marginTop: 20 }}>{login && <Btn kind="quiet" full href={loginHref}>{login}</Btn>}{action && <Btn kind="solid" full href={href}>{action}</Btn>}</div></nav></div></div></header></MotionConfig>
}
addPropertyControls(SimpleNavbar, {
    brand: { type: ControlType.String, title: "Brand", defaultValue: "Halfpast" },
    links: { type: ControlType.String, title: "Links", defaultValue: "Product, Teams, Pricing, Field notes" },
    login: { type: ControlType.String, title: "Login", defaultValue: "Log in" },
    action: { type: ControlType.String, title: "Action", defaultValue: "Start free" },
    home: { type: ControlType.String, title: "Home", defaultValue: "/" },
    loginHref: { type: ControlType.Link, title: "Login Href" },
    href: { type: ControlType.Link, title: "Href" },
})
/**
 * Slim Footer: One line for small sites: name, links and a live clock.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export function SlimFooter({ brand = "Halfpast", links = "Privacy, Terms, X, GitHub", city = "Lisbon", zone = "Europe/Lisbon", style }: any) {
  const [now, setNow] = React.useState("")
  React.useEffect(() => { const f = () => { try { setNow(new Date().toLocaleTimeString("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" })) } catch { setNow("") } }; f(); const t = setInterval(f, 5000); return () => clearInterval(t) }, [zone])
  return <footer style={{ ...style, ...type, width: "100%", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 32px", padding: "24px clamp(20px, 4%, 48px)", background: c.page, borderTop: line, color: c.soft }}><Mark name={brand} size={18} /><nav aria-label="Footer" style={{ display: "flex", flexWrap: "wrap", gap: "4px 24px" }}>{words(links).map((l) => <a key={l} {...linkOf(l).to} className="kp-nav" style={{ color: c.dim, textDecoration: "none", padding: "6px 0" }}>{linkOf(l).label}</a>)}</nav><span style={{ ...row, gap: 8, ...num }}><span style={{ width: 6, height: 6, background: c.arc, animation: "kp-blink 2s steps(2) infinite" }} />{city} {now}</span></footer>
}
addPropertyControls(SlimFooter, {
    brand: { type: ControlType.String, title: "Brand", defaultValue: "Halfpast" },
    links: { type: ControlType.String, title: "Links", defaultValue: "Privacy, Terms, X, GitHub" },
    city: { type: ControlType.String, title: "City", defaultValue: "Lisbon" },
    zone: { type: ControlType.String, title: "Zone", defaultValue: "Europe/Lisbon" },
})
/**
 * Lost Page: A 404 with numbers you can only read by moving a light over them.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export function LostPage({ code = "404", title = "This page went to bed", text = "The link is old, or we moved something. Try the front door.", action = "Go home", other = "Tell us", href = "/", otherHref = "", scene = "clouds", full = true, style }: any) {
  const [ref, on] = useReveal(), box = React.useRef<HTMLDivElement>(null)
  return <Sect ref={ref} data-art="" wide pad={false} style={{ ...style, overflow: "hidden" }}><div ref={box} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--lx", e.clientX - r.left + "px"); e.currentTarget.style.setProperty("--ly", e.clientY - r.top + "px") }} style={{ position: "relative", minHeight: full ? "max(100svh - 160px, 560px)" : 520, display: "grid", placeItems: "center", textAlign: "center", padding: 20, boxSizing: "border-box" }}><div style={{ position: "absolute", inset: 0, maskImage: "radial-gradient(circle clamp(160px, 24cqw, 360px) at var(--lx, 50%) var(--ly, 40%), #000, transparent)", WebkitMaskImage: "radial-gradient(circle clamp(160px, 24cqw, 360px) at var(--lx, 50%) var(--ly, 40%), #000, transparent)" }}><Art scene={scene} seed={3} px={4} live /></div><div style={{ position: "relative" }}><div aria-hidden style={{ fontSize: "clamp(140px, 34cqw, 460px)", lineHeight: 0.85, letterSpacing: "-0.07em", color: c.arc, opacity: on ? 1 : 0, transform: on ? "none" : "scale(.94)", transition: "all 1.2s " + curve }}>{code}</div><h1 style={{ ...head(H2), marginTop: 28, ...up(2, on) }}>{title}</h1><p style={{ ...lead, margin: "12px auto 28px", maxWidth: 360, ...up(3, on) }}>{text}</p><div style={{ display: "flex", justifyContent: "center", gap: 10, ...up(4, on) }}><Btn kind="solid" size={48} icon="home" href={href}>{action}</Btn>{other && <Btn kind="quiet" size={48} href={otherHref} style={{ background: c.page }}>{other}</Btn>}</div></div></div></Sect>
}
addPropertyControls(LostPage, {
    code: { type: ControlType.String, title: "Code", defaultValue: "404" },
    title: { type: ControlType.String, title: "Title", defaultValue: "This page went to bed" },
    text: { type: ControlType.String, title: "Text", defaultValue: "The link is old, or we moved something. Try the front door." },
    action: { type: ControlType.String, title: "Action", defaultValue: "Go home" },
    other: { type: ControlType.String, title: "Other", defaultValue: "Tell us" },
    href: { type: ControlType.Link, title: "Href" },
    otherHref: { type: ControlType.Link, title: "Other Href" },
    scene: { type: ControlType.Enum, title: "Scene", options: artNames, optionTitles: artNames, defaultValue: "clouds" },
    full: { type: ControlType.Boolean, title: "Full", defaultValue: true },
})
/**
 * Countdown: Coming soon: days, hours and minutes that roll, and one email box.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export function Countdown({ brand = "Halfpast", title = "Opening at 3 AM", text = "Leave your email. We will wake you, gently.", date = "2027-03-09T03:00:00Z", hint = "Your email", action = "Wake me", done = "Good night. We will write.", scene = "moon", seed = 4, image = "", full = true, style }: any) {
  const [ref, on] = useReveal(), [now, setNow] = React.useState(0), [ok, setOk] = React.useState(false), left = now ? Math.max(0, new Date(date).getTime() - now) / 1000 : 0, two = (n: number) => String(Math.floor(n)).padStart(2, "0")
  React.useEffect(() => { setNow(Date.now()); const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  return <Sect ref={ref} data-art="" wide pad={false} style={{ ...style, overflow: "hidden" }}><div style={{ position: "relative", minHeight: full ? "max(100svh, 600px)" : 520, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "clamp(20px, 3cqw, 40px)", boxSizing: "border-box" }}><Pic image={image} scene={scene} seed={seed} px={4} live shift={0.22} ratio="auto" style={{ position: "absolute", inset: 0 }} /><div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, " + mix(c.page, 88) + ", transparent 62%), linear-gradient(0deg, " + c.page + " 10%, transparent 45%)" }} /><div style={{ position: "relative" }}><Mark name={brand} /></div><div style={{ position: "relative" }}><Words as="h1" text={title} on={on} size={H1} style={{ maxWidth: "7em" }} /><p style={{ ...lead, margin: "18px 0 24px", ...up(3, on) }}>{text}</p><div style={{ minHeight: 52, maxWidth: 440, ...up(4, on) }}>{ok ? <div role="status" style={{ ...enter, ...row, height: 52, color: c.arc }}><Ico name="check" />{done}</div> : <form onSubmit={(e) => { e.preventDefault(); setOk(true) }} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}><input type="email" required className="kit-field" aria-label={hint} placeholder={hint} style={{ ...field, flex: "1 1 200px", width: "auto", height: 52, fontSize: 16 }} /><Btn submit kind="solid" size={52} style={{ flex: "1 0 auto" }}>{action}</Btn></form>}</div><div role="timer" style={{ display: "flex", gap: "clamp(18px, 4cqw, 56px)", marginTop: "clamp(36px, 6cqw, 72px)", borderTop: hair, paddingTop: 20 }}>{[["days", left / 86400], ["hours", (left % 86400) / 3600], ["minutes", (left % 3600) / 60], ["seconds", left % 60]].map(([l, v]: any) => <span key={l}><span style={{ display: "block", fontSize: "clamp(32px, 6cqw, 76px)", letterSpacing: "-0.04em" }}><Roll value={two(v)} /></span><span style={{ color: c.dim }}>{l}</span></span>)}</div></div></div></Sect>
}
addPropertyControls(Countdown, {
    brand: { type: ControlType.String, title: "Brand", defaultValue: "Halfpast" },
    title: { type: ControlType.String, title: "Title", defaultValue: "Opening at 3 AM" },
    text: { type: ControlType.String, title: "Text", defaultValue: "Leave your email. We will wake you, gently." },
    date: { type: ControlType.String, title: "Date", defaultValue: "2027-03-09T03:00:00Z" },
    hint: { type: ControlType.String, title: "Hint", defaultValue: "Your email" },
    action: { type: ControlType.String, title: "Action", defaultValue: "Wake me" },
    done: { type: ControlType.String, title: "Done", defaultValue: "Good night. We will write." },
    scene: { type: ControlType.Enum, title: "Scene", options: artNames, optionTitles: artNames, defaultValue: "moon" },
    seed: { type: ControlType.Number, title: "Seed", defaultValue: 4, min: 0, max: 100, step: 1 },
    image: { type: ControlType.ResponsiveImage, title: "Image" },
    full: { type: ControlType.Boolean, title: "Full", defaultValue: true },
})
const box: React.CSSProperties = { ...type, width: "100%", color: c.text, colorScheme: "dark", position: "relative", boxSizing: "border-box" }
/**
 * Float Field: A text field whose label glides up when you type, with a calm error line.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 400
 */
export function FloatField({ label = "Work email", value = "", kind = "email" as "text" | "email" | "url", error = "That does not look like an email yet", good = "Looks right", style }: any) {
  const [v, setV] = React.useState(value), [on, setOn] = React.useState(false), [left, setLeft] = React.useState(false)
  const id = React.useId(), high = on || v !== ""
  const ok = kind === "email" ? /^\S+@\S+\.\S+$/.test(v) : kind === "url" ? /^(https?:\/\/)?[\w-]+(\.[\w-]+)+/.test(v) : v.trim().length > 1
  const bad = left && !on && v !== "" && !ok
  return (
    <div style={{ ...style, ...box }}>
      <div style={{ position: "relative" }}>
        <label htmlFor={id} style={{ position: "absolute", left: 14, top: 18, color: bad ? c.bad : on ? c.arc : c.dim, pointerEvents: "none", transformOrigin: "0 0", transform: high ? "translateY(-10px) scale(.82)" : "none", transition: "transform .24s " + curve + ", color .2s" }}>{label}</label>
        <input id={id} className="kit-field" type={kind} value={v} onFocus={() => setOn(true)} onBlur={() => { setOn(false); setLeft(true) }} onChange={(e) => setV(e.target.value)} aria-invalid={bad} aria-describedby={id + "n"} style={{ ...field, height: 56, padding: "18px 44px 0 14px", borderColor: bad ? c.bad : c.strong }} />
        <span aria-hidden style={{ position: "absolute", right: 16, top: 20, color: c.good, opacity: ok ? 1 : 0, transform: ok ? "none" : "scale(.4)", transition: "all .28s " + curve }}><Ico name="check" /></span>
      </div>
      <div id={id + "n"} role="status" style={{ ...small, minHeight: 20, marginTop: 6, color: bad ? c.bad : c.dim }}><span key={bad ? "b" : ok ? "g" : ""} style={{ ...enter, display: "block" }}>{bad ? error : ok ? good : ""}</span></div>
    </div>
  )
}
addPropertyControls(FloatField, {
    label: { type: ControlType.String, title: "Label", defaultValue: "Work email" },
    value: { type: ControlType.String, title: "Value", defaultValue: "" },
    kind: { type: ControlType.Enum, title: "Kind", options: ["text","email","url"], optionTitles: ["Text","Email","Url"], defaultValue: "email" },
    error: { type: ControlType.String, title: "Error", defaultValue: "That does not look like an email yet" },
    good: { type: ControlType.String, title: "Good", defaultValue: "Looks right" },
})
const t18: React.CSSProperties = { fontSize: 18, lineHeight: "24px", letterSpacing: "-0.01em" }
/**
 * Product Card: The bag button slides up on hover and ticks when added.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 400
 */
export function ProductCard({ name = "Low lamp", note = "Powder-coated steel", price = "$148", tag = "New", action = "Add to bag", done = "In your bag", image = "", scene = "object", seed = 1, style }: any) {
  const [on, setOn] = React.useState(false), [hot, setHot] = React.useState(false), [touch, setTouch] = React.useState(false), show = hot || on || touch
  React.useEffect(() => setTouch(window.matchMedia("(hover: none)").matches), [])
  return (
    <div data-art="" onPointerEnter={() => setHot(true)} onPointerLeave={() => setHot(false)} style={{ ...style, ...type, color: c.text, width: "100%" }}><Pic image={image} alt={name} scene={scene} seed={seed} px={2.5} ratio="4 / 5"><div style={{ position: "absolute", left: 12, top: 12 }}>{tag && <Tag tone="hot" style={{ background: c.wash }}>{tag}</Tag>}</div>
      <div style={{ position: "absolute", left: 12, right: 12, bottom: 12 }}><button type="button" className="kit-btn" aria-pressed={on} onFocus={() => setHot(true)} onBlur={() => setHot(false)} onClick={() => setOn(!on)} style={{ ...button("main"), width: "100%", height: 44, background: on ? c.wash : c.arc, color: on ? c.arc : c.ink, transform: show ? "none" : "translateY(12px)", opacity: show ? 1 : 0, transition: "transform .4s " + curve + ", opacity .25s, background-color .25s" }}><Ico name={on ? "check" : "bag"} size={14} />{on ? done : action}</button></div></Pic>
      <div style={{ ...between, alignItems: "flex-start", padding: "14px 0 0" }}><span><span style={{ ...t18, display: "block" }}>{name}</span><span style={{ color: c.dim }}>{note}</span></span><span style={{ ...t18, ...num }}>{price}</span></div></div>
  )
}
addPropertyControls(ProductCard, {
    name: { type: ControlType.String, title: "Name", defaultValue: "Low lamp" },
    note: { type: ControlType.String, title: "Note", defaultValue: "Powder-coated steel" },
    price: { type: ControlType.String, title: "Price", defaultValue: "$148" },
    tag: { type: ControlType.String, title: "Tag", defaultValue: "New" },
    action: { type: ControlType.String, title: "Action", defaultValue: "Add to bag" },
    done: { type: ControlType.String, title: "Done", defaultValue: "In your bag" },
    image: { type: ControlType.ResponsiveImage, title: "Image" },
    scene: { type: ControlType.Enum, title: "Scene", options: artNames, optionTitles: artNames, defaultValue: "object" },
    seed: { type: ControlType.Number, title: "Seed", defaultValue: 1, min: 0, max: 100, step: 1 },
})
const frame: React.CSSProperties = { ...card, padding: 20, overflow: "visible" }
const Head = ({ title, note, children }: any) => <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 18 }}><span><span style={{ display: "block", fontSize: 18, lineHeight: "24px" }}>{title}</span>{note && <span style={{ color: c.dim }}>{note}</span>}</span>{children}</div>
const useKeys = (n: number, at: number, set: (k: number) => void) => ({ tabIndex: 0, "data-kp": "", onKeyDown: (e: any) => { if (e.key === "ArrowRight") { e.preventDefault(); set(Math.min(n - 1, at + 1)) } if (e.key === "ArrowLeft") { e.preventDefault(); set(Math.max(0, at < 0 ? n - 1 : at - 1)) } if (e.key === "Escape") set(-1) } })
/**
 * Bar Chart: Bars that rise in turn. The one you point at speaks up.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 400
 */
export function BarChart({ title = "Notes per day", labels = "Mon, Tue, Wed, Thu, Fri, Sat, Sun", data = "46, 58, 39, 72, 64, 88, 51", unit = "notes", tall: height = 240, style }: any) {
  const [ref, on] = useReveal(), d = nums(data), lb = words(labels), max = Math.max(...d, 1), best = d.indexOf(max), [at, setAt] = React.useState(-1), k = at < 0 ? best : at, avg = d.reduce((a, b) => a + b, 0) / (d.length || 1)
  return <div ref={ref} style={{ ...style, ...frame }}><Head title={title} note={at < 0 ? "Busiest on " + lb[best] : lb[k]}><span style={{ fontSize: 28 }}><Roll value={String(d[k])} /><span style={{ fontSize: 14, color: c.dim, marginLeft: 6 }}>{unit}</span></span></Head><div {...useKeys(d.length, at, setAt)} role="img" aria-label={title + ": " + lb.map((l, i) => l + " " + d[i]).join(", ")} onPointerLeave={() => setAt(-1)} style={{ position: "relative", display: "flex", gap: "clamp(4px, 1.500%, 10px)", height }}>{d.map((v, i) => <div key={i} onPointerEnter={() => setAt(i)} onPointerDown={() => setAt(i)} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", textAlign: "center", ...small, color: i === k ? c.text : c.dim, transition: "color .2s" }}><div style={{ flex: 1, position: "relative" }}><span style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: (v / max) * 100 + "%", background: i === k ? c.arc : c.control, transformOrigin: "0 100%", transform: on ? "none" : "scaleY(0)", transition: "transform .9s " + curve + " " + i * 60 + "ms, background-color .25s" }} /></div><span style={{ paddingTop: 8 }}>{lb[i]}</span></div>)}<div aria-hidden style={{ position: "absolute", left: 0, right: 0, bottom: "calc(28px + (100% - 28px) * " + avg / max + ")", borderTop: "1px dashed " + c.strong, clipPath: on ? "inset(-20px 0 0 0)" : "inset(-20px 100% 0 0)", transition: "clip-path 1s " + curve + " .6s", pointerEvents: "none" }}><span style={{ ...small, position: "absolute", right: 0, bottom: 2, background: c.surface, padding: "0 4px" }}>Average {Math.round(avg)}</span></div></div></div>
}
addPropertyControls(BarChart, {
    title: { type: ControlType.String, title: "Title", defaultValue: "Notes per day" },
    labels: { type: ControlType.String, title: "Labels", defaultValue: "Mon, Tue, Wed, Thu, Fri, Sat, Sun" },
    data: { type: ControlType.String, title: "Data", defaultValue: "46, 58, 39, 72, 64, 88, 51" },
    unit: { type: ControlType.String, title: "Unit", defaultValue: "notes" },
    tall: { type: ControlType.Number, title: "Tall", defaultValue: 240, min: 0, max: 2400, step: 1 },
})
/**
 * Target Bars: Thin bars against a mark, for goals that are nearly there.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 400
 */
export function TargetBars({ title = "This quarter", items = [{ name: "New sites", value: 46, goal: 50, max: 70 }, { name: "Notes read", value: 91, goal: 85, max: 100 }, { name: "Calls avoided", value: 320, goal: 400, max: 500 }, { name: "Days without a gap", value: 23, goal: 20, max: 31 }], style }: any) {
  const [ref, on] = useReveal()
  return <div ref={ref} style={{ ...style, ...frame }}><Head title={title} note={items.filter((i: any) => i.value >= i.goal).length + " of " + items.length + " goals met"} />{items.map((i: any, k: number) => { const y = i.value >= i.goal; return <div key={k} style={{ padding: "12px 0", ...rise(k, on) }}><div style={{ ...between, marginBottom: 10 }}><span>{i.name}</span><span style={{ ...num, color: c.dim }}><span style={{ color: y ? c.good : c.text }}>{i.value}</span> of {i.goal}</span></div><div role="img" aria-label={i.value + " of a goal of " + i.goal} style={{ position: "relative", height: 14, background: c.control }}><span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: ((i.goal * 0.75) / i.max) * 100 + "%", background: mix(c.text, 6) }} /><span style={{ position: "absolute", left: 0, top: 4, height: 6, width: (i.value / i.max) * 100 + "%", background: y ? c.good : c.arc, transformOrigin: "0 0", transform: on ? "none" : "scaleX(0)", transition: "transform 1.1s " + curve + " " + (150 + k * 90) + "ms" }} /><span style={{ position: "absolute", left: (i.goal / i.max) * 100 + "%", top: -4, height: 22, width: 2, background: c.text, transform: on ? "none" : "scaleY(0)", transition: "transform .4s " + curve + " " + (700 + k * 90) + "ms" }} /></div></div> })}</div>
}
addPropertyControls(TargetBars, {
    title: { type: ControlType.String, title: "Title", defaultValue: "This quarter" },
    items: { type: ControlType.Array, title: "Items", control: { type: ControlType.Object, controls: { name: { type: ControlType.String, title: "Name", defaultValue: "New sites" }, value: { type: ControlType.Number, title: "Value", defaultValue: 46, min: 0, max: 3200, step: 1 }, goal: { type: ControlType.Number, title: "Goal", defaultValue: 50, min: 0, max: 4000, step: 1 }, max: { type: ControlType.Number, title: "Max", defaultValue: 70, min: 0, max: 5000, step: 1 } } }, defaultValue: [{"name":"New sites","value":46,"goal":50,"max":70},{"name":"Notes read","value":91,"goal":85,"max":100},{"name":"Calls avoided","value":320,"goal":400,"max":500},{"name":"Days without a gap","value":23,"goal":20,"max":31}] },
})
const arc = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) => { const p = (r: number, a: number) => (cx + Math.sin(a) * r).toFixed(2) + " " + (cy - Math.cos(a) * r).toFixed(2), big = a1 - a0 > Math.PI ? 1 : 0; return "M" + p(r1, a0) + "A" + r1 + " " + r1 + " 0 " + big + " 1 " + p(r1, a1) + "L" + p(r0, a1) + "A" + r0 + " " + r0 + " 0 " + big + " 0 " + p(r0, a0) + "Z" }
/**
 * Radar Chart: Two shapes on one web, to see where they differ.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 400
 */
export function RadarChart({ title = "Strengths by team", axes = "Speed, Care, Notes, Rest, Swaps, Training", items = [{ name: "Harbor", data: "82, 64, 90, 48, 71, 60" }, { name: "Mill Road", data: "58, 88, 62, 79, 50, 84" }], style }: any) {
  const [ref, on] = useReveal(), ax = words(axes), n = ax.length, g = useTween(on ? 1 : 0, 1000), [at, setAt] = React.useState(-1), P = (i: number, v: number) => { const a = (i / n) * Math.PI * 2; return [150 + Math.sin(a) * v * 1.05, 130 - Math.cos(a) * v * 1.05] }, col = [c.arc, c.text]
  return <div ref={ref} style={{ ...style, ...frame }}><Head title={title}><div style={{ display: "flex", gap: 14 }}>{items.map((i: any, k: number) => <button key={k} type="button" data-kp="" onPointerEnter={() => setAt(k)} onPointerLeave={() => setAt(-1)} onFocus={() => setAt(k)} onBlur={() => setAt(-1)} style={{ ...bare, ...row, gap: 8, color: c.soft }}><span style={{ width: 10, height: 10, background: col[k] }} />{i.name}</button>)}</div></Head><svg role="img" aria-label={items.map((i: any) => i.name + ": " + ax.map((a, k) => a + " " + nums(i.data)[k]).join(", ")).join(". ")} viewBox="0 0 300 262" style={{ display: "block", width: "100%", maxWidth: 400, margin: "0 auto" }}>{[25, 50, 75, 100].map((r) => <path key={r} d={"M" + ax.map((_, i) => P(i, r).join(" ")).join("L") + "Z"} fill="none" stroke={c.line} />)}{ax.map((a, i) => { const [x, y] = P(i, 100), [tx, ty] = P(i, 113); return <g key={a}><path d={"M150 130L" + x + " " + y} stroke={c.line} /><text x={tx} y={ty + 4} textAnchor={Math.abs(tx - 150) < 8 ? "middle" : tx > 150 ? "start" : "end"} fill={c.dim} style={{ ...type, fontSize: 11 }}>{a}</text></g> })}{items.map((i: any, k: number) => { const d = nums(i.data), y = at < 0 || at === k; return <g key={k} style={{ opacity: y ? 1 : 0.2, transition: "opacity .25s" }}><path d={"M" + ax.map((_, j) => P(j, (d[j] || 0) * g).join(" ")).join("L") + "Z"} fill={mix(col[k % 2], 14)} stroke={col[k % 2]} strokeWidth="1.500" strokeDasharray={k ? "4 3" : undefined} />{ax.map((_, j) => { const [x, z] = P(j, (d[j] || 0) * g); return <rect key={j} x={x - 2.5} y={z - 2.5} width="5" height="5" fill={col[k % 2]} /> })}</g> })}</svg></div>
}
addPropertyControls(RadarChart, {
    title: { type: ControlType.String, title: "Title", defaultValue: "Strengths by team" },
    axes: { type: ControlType.String, title: "Axes", defaultValue: "Speed, Care, Notes, Rest, Swaps, Training" },
    items: { type: ControlType.Array, title: "Items", control: { type: ControlType.Object, controls: { name: { type: ControlType.String, title: "Name", defaultValue: "Harbor" }, data: { type: ControlType.String, title: "Data", defaultValue: "82, 64, 90, 48, 71, 60" } } }, defaultValue: [{"name":"Harbor","data":"82, 64, 90, 48, 71, 60"},{"name":"Mill Road","data":"58, 88, 62, 79, 50, 84"}] },
})
const css = `.kp-dash{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;align-items:stretch}.kp-dash>*{min-width:0;display:grid;grid-template-columns:minmax(0,1fr)}${[3, 4, 5, 6, 7, 8, 9, 12].map((n) => ".kp-s" + n + "{grid-column:span " + n + "}").join("")}@container (max-width:980px){.kp-dash>.kp-s3,.kp-dash>.kp-s4,.kp-dash>.kp-s5,.kp-dash>.kp-s6{grid-column:span 6}.kp-dash>.kp-s7,.kp-dash>.kp-s8,.kp-dash>.kp-s9{grid-column:span 12}}@container (max-width:600px){.kp-dash>*{grid-column:span 12 !important}.kp-dash>.kp-half{grid-column:span 6 !important}}`
const T = ({ s = 4, half, children }: any) => <div className={"kp-s" + s + (half ? " kp-half" : "")}>{children}</div>
const Panel = ({ title, note, side, children, pad = true }: any) => <div style={{ ...card, display: "flex", flexDirection: "column" }}><div style={{ ...between, padding: "18px 20px 14px" }}><span><span style={{ display: "block", fontSize: 18, lineHeight: "24px" }}>{title}</span>{note && <span style={{ color: c.dim }}>{note}</span>}</span>{side}</div><div style={{ flex: 1, padding: pad ? "0 20px 20px" : 0 }}>{children}</div></div>
function Shell({ brand, nav, title, action, ranges = "7 days, 30 days, 90 days", style, children }: any) {
  const [ref, w] = useWidth(1200), slim = w < 720, [on, setOn] = React.useState(0), [k, setK] = React.useState(0), id = React.useId(), r = words(ranges)
  return <MotionConfig reducedMotion="user"><div ref={ref} style={{ ...style, ...type, display: "flex", flexDirection: slim ? "column" : "row", width: "100%", background: c.page, color: c.text, colorScheme: "dark" }}><style>{css}</style>
    <aside className="kp-hide" style={{ position: slim ? "static" : "sticky", top: 0, alignSelf: "flex-start", width: slim ? "100%" : w < 1000 ? 64 : 208, height: slim ? "auto" : "min(100vh, 860px)", flex: "none", boxSizing: "border-box", display: "flex", flexDirection: slim ? "row" : "column", borderRight: slim ? 0 : line, borderBottom: slim ? line : 0, overflowX: "auto" }}><div style={{ height: 64, padding: "0 20px", display: "flex", alignItems: "center", flex: "none" }}><Mark name={!slim && w >= 1000 ? brand : ""} /></div><nav aria-label="Main" style={{ display: "flex", flexDirection: slim ? "row" : "column", gap: 2, padding: 8 }}>{nav.map(([l, i]: string[], n: number) => <button key={l} type="button" data-kp="" aria-label={l} aria-current={n === on ? "page" : undefined} onClick={() => setOn(n)} style={{ ...bare, ...row, gap: 14, position: "relative", height: 42, padding: "0 16px", whiteSpace: "nowrap", color: n === on ? c.arc : c.soft, transition: "color .2s" }}>{n === on && <motion.span layoutId={id} transition={spring} style={{ position: "absolute", inset: 0, background: c.wash }} />}<span style={{ position: "relative" }}><Ico name={i} /></span>{!slim && w >= 1000 && <span style={{ position: "relative" }}>{l}</span>}</button>)}</nav></aside>
    <div style={{ flex: 1, minWidth: 0, containerType: "inline-size" }}><header style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 64, padding: "10px 16px", boxSizing: "border-box", borderBottom: line }}><h1 style={{ ...type, margin: 0, fontSize: 24, lineHeight: "30px", letterSpacing: "-0.03em" }}>{title}</h1><div style={{ ...row, gap: 8 }}>{r.length > 1 && <div role="group" aria-label="Range" style={{ display: "flex", border: line }}>{r.map((x, n) => <button key={x} type="button" data-kp="" aria-pressed={n === k} onClick={() => setK(n)} style={{ ...bare, position: "relative", height: 36, padding: "0 12px", whiteSpace: "nowrap", color: n === k ? c.arc : c.dim, transition: "color .2s" }}>{n === k && <motion.span layoutId={id + "r"} transition={spring} style={{ position: "absolute", inset: 0, background: c.wash }} />}<span style={{ position: "relative" }}>{x}</span></button>)}</div>}{!slim && action && <Btn size={38} kind="solid" icon="plus">{action}</Btn>}</div></header><main className="kp-dash" style={{ padding: 8 }}>{children(k)}</main></div></div></MotionConfig>
}
const jobs = [["Roster import", 0, 4, 3, 100], ["Voice notes", 2, 7, 6, 70], ["Swap requests", 5, 5, 12, 45], ["Night theme", 7, 3, 9, 20], ["Reports, v2", 8, 5, 14, 0], ["Launch week", 12, 2, 4, 0]] as any[]
/**
 * Project Dashboard: A timeline of work with a line for today, and who has too much.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export function ProjectDashboard({ brand = "Halfpast", title = "Spring release", action = "New task", weeks = 14, today = 6.4, style }: any) {
  const [ref, on] = useReveal(), [at, setAt] = React.useState(1), j = jobs[at], x = (v: number) => (v / weeks) * 100 + "%"
  return <Shell brand={brand} title={title} action={action} ranges="Plan" style={style} nav={[["Plan", "day"], ["Tasks", "check"], ["Team", "people"], ["Files", "file"], ["Notes", "mail"]]}>{() => <>
    <T s={12}><Panel title="Plan" note={j[0] + ", " + (j[4] === 100 ? "done" : j[4] + "% done")} side={<Tag tone="hot">Week {Math.floor(today) + 1} of {weeks}</Tag>}><div ref={ref} className="kp-hide" style={{ overflowX: "auto" }}><div style={{ position: "relative", minWidth: 620 }}><div aria-hidden style={{ display: "flex", ...small, ...num, marginBottom: 8, paddingLeft: 130 }}>{Array.from({ length: weeks }, (_, i) => <span key={i} style={{ flex: 1, borderLeft: line, paddingLeft: 6 }}>{i + 1}</span>)}</div>{jobs.map((r, i) => <button key={r[0]} type="button" data-kp="" aria-pressed={i === at} onClick={() => setAt(i)} onPointerEnter={() => setAt(i)} style={{ ...bare, display: "flex", alignItems: "center", width: "100%", height: 46, borderTop: line }}><span style={{ width: 130, flex: "none", ...row, gap: 10, color: i === at ? c.text : c.soft }}><Face name="" seed={r[3]} size={24} />{r[0].split(",")[0]}</span><span style={{ position: "relative", flex: 1, height: 26 }}><span style={{ position: "absolute", left: x(r[1]), width: x(r[2]), top: 0, bottom: 0, background: c.control, outline: "1px solid " + (i === at ? c.arc : "transparent"), overflow: "hidden", clipPath: on ? "inset(-1px)" : "inset(0 100% 0 0)", transition: "clip-path .9s " + curve + " " + i * 90 + "ms, outline-color .2s" }}><span style={{ position: "absolute", inset: 0, width: r[4] + "%", background: r[4] === 100 ? c.strong : c.arc }} /></span></span></button>)}<span aria-label="Today" style={{ position: "absolute", top: 22, bottom: 0, left: "calc(130px + (100% - 130px) * " + today / weeks + ")", width: 1, background: c.bad }}><span style={{ position: "absolute", top: -4, left: -3, width: 7, height: 7, background: c.bad }} /></span></div></div></Panel></T>
    <T s={4}><BarChart title="Tasks closed" labels="W1, W2, W3, W4, W5, W6, W7" data="8, 14, 11, 19, 16, 24, 9" unit="tasks" tall={210} /></T><T s={4}><RadarChart title="Load by person" axes="Design, Code, Notes, Calls, Tests, Planning" items={[{ name: "Ines", data: "88, 40, 72, 60, 35, 80" }, { name: "Tomas", data: "30, 92, 45, 38, 84, 50" }]} /></T><T s={4}><TargetBars title="Before launch" items={[{ name: "Tasks done", value: 101, goal: 140, max: 160 }, { name: "Bugs fixed", value: 46, goal: 44, max: 60 }, { name: "Pages written", value: 9, goal: 16, max: 20 }]} /></T></>}</Shell>
}
addPropertyControls(ProjectDashboard, {
    brand: { type: ControlType.String, title: "Brand", defaultValue: "Halfpast" },
    title: { type: ControlType.String, title: "Title", defaultValue: "Spring release" },
    action: { type: ControlType.String, title: "Action", defaultValue: "New task" },
    weeks: { type: ControlType.Number, title: "Weeks", defaultValue: 14, min: 0, max: 140, step: 1 },
    today: { type: ControlType.Number, title: "Today", defaultValue: 6.4, min: 0, max: 100, step: 0.1 },
})