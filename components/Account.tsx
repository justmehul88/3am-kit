import * as React from "react"
import { addPropertyControls } from "framer"
import { c, card, type, row, between, strong, small, num, bare, button, field, Icon, S, N, L, useReveal, rise, enter, D } from "./Kit.tsx"

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function WorkList(props: any) {
    const [ref, shown] = useReveal()
    const { title, items = [], placeholder, style } = props
    const [list, setList] = React.useState<any[]>(items.map((i: any) => ({ ...i })))
    const [text, setText] = React.useState("")
    const key = JSON.stringify(items)
    React.useEffect(() => setList(items.map((i: any) => ({ ...i }))), [key])
    const left = list.filter((i) => !i.done).length
    return (
        <div ref={ref} style={{ ...style, ...card }}><div style={{ ...between, padding: "18px 20px 8px" }}><span style={strong}>{title}</span><span style={{ ...small, ...num }}>{left} left</span></div>
            {list.map((i, k) => <label key={k} className="kit-row" style={{ ...row, gap: 12, minHeight: 42, padding: "0 20px", cursor: "pointer", ...rise(k, shown) }}><input type="checkbox" checked={i.done} onChange={() => setList(list.map((x, j) => (j === k ? { ...x, done: !x.done } : x)))} style={{ width: 18, height: 18, margin: 0, accentColor: c.arc }} /><span style={{ flex: 1, color: i.done ? c.dim : c.text, textDecoration: i.done ? "line-through" : "none" }}>{i.label}</span><span style={small}>{i.due}</span></label>)}
            <form onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; setList([...list, { label: text.trim(), due: "Today", done: false }]); setText("") }} style={{ ...row, borderTop: "1px solid " + c.line, padding: "4px 20px", marginTop: 8, color: c.dim }}><Icon name="plus" /><input value={text} onChange={(e) => setText(e.target.value)} aria-label={placeholder} placeholder={placeholder} style={{ ...type, fontSize: 16, flex: 1, minWidth: 0, height: 40, border: 0, background: "transparent", color: c.text }} /></form>
        </div>
    )
}
addPropertyControls(WorkList, D({ title: S("Title", "Before the open day"), placeholder: S("Hint", "Add something"), items: L("Items", { label: S("Label", "Task"), due: S("Due", ""), done: { type: "boolean", title: "Done", defaultValue: false } }, [{ label: "Print name badges", due: "Mon", done: true }, { label: "Confirm the caterer", due: "Tue", done: false }, { label: "Test the projector", due: "Wed", done: false }, { label: "Send the parking map", due: "Thu", done: false }]) }, { title: "Heading above the list.", placeholder: "Hint inside the add field.", items: "Tasks shown at the start." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function WorkspaceSwitcher(props: any) {
    const { spaces = [], action, style } = props
    const [open, setOpen] = React.useState(true)
    const [on, setOn] = React.useState(0)
    const now = spaces[on] || { name: "Workspace", note: "" }
    const badge = (n: string, hot: boolean) => <span aria-hidden style={{ width: 32, height: 32, borderRadius: 0, flex: "none", display: "grid", placeItems: "center", fontWeight: 400, background: hot ? c.wash : c.control, color: hot ? c.arc : c.text }}>{n.slice(0, 1)}</span>
    return (
        <div style={{ ...style, ...type, color: c.text, width: "100%" }}><button type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={{ ...bare, ...card, ...row, padding: 10, borderRadius: 0 }}>{badge(now.name, true)}<span style={{ flex: 1, minWidth: 0 }}><span style={{ ...strong, display: "block" }}>{now.name}</span><span style={small}>{now.note}</span></span><span style={{ color: c.dim, transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}><Icon name="chevron" /></span></button>
            {open && <div style={{ ...card, background: c.raised, marginTop: 6, padding: 6, borderRadius: 0, animation: "kit-in .16s cubic-bezier(.2,.8,.2,1) both" }}>{spaces.map((s: any, i: number) => <button key={i} type="button" aria-pressed={i === on} onClick={() => setOn(i)} style={{ ...bare, ...row, width: "100%", boxSizing: "border-box", padding: 6, borderRadius: 0 }}>{badge(s.name, i === on)}<span style={{ flex: 1 }}>{s.name}</span>{i === on && <Icon name="check" color={c.arc} />}</button>)}<button type="button" style={{ ...bare, ...row, width: "100%", boxSizing: "border-box", padding: "10px 14px", marginTop: 4, borderTop: "1px solid " + c.line, color: c.soft }}><Icon name="plus" />{action}</button></div>}
        </div>
    )
}
addPropertyControls(WorkspaceSwitcher, D({ action: S("Button", "New workspace"), spaces: L("Spaces", { name: S("Name", "Workspace"), note: S("Note", "") }, [{ name: "Harbor Office", note: "9 people" }, { name: "Mill Studio", note: "4 people" }, { name: "Personal", note: "Only you" }]) }, { action: "Text of the last row, used to add a space.", spaces: "Workspaces to choose from." }))

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export function ActionDock(props: any) {
    const { items = [], style } = props
    const [on, setOn] = React.useState(0)
    return <div role="toolbar" aria-label="Actions" style={{ ...style, ...card, width: "max-content", display: "flex", gap: 4, padding: 6, background: c.raised, boxShadow: "none" }}>{items.map((i: any, k: number) => <button key={k} type="button" aria-pressed={k === on} aria-label={i.label} onClick={() => setOn(k)} style={{ ...button("quiet"), height: 44, gap: 0, padding: k === on ? "0 14px" : "0 12px", transition: "padding .28s cubic-bezier(.2,.8,.2,1), background-color .2s cubic-bezier(.2,.8,.2,1), color .2s cubic-bezier(.2,.8,.2,1), border-color .2s cubic-bezier(.2,.8,.2,1)", background: k === on ? c.wash : "transparent", color: k === on ? c.arc : c.soft }}><Icon name={i.icon} size={18} /><span aria-hidden style={{ display: "grid", gridTemplateColumns: k === on ? "1fr" : "0fr", opacity: k === on ? 1 : 0, transition: "grid-template-columns .28s cubic-bezier(.2,.8,.2,1), opacity .2s cubic-bezier(.2,.8,.2,1)" }}><span style={{ overflow: "hidden", minWidth: 0 }}><span style={{ paddingLeft: 8 }}>{i.label}</span></span></span></button>)}</div>
}
const icons = { type: "enum", title: "Icon", options: ["home", "people", "file", "gear", "bell", "lock", "chart", "card", "star", "search", "plus", "mic"], defaultValue: "home" } as any
addPropertyControls(ActionDock, D({ items: L("Items", { label: S("Label", "Action"), icon: icons }, [{ label: "Search", icon: "search" }, { label: "New", icon: "plus" }, { label: "Files", icon: "file" }, { label: "Alerts", icon: "bell" }, { label: "Settings", icon: "gear" }]) }, { items: "Buttons in the dock, from left to right." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function SignInForm(props: any) {
    const { title, note, action, other, done, style } = props
    const [mail, setMail] = React.useState("")
    const [state, setState] = React.useState<"" | "bad" | "sent">("")
    const id = React.useId()
    const submit = (e: React.FormEvent) => { e.preventDefault(); setState(/^\S+@\S+\.\S+$/.test(mail) ? "sent" : "bad") }
    return (
        <div style={{ ...style, ...card, padding: 28 }}><div style={{ fontSize: 24, lineHeight: "1.25em", fontWeight: 400, letterSpacing: "-0.025em" }}>{title}</div><div style={{ color: c.soft, margin: "6px 0 24px" }}>{note}</div>
            {state === "sent" ? <div role="status" style={{ ...row, ...enter, alignItems: "flex-start", padding: 16, borderRadius: 0, background: c.raised }}><Icon name="check" color={c.good} size={18} /><span>{done} <span style={{ overflowWrap: "anywhere" }}>{mail}</span>. <button type="button" onClick={() => setState("")} style={{ ...bare, color: c.arc }}>Change</button></span></div> : <form noValidate onSubmit={submit}><label htmlFor={id} style={{ display: "block", marginBottom: 6 }}>Email</label><input id={id} type="email" autoComplete="email" value={mail} aria-invalid={state === "bad"} aria-describedby={id + "e"} onChange={(e) => { setMail(e.target.value); setState("") }} style={{ ...field, borderColor: state === "bad" ? c.bad : c.strong, animation: state === "bad" ? "kit-shake .16s linear 2" : undefined }} /><div id={id + "e"} role="alert" style={{ minHeight: 20, margin: "4px 0 8px", fontSize: 13, color: c.bad }}>{state === "bad" ? <span style={{ ...enter, display: "block" }}>Enter an email like name@site.com</span> : ""}</div><button type="submit" style={{ ...button("main"), width: "100%", height: 44 }}>{action}</button><button type="button" style={{ ...button("quiet"), width: "100%", height: 44, marginTop: 8 }}><Icon name="lock" />{other}</button></form>}
        </div>
    )
}
addPropertyControls(SignInForm, D({ title: S("Title", "Welcome back"), note: S("Note", "We will email you a link. No password."), action: S("Button", "Email me a link"), other: S("Second Button", "Use a passkey"), done: S("After", "Check the inbox for") }, { title: "Heading of the form.", note: "Line under the heading.", action: "Text of the main button.", other: "Text of the second way to sign in.", done: "Message after the form is sent." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function SettingsMenu(props: any) {
    const { items = [], placeholder, style } = props
    const [q, setQ] = React.useState("")
    const [on, setOn] = React.useState(0)
    const now = items[on]
    const list = items.map((i: any, k: number) => ({ ...i, k })).filter((i: any) => (i.label + i.note).toLowerCase().includes(q.toLowerCase()))
    return (
        <div style={{ ...style, ...card, display: "flex", flexWrap: "wrap" }}><div style={{ flex: "1 1 200px", padding: 10 }}><input value={q} onChange={(e) => setQ(e.target.value)} aria-label={placeholder} placeholder={placeholder} style={{ ...field, height: 40, marginBottom: 8 }} />{list.map((i: any) => <button key={i.k} type="button" aria-pressed={i.k === on} onClick={() => setOn(i.k)} style={{ ...bare, ...row, width: "100%", height: 38, boxSizing: "border-box", padding: "0 10px", borderRadius: 0, background: i.k === on ? c.control : "transparent", color: i.k === on ? c.text : c.soft }}><Icon name={i.icon} />{i.label}</button>)}{!list.length && <div style={{ padding: 10, color: c.dim }}>No setting with that name.</div>}</div>
            {now && <div key={on} style={{ flex: "1.3 1 220px", padding: 22, background: c.raised, animation: "kit-in .2s cubic-bezier(.2,.8,.2,1) both" }}><Icon name={now.icon} size={22} color={c.arc} /><div style={{ ...strong, fontSize: 18, margin: "14px 0 6px" }}>{now.label}</div><div style={{ color: c.soft, lineHeight: "1.55em" }}>{now.note}</div></div>}
        </div>
    )
}
addPropertyControls(SettingsMenu, D({ placeholder: S("Hint", "Find a setting"), items: L("Items", { label: S("Label", "Setting"), note: S("Note", "", true), icon: icons }, [{ label: "Profile", icon: "people", note: "Your name, photo and the time zone others see." }, { label: "Alerts", icon: "bell", note: "Choose what reaches you, and when it stays quiet." }, { label: "Security", icon: "lock", note: "Passkeys, devices and recent sign-ins." }, { label: "Billing", icon: "card", note: "Your plan, receipts and payment method." }, { label: "Usage", icon: "chart", note: "How much of your plan the team has used." }]) }, { placeholder: "Hint inside the search field.", items: "Settings pages in the list." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function AccountForm(props: any) {
    const { title, name, mail, danger, style } = props
    const [value, setValue] = React.useState(name)
    const [saved, setSaved] = React.useState(name)
    const [sure, setSure] = React.useState(false)
    const id = React.useId()
    React.useEffect(() => { setValue(name); setSaved(name) }, [name])
    const dirty = value.trim() !== saved && value.trim() !== ""
    return (
        <div style={{ ...style, ...card }}><form onSubmit={(e) => { e.preventDefault(); if (dirty) setSaved(value.trim()) }} style={{ padding: 22 }}><div style={{ ...strong, fontSize: 18, marginBottom: 18 }}>{title}</div><label htmlFor={id} style={{ display: "block", marginBottom: 6 }}>Name</label><input id={id} value={value} onChange={(e) => setValue(e.target.value)} style={field} /><div style={{ ...between, marginTop: 18 }}><span><span style={{ display: "block" }}>Email</span><span style={{ color: c.soft }}>{mail}</span></span><button type="submit" disabled={!dirty} style={{ ...button(dirty ? "main" : "quiet"), opacity: dirty ? 1 : 0.6, transition: "opacity .2s cubic-bezier(.2,.8,.2,1), background-color .2s cubic-bezier(.2,.8,.2,1), border-color .2s cubic-bezier(.2,.8,.2,1), color .2s cubic-bezier(.2,.8,.2,1)", cursor: dirty ? "pointer" : "default" }}>{dirty ? "Save" : "Saved"}</button></div></form>
            <div style={{ ...between, flexWrap: "wrap", padding: "16px 22px", borderTop: "1px solid " + c.line }}><span key={sure ? "y" : "n"} style={{ ...enter, color: sure ? c.text : c.soft }}>{sure ? "Everything will be removed." : danger}</span>{sure ? <span style={{ ...row, ...enter, gap: 8 }}><button type="button" onClick={() => setSure(false)} style={button("quiet")}>Keep it</button><button type="button" onClick={() => setSure(false)} style={{ ...button("quiet"), background: c.bad, color: c.ink }}>Delete</button></span> : <button type="button" onClick={() => setSure(true)} style={{ ...bare, minHeight: 40, color: c.bad }}>Delete</button>}</div>
        </div>
    )
}
addPropertyControls(AccountForm, D({ title: S("Title", "Your account"), name: S("Name", "Tomas Reyes"), mail: S("Email", "tomas@example.com"), danger: S("Danger", "Delete this account") }, { title: "Heading of the form.", name: "Name filled in at the start.", mail: "Email filled in at the start.", danger: "Text of the delete button." }))

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export function CookieNotice(props: any) {
    const { title, text, options = [], style } = props
    const [open, setOpen] = React.useState(false)
    const [on, setOn] = React.useState<boolean[]>(options.map(() => false))
    const [done, setDone] = React.useState("")
    if (done) return <div style={{ ...style, ...card, ...between, padding: "14px 18px", animation: "kit-in .24s cubic-bezier(.2,.8,.2,1) both" }}><span role="status">{done}</span><button type="button" onClick={() => setDone("")} style={{ ...bare, minHeight: 32, color: c.arc }}>Change</button></div>
    return (
        <div style={{ ...style, ...card, padding: 20, background: c.raised, animation: "kit-in .28s cubic-bezier(.2,.8,.2,1) both" }}><div style={strong}>{title}</div><div style={{ color: c.soft, lineHeight: "1.55em", margin: "6px 0 16px" }}>{text}</div>
            {open && <div style={{ marginBottom: 16 }}>{options.map((o: any, i: number) => <label key={i} style={{ ...between, minHeight: 42, borderTop: "1px solid " + c.line, cursor: "pointer" }}><span>{o.label}</span><input type="checkbox" checked={Boolean(on[i])} onChange={() => setOn(options.map((_: any, k: number) => (k === i ? !on[k] : Boolean(on[k]))))} style={{ width: 18, height: 18, margin: 0, accentColor: c.arc }} /></label>)}</div>}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}><button type="button" onClick={() => setDone("Only the needed cookies are on.")} style={{ ...button("main"), flex: "1 1 110px" }}>Decline</button><button type="button" onClick={() => setDone("All cookies are on.")} style={{ ...button("main"), flex: "1 1 110px" }}>Accept</button><button type="button" aria-expanded={open} onClick={() => (open ? setDone("Your choices are saved.") : setOpen(true))} style={{ ...button("quiet"), flex: "1 1 110px" }}>{open ? "Save choices" : "Choose"}</button></div>
        </div>
    )
}
addPropertyControls(CookieNotice, D({ title: S("Title", "Cookies on this site"), text: S("Text", "Some keep the site working. Others help us see which pages are useful.", true), options: L("Options", { label: S("Label", "Cookies") }, [{ label: "Page statistics" }, { label: "Saved preferences" }, { label: "Marketing" }]) }, { title: "Heading of the notice.", text: "What the cookies are for.", options: "Cookie groups people can switch." }))
