import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

interface Item { label: string; group: string; keys: string }
interface Props { placeholder: string; emptyText: string; items: Item[]; background: string; active: string; line: string; text: string; muted: string; font: any; onPick?: () => void; style?: React.CSSProperties }

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function CommandMenu(props: Props) {
    const { placeholder, emptyText, items = [], background, active, line, text, muted, font, onPick, style } = props
    const id = React.useId()
    const [query, setQuery] = React.useState("")
    const [index, setIndex] = React.useState(0)
    const found = items.filter((i) => (i.label + " " + i.group).toLowerCase().includes(query.trim().toLowerCase()))
    const current = Math.min(index, Math.max(0, found.length - 1))
    const onKeyDown = (e: React.KeyboardEvent) => {
        if (!found.length) return
        if (e.key === "ArrowDown") { e.preventDefault(); setIndex((current + 1) % found.length) }
        if (e.key === "ArrowUp") { e.preventDefault(); setIndex((current - 1 + found.length) % found.length) }
        if (e.key === "Enter") { e.preventDefault(); onPick?.() }
    }
    return (
        <div style={{ ...style, width: "100%", background, border: "1px solid " + line, borderRadius: 0, overflow: "hidden", boxSizing: "border-box", color: text, ...font, boxShadow: "none" }}>
            <input role="combobox" aria-expanded="true" aria-controls={id} aria-activedescendant={found.length ? id + "-" + current : undefined} aria-label={placeholder} value={query} placeholder={placeholder} onChange={(e) => { setQuery(e.target.value); setIndex(0) }} onKeyDown={onKeyDown}
                style={{ width: "100%", boxSizing: "border-box", padding: "15px 16px", background: "transparent", border: 0, borderBottom: "1px solid " + line, color: text, outlineOffset: -2, ...font, fontSize: 16 }} />
            <div id={id} role="listbox" aria-label="Results" style={{ padding: 6, minHeight: 4 * 40 }}>
                {found.map((item, i) => (
                    <div key={item.label} id={id + "-" + i} role="option" aria-selected={i === current} onMouseEnter={() => setIndex(i)} onClick={() => onPick?.()}
                        style={{ display: "flex", alignItems: "center", gap: 10, height: 40, padding: "0 10px", borderRadius: 0, cursor: "pointer", background: i === current ? active : "transparent" }}>
                        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.label}</span>
                        <span style={{ color: muted, fontSize: 13 }}>{item.group}</span>
                        {item.keys && <span style={{ color: muted, fontSize: 12, border: "1px solid " + line, borderRadius: 0, padding: "1px 6px" }}>{item.keys}</span>}
                    </div>
                ))}
                {!found.length && <div style={{ padding: "11px 10px", color: muted }}>{emptyText}</div>}
            </div>
        </div>
    )
}

addPropertyControls(CommandMenu, {
    placeholder: { type: ControlType.String, title: "Placeholder", defaultValue: "Find a command" , description: "Hint inside the search field." },
    emptyText: { type: ControlType.String, title: "Empty", defaultValue: "Nothing matches. Try a shorter word." , description: "Shown when nothing matches." },
    items: { type: ControlType.Array, title: "Items", control: { type: ControlType.Object, controls: { label: { type: ControlType.String, title: "Label", defaultValue: "New command" }, group: { type: ControlType.String, title: "Group", defaultValue: "General" }, keys: { type: ControlType.String, title: "Keys", defaultValue: "" } } }, defaultValue: [ { label: "Start a new draft", group: "Create", keys: "N" }, { label: "Invite a reviewer", group: "People", keys: "I" }, { label: "Compare versions", group: "Review", keys: "V" }, { label: "Copy share link", group: "Share", keys: "L" } ] , description: "Commands, with a group and the keys that run them." },
    font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontFamily: "Inter Display", variant: "Regular", fontSize: 14, lineHeight: "1.4em" } as any , description: "Typeface of the menu." },
    background: { type: ControlType.Color, title: "Fill", defaultValue: "var(--token-kHZwha4EM, #22211E)" , description: "Color behind the menu." },
    active: { type: ControlType.Color, title: "Active", defaultValue: "var(--token-LLjI4iQF1, #2C2A25)" , description: "Color of the row in focus." },
    line: { type: ControlType.Color, title: "Border", defaultValue: "var(--token-LLjI4iQF1, #2C2A25)" , description: "Color of the borders." },
    text: { type: ControlType.Color, title: "Text", defaultValue: "var(--token-G8nDZuBz7, #F5F3EE)" , description: "Main text color." },
    muted: { type: ControlType.Color, title: "Muted", defaultValue: "var(--token-h9L8YjGoJ, #A19C90)" , description: "Color of groups and hints." },
    onPick: { type: ControlType.EventHandler, title: "Pick" , description: "Runs when someone chooses a command." },
})
