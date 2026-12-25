import * as React from "react"
import { useIsStaticRenderer } from "framer"

// Search and filters for the Components page. It hides cards that do not match, and works with the cards already on the page.
const ROWS: [string, string, string][] = [
    ["eclipse-hero","eclipse hero a centered headline in front of an eclipse that follows the pointer. header landing section","fx fresh light"],
    ["simple-navbar","simple navbar logo links and a button. folds into a full menu on small screens. navigation header menu","fresh light"],
    ["slim-footer","slim footer one line for small sites with links and a live clock. section","fresh light"],
    ["countdown","countdown coming soon days hours and minutes that roll and one email box. launch timer waitlist","form fresh light"],
    ["lost-page","lost page a 404 with numbers you can only read by moving a light over them. not found error","fx fresh light"],
    ["float-field","float field a text field whose label glides up when you type. input email validation","form fresh light"],
    ["product-card","product card the bag button slides up on hover and ticks when added. shop store ecommerce","fresh light"],
    ["bar-chart","bar chart bars that rise in turn. the one you point at speaks up. column graph","chart fresh light"],
    ["target-bars","target bars thin bars against a mark for goals that are nearly there. bullet progress kpi","chart fresh light"],
    ["radar-chart","radar chart two shapes on one web to see where they differ. spider graph","chart fresh light"],
    ["scramble-label","scramble label a mono label that resolves from random glyphs. decrypt text","fx light"],
    ["typed-line","typed line a line that types in behind a square caret. typewriter","fx light"],
    ["tick-meter","tick meter usage drawn as a row of small marks.","chart light"],
    ["terminal","terminal a console that types out your own commands.","light"],
    ["command-menu","command menu a searchable list you can use from the keyboard. cmdk palette search","light"],
    ["loader","loader short loops for moments of waiting. spinner","light"],
    ["branch-story","branch story a piece of work moving from report to release.","light"],
    ["image-maker","image maker a picture that appears tile by tile. generate","ai light"],
    ["reveal-card","reveal card a prize hidden behind moving slats.","light"],
    ["slide-to-confirm","slide to confirm a slide that guards an important action.","form drag light"],
    ["voice-note","voice note a small recorder with a moving sound line.","ai light"],
    ["assistant-thread","assistant thread a conversation with a place to reply.","ai light"],
    ["change-review","change review edited files with the old and new line.","light"],
    ["convert-card","convert card turn one currency into another. currency swap","form light"],
    ["price-chart","price chart prices as bars or a line over three ranges.","chart light"],
    ["bid-ladder","bid ladder buyers and sellers side by side.","chart light"],
    ["watchlist","watchlist a price list you can search sort and save.","chart light"],
    ["sector-map","sector map size shows weight color shows change. treemap heatmap","chart light"],
    ["balance-card","balance card one balance with its recent path.","chart light"],
    ["topic-tabs","topic tabs a row of topics that scrolls on small screens. tabs","light"],
    ["question-market","question market one question with a chance for each answer.","chart light"],
    ["price-tape","price tape prices passing in one thin row. marquee ticker","chart light"],
    ["depth-chart","depth chart how many orders wait on each side.","chart light"],
    ["rising-topics","rising topics what people started asking about today.","chart light"],
    ["quick-poll","quick poll two answers that resize with the vote.","form light"],
    ["fixture-card","fixture card two teams recent form and three chances.","light"],
    ["order-ticket","order ticket buy or sell with the total in view. trade buy","form light"],
    ["side-navigation","side navigation grouped pages with icons and counts. sidebar menu","light"],
    ["rank-list","rank list a top list where the row is the chart.","chart light"],
    ["asset-summary","asset summary the top of a page about one thing you own.","chart light"],
    ["rate-history","rate history two rates compared month by month.","chart light"],
    ["rate-curve","rate curve see a cost climb as demand grows.","chart light"],
    ["fact-table","fact table plain facts with values you can copy.","light"],
    ["backing-mix","backing mix what a total is made of.","chart light"],
    ["work-list","work list a short list you can finish and add to. todo checklist","light"],
    ["workspace-switcher","workspace switcher move between teams without leaving. dropdown team","light"],
    ["action-dock","action dock a floating row where the current action speaks up. toolbar","light"],
    ["sign-in-form","sign in form email first with a passkey option.","form light"],
    ["settings-menu","settings menu find a setting and read what it does. preferences","form light"],
    ["account-form","account form edit a name and delete with care.","form light"],
    ["cookie-notice","cookie notice decline and accept carry the same weight. consent gdpr banner","form light"],
    ["plan-table","plan table three plans one feature per row. pricing comparison","light"],
    ["icon-buttons","icon buttons four clear actions under a balance.","light"],
    ["split-button","split button one main action with others behind it.","form light"],
    ["status-button","status button a button that says what it is doing. loading submit","form light"],
    ["note-card","note card a short finding with more on request.","light"],
    ["agreement-scale","agreement scale a scale that grows away from the middle.","form light"],
    ["progress-ring","progress ring a ring of 48 small marks.","chart light"],
    ["progress-line","progress line a bar with a clear edge and a time note.","chart light"],
    ["progress-dial","progress dial a half circle from low to high.","chart light"],
    ["dot-grid","dot grid twenty five dots in nineteen patterns.","fx light"],
    ["button","button two weights with hover states included. cta link","form light"],
    ["toggle-row","toggle row a labelled switch with room for a short explanation. switch","form light"],
    ["segmented-control","segmented control three choices in one compact row. tabs radio","form light"],
    ["question","question an answer that opens in place. faq accordion","light"],
    ["approval-card","approval card a request someone can approve send back or undo.","ai light"],
    ["prompt-field","prompt field a writing field with an attachment you can add and remove.","ai form light"],
    ["upload-queue","upload queue three files each with its own clear state. files progress","form light"],
    ["day-strip","day strip a five day picker that explains each choice.","form light"],
    ["price-card","price card a plan with four features and one clear action. pricing plan","light"],
    ["night-globe","night globe a turning globe that flies to the place you pick. earth world map three","3d drag"],
    ["shape-shift","shape shift thousands of points that rebuild themselves into new shapes. particles morph three","3d fx drag"],
    ["hour-city","hour city a week of activity as a small city you can turn. three","3d chart drag"],
    ["solid-mark","solid mark a solid 3d symbol you can throw and spin. three","3d drag"],
    ["dither-sky","dither sky a moving night sky drawn in three colors. shader background three","fx"],
    ["flip-clock","flip clock a split flap clock with real folding digits.","3d light"],
    ["split-headline","split headline a headline that rises letter by letter. text reveal gsap","fx"],
    ["filter-grid","filter grid tiles that glide to their new place when you filter. gsap",""],
    ["route-line","route line a route that draws itself from stop to stop. path map gsap",""],
    ["morph-icon","morph icon one icon that melts into the next. play pause gsap",""],
    ["magnet-button","magnet button a button that leans toward the pointer. magnetic cursor gsap","fx"],
    ["dial-knob","dial knob a knob you can turn throw and snap. slider range gsap","form drag"],
    ["take-apart","take apart a 3d clock that comes apart as you scroll. three","3d pro"],
    ["model-viewer","model viewer shows your own 3d file in a small studio. glb gltf three","3d drag pro"],
    ["ripple-pool","ripple pool water that moves where you touch it. water shader background three","fx drag pro"],
    ["night-swarm","night swarm up to 200 000 points flying together. webgpu particles","fx pro light"],
    ["pinned-story","pinned story a scene that changes while the words scroll. scrollytelling sticky","pro light"],
    ["card-stack","card stack cards that pile up as you scroll. sticky scroll","pro light"],
    ["grow-card","grow card a small card that grows into its own page. modal expand shared layout","3d pro light"],
    ["sound-switch","sound switch turns on clicks ticks and small buzzes.","form pro light"],
    ["falling-tags","falling tags tags that drop pile up and can be thrown. physics matter gravity matter js","drag pro"],
    ["toss-deck","toss deck a deck of cards you throw left or right. tinder swipe","drag pro light"],
    ["stream-answer","stream answer an ai answer that writes itself. chat gpt","ai pro light"],
    ["voice-wave","voice wave a voice that listens thinks and speaks.","ai pro light"],
    ["agent-run","agent run an ai job step by step that asks first.","ai pro light"],
    ["context-ring","context ring shows how full an ai s memory is.","ai chart pro light"],
    ["night-smoke","night smoke smoke that curls around the pointer. curl noise particles ogl","fx pro"],
    ["foil-card","foil card a card with rainbow foil that shifts as it tilts. holographic holo tilt ogl","3d fx pro"],
    ["light-shafts","light shafts morning light falling through a window. god rays volumetric ogl","fx pro"],
    ["ink-flow","ink flow a slow liquid background with fine lines. domain warping gradient liquid background ogl","fx pro"],
    ["spotlight-grid","spotlight grid cards lit by one light that follows the pointer. bento hover glow","fx pro light"],
    ["cursor-trail","cursor trail squares that follow the pointer and fade. mouse pointer","fx pro light"],
    ["pixel-dissolve","pixel dissolve one picture falls apart and becomes the next. pixi image transition pixi pixijs","fx pro"],
    ["night-poster","night poster a new drawn poster on every click. generative p5 p5","fx pro"],
    ["grid-wave","grid wave a wave that runs from the square you tap. anime stagger animejs","fx pro"],
    ["live-screen","live screen a 3d monitor with a terminal you can type into. crt monitor canvas texture terminal three","3d drag pro"],
    ["lottie-player","lottie player plays a lottie file on hover on scroll or always. json animation lottie web","pro"],
    ["rive-player","rive player plays your own rive file. riv animation rive","pro"],
    ["spline-scene","spline scene shows your own spline scene only when asked. embed 3d","3d pro light"],
    ["smooth-scroll","smooth scroll makes the whole page glide. lenis lenis","pro"],
    ["ascii-loader","ascii loader a picture made of letters that fills while you wait. preloader ascii text","fx pro light"],
    ["letter-depth","letter depth letters that sit near and far and drift as you scroll. parallax text","fx pro light"],
    ["toast-stack","toast stack short messages that pile up and leave by themselves. notification snackbar alert","drag pro light"],
    ["code-input","code input a field for the code from a text message. otp pin verification","form pro light"],
    ["compare-slider","compare slider two pictures and a line you drag between them. before after","drag pro light"],
    ["reorder-list","reorder list a list you sort by dragging. sortable dnd","drag pro light"],
    ["logo-drift","logo drift a row of logos that never stops. marquee ticker brands","pro light"],
    ["file-tree","file tree folders and files that open and close. folders explorer","pro light"],
    ["month-picker","month picker a calendar for one day or a first and last day. calendar date range","form pro light"],
    ["task-board","task board tasks you drag from later to done. kanban trello","drag pro light"],
]
const CSS_OK = () => Boolean(window.CSS?.supports?.("content-visibility", "auto"))
const CHIPS: [string, string][] = [["", "All"], ["free", "Free"], ["fresh", "New"], ["pro", "Pro"], ["3d", "3D"], ["fx", "Effects"], ["ai", "AI"], ["form", "Forms"], ["chart", "Charts"], ["drag", "Draggable"], ["light", "No extra library"]]
const MONO = '"JetBrains Mono", ui-monospace, monospace'
const text = "var(--token-G8nDZuBz7, #F5F3EE)", dim = "var(--token-h9L8YjGoJ, #A19C90)", line = "var(--token-LLjI4iQF1, #2C2A25)", strong = "var(--token-cjVv6gJXV, #736D61)", arc = "var(--token-iX7vfXGBH, #FFD400)", wash = "var(--token-oVB9ZLDQF, #3A3107)", page = "var(--token-iHlTtHELG, #141412)"
const CSS = `[data-ks-off]{display:none!important}
.ks input::placeholder{color:${dim}}
.ks input::-webkit-search-cancel-button{display:none}
.ks-chip{transition:color .2s,border-color .2s,background-color .2s}
@media(hover:hover){.ks-chip:hover{border-color:${strong}!important;color:${text}!important}.ks-chip[aria-pressed=true]:hover{border-color:${arc}!important;color:${arc}!important}}
.ks button:focus-visible,.ks input:focus-visible{outline:2px solid ${arc};outline-offset:2px}
@media(hover:none),(max-width:809px){.ks-key{display:none}}`

/**
 * Search field and filters for the Components page.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function KitSearch(props: { style?: React.CSSProperties }) {
    const isStatic = useIsStaticRenderer()
    const [q, setQ] = React.useState(""), [tag, setTag] = React.useState(""), field = React.useRef<HTMLInputElement>(null), ready = React.useRef(false)
    const words = q.toLowerCase().replace(/[^\w\s.]/g, " ").split(/\s+/).filter(Boolean)
    const hits = ROWS.filter(([slug, w, t]) => (!tag || (tag === "free" ? !t.split(" ").includes("pro") : t.split(" ").includes(tag))) && words.every((x) => (" " + w).includes(" " + x) || slug.includes(x) || (x.length > 3 && w.includes(x)))).map((r) => r[0])
    const [more, setMore] = React.useState(0)
    // The locked parts below listen to this field and answer with how many of them match.
    React.useEffect(() => { const hear = (e: Event) => setMore(Number((e as CustomEvent).detail) || 0); window.addEventListener("kit-search-more", hear); const t = window.setTimeout(() => window.dispatchEvent(new CustomEvent("kit-search", { detail: q.trim() })), 120); return () => { window.clearTimeout(t); window.removeEventListener("kit-search-more", hear) } }, [q])
    const key = hits.join(), all = hits.length === ROWS.length
    React.useEffect(() => {
        const p = new URLSearchParams(window.location.search), a = p.get("q") || "", b = p.get("show") || ""
        if (a) setQ(a.slice(0, 60))
        if (CHIPS.some(([k]) => k && k === b)) setTag(b)
        const slash = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if (e.key !== "/" || e.metaKey || e.ctrlKey || /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable) return; e.preventDefault(); field.current?.focus() }
        window.addEventListener("keydown", slash)
        return () => window.removeEventListener("keydown", slash)
    }, [])
    React.useEffect(() => {
        if (isStatic) return
        const on = new Set(key.split(","))
        const apply = () => {
            document.querySelectorAll<HTMLElement>('[data-framer-name="Stage"]').forEach((s) => { const card = s.parentElement, slug = card?.querySelector<HTMLAnchorElement>('a[href*="/components/"]')?.getAttribute("href")?.split("/").pop()?.split(/[?#]/)[0]; if (card && slug) card.toggleAttribute("data-ks-off", !on.has(slug)) })
            document.querySelectorAll<HTMLElement>('[data-framer-name="Groups"] > [id]').forEach((g) => { const cards = [...g.querySelectorAll('[data-framer-name="Stage"]')].map((s) => s.parentElement); if (!cards.length) return; const none = cards.every((k) => k?.hasAttribute("data-ks-off")); g.toggleAttribute("data-ks-off", none); document.querySelectorAll<HTMLElement>('[data-framer-name="Categories"] a[href$="#' + g.id + '"]').forEach((a) => { a.style.opacity = none ? "0.35" : ""; a.style.transition = "opacity .2s" }) })
        }
        apply()
        if (ready.current) {
            const u = new URL(window.location.href)
            q.trim() ? u.searchParams.set("q", q.trim()) : u.searchParams.delete("q")
            tag ? u.searchParams.set("show", tag) : u.searchParams.delete("show")
            window.history.replaceState(window.history.state, "", u)
        }
        ready.current = true
        const late = window.setTimeout(apply, 600)
        window.addEventListener("resize", apply)
        return () => { window.clearTimeout(late); window.removeEventListener("resize", apply); document.querySelectorAll("[data-ks-off]").forEach((e) => e.removeAttribute("data-ks-off")) }
    }, [key, isStatic, q, tag])
    // Cards far from the screen are not drawn. Each one keeps its measured height, so the page does not jump.
    React.useEffect(() => {
        if (isStatic || !CSS_OK()) return
        const stages = () => [...document.querySelectorAll<HTMLElement>('[data-framer-name="Stage"]')]
        const reset = () => stages().forEach((s) => { s.style.removeProperty("content-visibility"); s.style.removeProperty("contain-intrinsic-block-size") })
        const rest = () => {
            const sizes = stages().filter((s) => s.offsetHeight && s.parentElement?.dataset.framerName !== "Grow Card").map((s) => { const k = getComputedStyle(s); return [s, s.offsetHeight - parseFloat(k.paddingTop) - parseFloat(k.paddingBottom)] as const })
            sizes.forEach(([s, h]) => { s.style.setProperty("contain-intrinsic-block-size", "auto " + Math.round(h) + "px"); s.style.setProperty("content-visibility", "auto") })
        }
        let t = window.setTimeout(rest, 2500), w = window.innerWidth
        const turn = () => { if (window.innerWidth === w) return; w = window.innerWidth; reset(); window.clearTimeout(t); t = window.setTimeout(rest, 900) }
        window.addEventListener("resize", turn)
        return () => { window.clearTimeout(t); window.removeEventListener("resize", turn); reset() }
    }, [isStatic])
    const clear = () => { setQ(""); setTag(""); field.current?.focus() }
    return (
        <div className="ks" role="search" style={{ ...props.style, width: "100%", color: text, fontFamily: '"Inter Display", "Inter", sans-serif', fontSize: 14, lineHeight: "20px" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div style={{ position: "relative" }}>
                <svg aria-hidden width={16} height={16} viewBox="0 0 16 16" fill="none" stroke={dim} strokeWidth={1.4} style={{ position: "absolute", left: 14, top: 16 }}><path d="M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM11 11l3 3" /></svg>
                <input ref={field} type="search" aria-label="Search components" placeholder="Search components" value={q} maxLength={60} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") { setQ(""); e.currentTarget.blur() } }} style={{ appearance: "none", boxSizing: "border-box", width: "100%", height: 48, padding: "0 56px 0 42px", background: page, border: "1px solid " + strong, borderRadius: 0, color: text, font: "inherit", fontSize: 16 }} />
                {!q && <span aria-hidden className="ks-key" style={{ position: "absolute", right: 12, top: 12, width: 24, height: 24, display: "grid", placeItems: "center", border: "1px solid " + line, color: dim, fontFamily: MONO, fontSize: 12 }}>/</span>}
                {q && <button type="button" aria-label="Clear search" onClick={() => { setQ(""); field.current?.focus() }} style={{ appearance: "none", position: "absolute", right: 4, top: 4, width: 40, height: 40, display: "grid", placeItems: "center", background: "transparent", border: 0, color: dim, cursor: "pointer" }}><svg aria-hidden width={14} height={14} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4}><path d="M4 4l8 8M12 4l-8 8" /></svg></button>}
            </div>
            <div role="group" aria-label="Filters" style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>{CHIPS.map(([k, name]) => <button key={k} type="button" className="ks-chip" aria-pressed={tag === k} onClick={() => setTag(k)} style={{ appearance: "none", height: 32, padding: "0 12px", background: tag === k ? wash : "transparent", border: "1px solid " + (tag === k ? arc : line), color: tag === k ? arc : dim, fontFamily: MONO, fontSize: 12, letterSpacing: "0.04em", textTransform: "uppercase", cursor: "pointer" }}>{name}</button>)}</div>
            <div role="status" style={{ marginTop: 12, color: dim }}>{all ? ROWS.length + " components" : hits.length ? hits.length + " of " + ROWS.length + " components" : <span style={{ color: text }}>Nothing matches. <button type="button" onClick={clear} style={{ appearance: "none", background: "transparent", border: 0, padding: 0, color: arc, font: "inherit", cursor: "pointer" }}>Show all</button></span>}{q.trim() && more > 0 && <> <a href="#pro" style={{ color: arc, textDecoration: "none" }}>{more} more in Pro</a></>}</div>
        </div>
    )
}
