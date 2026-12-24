import * as React from "react"
import { useIsStaticRenderer } from "framer"

// Site-wide motion for the 3AM Kit website. Put one instance in the Site Layout.
// It adds: a scroll progress line, reveal on scroll, hover lifts on cards, underlines on links,
// a soft fade when you open another page, and a shadow under the navigation once you scroll.
// It does nothing when the visitor has "reduce motion" turned on.

const ACCENT = "var(--token-iX7vfXGBH, #FFD400)"
const EASE = "cubic-bezier(.2,.8,.2,1)"

// Layer names that fade up when they scroll into view.
const REVEAL_NAMES = ["Headline", "Lead", "Heading", "Category", "Stage", "Live Component", "Standard", "Featured", "Swatch", "Install Block", "Facts", "Preview", "Plans Content", "Groups"]
const REVEAL = REVEAL_NAMES.map((n) => `[data-framer-name="${n}"]`).join(",")

const CSS = `
#kfx-bar{position:fixed;top:0;left:0;width:100%;height:2px;background:${ACCENT};transform:scaleX(0);transform-origin:0 50%;z-index:2147483000;pointer-events:none;will-change:transform}
[data-framer-name="Navigation"]{transition:box-shadow .3s ${EASE}}
html[data-kfx-scrolled] [data-framer-name="Navigation"]{box-shadow:0 12px 28px -14px rgba(0,0,0,.7)}
.kfx-link{background-image:linear-gradient(currentColor,currentColor);background-repeat:no-repeat;background-position:0 100%;background-size:0 1px;transition:background-size .28s ${EASE}}
@media (hover:hover){
.kfx-link:hover{background-size:100% 1px}
.kfx-card,[data-framer-name="Standard"],[data-framer-name="Featured"]{outline:1px solid transparent;outline-offset:-1px;transition:translate .28s ${EASE},box-shadow .28s ${EASE},outline-color .28s ${EASE}}
.kfx-card:hover,[data-framer-name="Standard"]:hover,[data-framer-name="Featured"]:hover{translate:0 -3px;box-shadow:0 16px 34px -10px rgba(0,0,0,.55);outline-color:rgba(255,212,0,.38)}
.kfx-card [data-framer-name="Preview"] img{transition:scale .7s ${EASE}}
.kfx-card:hover [data-framer-name="Preview"] img{scale:1.04}
[data-framer-name="Category"]{transition:background-color .2s ${EASE}}
[data-framer-name="Category"]:hover{background-color:rgba(245,243,238,.035)}
[data-framer-name="Category"] > :first-child{transition:translate .26s ${EASE}}
[data-framer-name="Category"]:hover > :first-child{translate:6px 0}
[data-framer-name="Question Row"]{transition:translate .24s ${EASE}}
[data-framer-name="Question Row"]:hover{translate:4px 0}
[data-framer-name="Swatch"]{transition:scale .24s ${EASE}}
[data-framer-name="Swatch"]:hover{scale:1.04}
}
@keyframes kfx-enter{from{opacity:0;translate:0 10px}to{opacity:1;translate:0 0}}
.kfx-enter{animation:kfx-enter .5s ${EASE} both}
[data-kfx]{transition:opacity .6s ${EASE} var(--kfx-d,0ms),translate .6s ${EASE} var(--kfx-d,0ms)}
[data-kfx="hide"]{opacity:0;translate:0 16px}
[data-kfx="show"]{opacity:1;translate:0 0}
`

export function startSiteFx(): () => void {
    const w = window as any
    if (typeof window === "undefined" || w.__kfx) return () => {}
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}
    w.__kfx = true

    const style = document.createElement("style")
    style.id = "kfx-style"
    style.textContent = CSS
    document.head.appendChild(style)
    const bar = document.createElement("div")
    bar.id = "kfx-bar"
    bar.setAttribute("aria-hidden", "true")
    document.body.appendChild(bar)

    // Scroll progress and the "scrolled" flag for the navigation shadow.
    let ticking = false
    const onScroll = () => {
        if (ticking) return
        ticking = true
        requestAnimationFrame(() => {
            ticking = false
            const h = document.documentElement
            const max = h.scrollHeight - h.clientHeight
            bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, h.scrollTop / max) : 0) + ")"
            if (h.scrollTop > 8) h.setAttribute("data-kfx-scrolled", "")
            else h.removeAttribute("data-kfx-scrolled")
        })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    onScroll()

    // Reveal on scroll. Things already on screen are left alone, so nothing flashes on load.
    const timers: number[] = []
    const io = new IntersectionObserver(
        (entries) => {
            const shown = entries
                .filter((e) => e.isIntersecting)
                .map((e) => e.target as HTMLElement)
                .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
            shown.forEach((el, i) => {
                io.unobserve(el)
                const d = Math.min(i, 6) * 70
                el.style.setProperty("--kfx-d", d + "ms")
                requestAnimationFrame(() => el.setAttribute("data-kfx", "show"))
                timers.push(
                    window.setTimeout(() => {
                        el.removeAttribute("data-kfx")
                        el.style.removeProperty("--kfx-d")
                    }, 950 + d)
                )
            })
        },
        { rootMargin: "0px 0px -5% 0px" }
    )
    const seen = new WeakSet<Element>()
    const scan = () => {
        document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
            if (seen.has(el)) return
            seen.add(el)
            const r = el.getBoundingClientRect()
            if (r.bottom <= 0 || r.top < window.innerHeight * 0.96 || el.style.transform) return
            el.setAttribute("data-kfx", "hide")
            io.observe(el)
        })
        document.querySelectorAll('[data-framer-name="Stage"]').forEach((s) => s.parentElement?.classList.add("kfx-card"))
        document.querySelectorAll<HTMLElement>('[data-framer-name="Navigation"] a, [data-framer-name="Footer"] a').forEach((a) => {
            if (a.parentElement?.tagName === "P" && !a.closest('[data-framer-name="Button"]')) a.classList.add("kfx-link")
        })
    }
    scan()

    // A component card grows into the big preview on its page.
    let ghost: HTMLElement | null = null
    // Framer runs page click handlers a little late, so the card's place is noted when the pointer goes down.
    // Links are relative, so only the last part of the address is compared.
    let aim: { slug: string; rect: DOMRect } | null = null
    const slugOf = (path: string) => path.split("/").pop() || ""
    const cardOf = (e: Event) => {
        const a = (e.target as HTMLElement).closest?.("a")
        const stage = a?.closest(".kfx-card")?.querySelector<HTMLElement>('[data-framer-name="Stage"]')
        return a && stage ? { a, rect: stage.getBoundingClientRect() } : null
    }
    const press = (e: PointerEvent) => { const c = cardOf(e); aim = c ? { slug: slugOf(c.a.pathname), rect: c.rect } : null }
    const grow = (e: MouseEvent) => {
        const a = (e.target as HTMLElement).closest?.("a")
        const now = cardOf(e), from = now?.rect.width ? now.rect : a && aim?.slug === slugOf(a.pathname) ? aim.rect : null
        if (!a || !from || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || !/\/components\/[^/]+$/.test(a.pathname)) return
        const t0 = performance.now(), goal = "/components/" + slugOf(a.pathname)
        ghost?.remove()
        const g = (ghost = document.createElement("div"))
        g.id = "kfx-ghost"
        g.setAttribute("aria-hidden", "true")
        Object.assign(g.style, { position: "fixed", left: "0", top: "0", width: from.width + "px", height: from.height + "px", transform: "translate(" + from.left + "px," + from.top + "px)", background: getComputedStyle(document.body).backgroundColor, border: "1px solid " + ACCENT, boxSizing: "border-box", zIndex: "2147482000", pointerEvents: "none", opacity: "0", transition: "opacity .12s" })
        document.body.appendChild(g)
        requestAnimationFrame(() => (g.style.opacity = "1"))
        const look = () => {
            if (ghost !== g) return
            const live = location.pathname.endsWith(goal) ? document.querySelector<HTMLElement>('[data-framer-name="Live Component"]') : null
            if (live && window.scrollY < 4) {
                const to = live.getBoundingClientRect()
                const box = (r: DOMRect) => ({ transform: "translate(" + r.left + "px," + r.top + "px)", width: r.width + "px", height: r.height + "px" })
                live.animate([{ opacity: 0 }, { opacity: 0, offset: 0.55 }, { opacity: 1 }], { duration: 620, easing: "ease-out" })
                const run = g.animate([{ ...box(from), opacity: 1 }, { ...box(to), opacity: 1, offset: 0.7 }, { ...box(to), opacity: 0 }], { duration: 620, easing: EASE, fill: "forwards" })
                run.onfinish = () => { g.remove(); if (ghost === g) ghost = null }
            } else if (performance.now() - t0 < 2500) requestAnimationFrame(look)
            else { g.remove(); ghost = null }
        }
        requestAnimationFrame(look)
    }
    document.addEventListener("pointerdown", press, true)
    document.addEventListener("click", grow, true)

    // New pages fade in. The first page on load is left alone.
    let pending = 0
    const mo = new MutationObserver((muts) => {
        muts.forEach((m) =>
            m.addedNodes.forEach((n) => {
                if (!(n instanceof HTMLElement)) return
                const mains = n.matches('[data-framer-name="Main"]') ? [n] : Array.from(n.querySelectorAll<HTMLElement>('[data-framer-name="Main"]'))
                mains.forEach((el) => {
                    el.classList.add("kfx-enter")
                    timers.push(window.setTimeout(() => el.classList.remove("kfx-enter"), 700))
                })
            })
        )
        window.cancelAnimationFrame(pending)
        pending = window.requestAnimationFrame(() => window.setTimeout(scan, 80))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("resize", onScroll)
        document.removeEventListener("pointerdown", press, true)
        document.removeEventListener("click", grow, true)
        ghost?.remove()
        io.disconnect()
        mo.disconnect()
        timers.forEach((t) => window.clearTimeout(t))
        style.remove()
        bar.remove()
        document.documentElement.removeAttribute("data-kfx-scrolled")
        w.__kfx = false
    }
}

/**
 * Site effects: scroll progress, reveal on scroll, hover lifts, link underlines and page fades.
 * Add one to the Site Layout. It has no controls and takes no space.
 * @framerIntrinsicWidth 120
 * @framerIntrinsicHeight 28
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight fixed
 */
export default function SiteFx() {
    const isStatic = useIsStaticRenderer()
    React.useEffect(() => {
        if (isStatic) return
        return startSiteFx()
    }, [isStatic])
    if (!isStatic) return <div aria-hidden style={{ width: 1, height: 1 }} />
    return (
        <div style={{ width: "100%", height: "100%", display: "grid", placeItems: "center", background: "#22211E", color: "#C4C0B6", border: "1px solid #2C2A25", font: '12px "JetBrains Mono", monospace', letterSpacing: "0.06em", textTransform: "uppercase" }}>
            Site effects
        </div>
    )
}
