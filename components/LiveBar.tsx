import * as React from "react"
import { addPropertyControls } from "framer"

// The small bar under a free page that is shown live on the demo website. Not a component of the kit.
const MONO = '"JetBrains Mono", ui-monospace, monospace'
const text = "var(--token-G8nDZuBz7, #F5F3EE)", strong = "var(--token-cjVv6gJXV, #736D61)", arc = "var(--token-iX7vfXGBH, #FFD400)", surface = "var(--token-oGuXYdZkU, #1C1B19)"
const CSS = `.lb{display:flex;align-items:center;gap:6px;max-width:calc(100vw - 24px);box-sizing:border-box;padding:6px;background:${surface};border:1px solid ${strong};box-shadow:0 16px 40px -12px rgba(0,0,0,.7);font-family:${MONO};font-size:12px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.lb a{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;box-sizing:border-box;color:${text};text-decoration:none;transition:filter .2s,background-color .2s,transform .12s}
.lb a:active{transform:scale(.97)}
.lb .lb-main{background:${arc};color:#141412}
.lb-name{padding:0 6px;color:var(--token-gLm_ko8kU, #C4C0B6);overflow:hidden;text-overflow:ellipsis}
@media(hover:hover){.lb a:hover{background:var(--token-LLjI4iQF1, #2C2A25)}.lb .lb-main:hover{background:${arc};filter:brightness(1.1)}}
.lb a:focus-visible{outline:2px solid ${arc};outline-offset:2px}
@media(max-width:560px){.lb-name{display:none}}`

/**
 * Bar with a way back and a link to the code.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function LiveBar({ name, code, back, style }: { name: string; code: string; back: string; style?: React.CSSProperties }) {
    return (
        <div style={{ ...style, width: "100%", display: "flex", justifyContent: "center" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <nav className="lb" aria-label="About this free page">
                <a href={back}><svg aria-hidden width={14} height={14} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4}><path d="M13 8H3M7 4L3 8l4 4" /></svg>3AM Kit</a>
                <span className="lb-name">{name}</span>
                <a className="lb-main" href={code}>Get the code, free</a>
            </nav>
        </div>
    )
}
LiveBar.defaultProps = { name: "Project Dashboard", code: "/components/project-dashboard", back: "/pages" }
addPropertyControls(LiveBar, {
    name: { type: "string" as any, title: "Name", defaultValue: "Project Dashboard" } as any,
    code: { type: "string" as any, title: "Code page", defaultValue: "/components/project-dashboard" } as any,
    back: { type: "string" as any, title: "Back to", defaultValue: "/pages" } as any,
})
