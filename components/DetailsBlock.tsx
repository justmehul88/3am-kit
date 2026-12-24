import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

// Shows the details of one component: every setting, an example, and advice. The text comes from the CMS.
type Info = { n: string; p: [string, string, string, string][]; u: string; a: string; v: string; l: [string, string][]; r: [string, string][] }
const MONO = '"JetBrains Mono", ui-monospace, monospace'
const text = "var(--token-G8nDZuBz7, #F5F3EE)", soft = "var(--token-gLm_ko8kU, #C4C0B6)", dim = "var(--token-h9L8YjGoJ, #A19C90)", line = "var(--token-LLjI4iQF1, #2C2A25)", arc = "var(--token-iX7vfXGBH, #FFD400)", page = "var(--token-iHlTtHELG, #141412)", surface = "var(--token-oGuXYdZkU, #1C1B19)", strong = "var(--token-cjVv6gJXV, #736D61)"
const CSS = `
.db{container-type:inline-size}
.db h3{margin:0 0 14px;font-weight:400;font-size:18px;line-height:24px;letter-spacing:-.02em;color:${text}}
.db-row{display:grid;grid-template-columns:minmax(110px,1.1fr) 3fr minmax(130px,1.7fr) minmax(90px,1.2fr);gap:20px;padding:12px 16px;border-top:1px solid ${line}}
.db-row>*{min-width:0;overflow-wrap:anywhere}
.db-head{border-top:0;color:${dim};font-size:13px}
.db-tip{display:none;color:${dim}}
.db-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px}
.db a{color:inherit;text-decoration:none}
.db-rel{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border:1px solid ${line};background:${surface};transition:border-color .2s,color .2s}
@media(hover:hover){.db-rel:hover{border-color:${strong};color:${arc}!important}}
.db a:focus-visible,.db button:focus-visible,.db pre:focus-visible{outline:2px solid ${arc};outline-offset:2px}
@container (max-width:680px){.db-two{grid-template-columns:minmax(0,1fr);gap:28px}.db-head{display:none}.db-row{grid-template-columns:minmax(0,1fr);gap:3px}.db-row:nth-child(2){border-top:0}.db-tip{display:inline}}
`

/**
 * Settings table, example, advice and related components. Bind Data to the Details field of the collection.
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function DetailsBlock(props: { data: string; style?: React.CSSProperties }) {
    const [copied, setCopied] = React.useState(false)
    React.useEffect(() => { if (!copied) return; const t = window.setTimeout(() => setCopied(false), 1400); return () => window.clearTimeout(t) }, [copied])
    const info = React.useMemo<Info | null>(() => { try { return JSON.parse(props.data) } catch { return null } }, [props.data])
    if (!info) return <div style={{ ...props.style, width: "100%" }} />
    const own = info.l.filter(([n]) => n !== "Motion")
    return (
        <div className="db" style={{ ...props.style, width: "100%", color: soft, fontFamily: '"Inter Display", "Inter", sans-serif', fontSize: 14, lineHeight: "21px" }}>
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 44 }}>
                <section>
                    <h3>Settings</h3>
                    <div role="table" aria-label="Settings" style={{ border: "1px solid " + line, background: surface }}>
                        <div role="row" className="db-row db-head"><span role="columnheader">Name</span><span role="columnheader">What it does</span><span role="columnheader">Values</span><span role="columnheader">Starts as</span></div>
                        {info.p.map(([name, kind, what, start]) => (
                            <div role="row" key={name} className="db-row"><span role="cell" style={{ fontFamily: MONO, fontSize: 13, color: arc }}>{name}</span><span role="cell" style={{ color: text }}>{what}</span><span role="cell"><span className="db-tip">Values: </span>{kind}</span><span role="cell"><span className="db-tip">Starts as: </span>{start || <span style={{ color: dim }}>Empty</span>}</span></div>
                        ))}
                    </div>
                </section>
                <section>
                    <h3>Example in React</h3>
                    <div style={{ position: "relative", border: "1px solid " + line, background: page }}>
                        <pre tabIndex={0} aria-label="Example code" style={{ margin: 0, padding: 16, paddingRight: 92, overflowX: "auto", fontFamily: MONO, fontSize: 13, lineHeight: "21px" }}>{info.u}</pre>
                        <button type="button" aria-label="Copy the example" onClick={() => navigator.clipboard?.writeText(info.u).then(() => setCopied(true)).catch(() => {})} style={{ appearance: "none", position: "absolute", top: 10, right: 10, height: 28, padding: "0 10px", background: surface, border: "1px solid " + strong, color: copied ? arc : text, fontFamily: MONO, fontSize: 12, letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer" }}>{copied ? "Copied" : "Copy"}</button>
                    </div>
                </section>
                <div className="db-two">
                    <section><h3>Keyboard and screen readers</h3><p style={{ margin: 0 }}>{info.a}</p><p style={{ margin: "10px 0 0" }}>Movement stops for people who ask their device for less motion.</p></section>
                    <section><h3>When not to use it</h3><p style={{ margin: 0 }}>{info.v}</p></section>
                    <section><h3>Libraries and licenses</h3><p style={{ margin: 0 }}>{own.length ? own.map(([n, l]) => n + " (" + l + ")").join(", ") + ". It loads only when this part comes into view." : "No extra library."}</p><p style={{ margin: "10px 0 0" }}>Most parts of the kit also use Motion (MIT) for small movements. The component itself is MIT.</p></section>
                    <section><h3>Goes well with</h3><div style={{ display: "grid", gap: 6 }}>{info.r.map(([slug, name]) => <a key={slug} className="db-rel" href={"/components/" + slug} style={{ color: text }}><span>{name}</span><svg aria-hidden width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4}><path d="M3 8h10M9 4l4 4-4 4" /></svg></a>)}</div></section>
                </div>
            </div>
        </div>
    )
}
DetailsBlock.defaultProps = { data: '{"n":"Sample","p":[["title","Text","Heading of the part.","Hello"]],"u":"<Sample title=\\"Hello\\" />","a":"A real button.","v":"Skip it when a link is enough.","l":[],"r":[["loader","Loader"]]}' }
addPropertyControls(DetailsBlock, { data: { type: ControlType.String, title: "Data", displayTextArea: true } })
