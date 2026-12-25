"use client"

import * as React from "react"
import { c, type, card, row, between, small, num, bare, button, useReveal, path } from "@/registry/3am/lib/kit"
import { Ico, Btn, Tag, Face, Mark, curve, line, words, spring, useWidth, motion, MotionConfig } from "@/registry/3am/lib/base"
import { BarChart } from "@/registry/3am/ui/bar-chart"
import { TargetBars } from "@/registry/3am/ui/target-bars"
import { RadarChart } from "@/registry/3am/ui/radar-chart"

const css = `.kp-dash{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:8px;align-items:stretch}.kp-dash>*{min-width:0;display:grid;grid-template-columns:minmax(0,1fr)}${[3, 4, 5, 6, 7, 8, 9, 12].map((n) => ".kp-s" + n + "{grid-column:span " + n + "}").join("")}@container (max-width:980px){.kp-dash>.kp-s3,.kp-dash>.kp-s4,.kp-dash>.kp-s5,.kp-dash>.kp-s6{grid-column:span 6}.kp-dash>.kp-s7,.kp-dash>.kp-s8,.kp-dash>.kp-s9{grid-column:span 12}}@container (max-width:600px){.kp-dash>*{grid-column:span 12 !important}.kp-dash>.kp-half{grid-column:span 6 !important}}`

const T = ({ s = 4, half, children }: any) => <div className={"kp-s" + s + (half ? " kp-half" : "")}>{children}</div>

const Panel = ({ title, note, side, children, pad = true }: any) => (
  <div style={{ ...card, display: "flex", flexDirection: "column" }}>
    <div style={{ ...between, padding: "18px 20px 14px" }}>
      <span>
        <span style={{ display: "block", fontSize: 18, lineHeight: "24px" }}>{title}</span>
        {note && <span style={{ color: c.dim }}>{note}</span>}
      </span>
      {side}
    </div>
    <div style={{ flex: 1, padding: pad ? "0 20px 20px" : 0 }}>{children}</div>
  </div>
)

function Shell({ brand, nav, title, action, ranges = "7 days, 30 days, 90 days", style, children }: any) {
  const [ref, w] = useWidth(1200),
    slim = w < 720,
    [on, setOn] = React.useState(0),
    [k, setK] = React.useState(0),
    id = React.useId(),
    r = words(ranges)
  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={ref}
        style={{
          ...style,
          ...type,
          display: "flex",
          flexDirection: slim ? "column" : "row",
          width: "100%",
          background: c.page,
          color: c.text,
          colorScheme: "dark",
        }}
      >
        <style>{css}</style>
        <aside
          className="kp-hide"
          style={{
            position: slim ? "static" : "sticky",
            top: 0,
            alignSelf: "flex-start",
            width: slim ? "100%" : w < 1000 ? 64 : 208,
            height: slim ? "auto" : "min(100vh, 860px)",
            flex: "none",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: slim ? "row" : "column",
            borderRight: slim ? 0 : line,
            borderBottom: slim ? line : 0,
            overflowX: "auto",
          }}
        >
          <div style={{ height: 64, padding: "0 20px", display: "flex", alignItems: "center", flex: "none" }}>
            <Mark name={!slim && w >= 1000 ? brand : ""} />
          </div>
          <nav aria-label="Main" style={{ display: "flex", flexDirection: slim ? "row" : "column", gap: 2, padding: 8 }}>
            {nav.map(([l, i]: string[], n: number) => (
              <button
                key={l}
                type="button"
                data-kp=""
                aria-label={l}
                aria-current={n === on ? "page" : undefined}
                onClick={() => setOn(n)}
                style={{
                  ...bare,
                  ...row,
                  gap: 14,
                  position: "relative",
                  height: 42,
                  padding: "0 16px",
                  whiteSpace: "nowrap",
                  color: n === on ? c.arc : c.soft,
                  transition: "color .2s",
                }}
              >
                {n === on && (
                  <motion.span layoutId={id} transition={spring} style={{ position: "absolute", inset: 0, background: c.wash }} />
                )}
                <span style={{ position: "relative" }}>
                  <Ico name={i} />
                </span>
                {!slim && w >= 1000 && <span style={{ position: "relative" }}>{l}</span>}
              </button>
            ))}
          </nav>
        </aside>
        <div style={{ flex: 1, minWidth: 0, containerType: "inline-size" }}>
          <header
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              minHeight: 64,
              padding: "10px 16px",
              boxSizing: "border-box",
              borderBottom: line,
            }}
          >
            <h1 style={{ ...type, margin: 0, fontSize: 24, lineHeight: "30px", letterSpacing: "-0.03em" }}>{title}</h1>
            <div style={{ ...row, gap: 8 }}>
              {r.length > 1 && (
                <div role="group" aria-label="Range" style={{ display: "flex", border: line }}>
                  {r.map((x, n) => (
                    <button
                      key={x}
                      type="button"
                      data-kp=""
                      aria-pressed={n === k}
                      onClick={() => setK(n)}
                      style={{
                        ...bare,
                        position: "relative",
                        height: 36,
                        padding: "0 12px",
                        whiteSpace: "nowrap",
                        color: n === k ? c.arc : c.dim,
                        transition: "color .2s",
                      }}
                    >
                      {n === k && (
                        <motion.span
                          layoutId={id + "r"}
                          transition={spring}
                          style={{ position: "absolute", inset: 0, background: c.wash }}
                        />
                      )}
                      <span style={{ position: "relative" }}>{x}</span>
                    </button>
                  ))}
                </div>
              )}
              {!slim && action && (
                <Btn size={38} kind="solid" icon="plus">
                  {action}
                </Btn>
              )}
            </div>
          </header>
          <main className="kp-dash" style={{ padding: 8 }}>
            {children(k)}
          </main>
        </div>
      </div>
    </MotionConfig>
  )
}

const jobs = [
  ["Roster import", 0, 4, 3, 100],
  ["Voice notes", 2, 7, 6, 70],
  ["Swap requests", 5, 5, 12, 45],
  ["Night theme", 7, 3, 9, 20],
  ["Reports, v2", 8, 5, 14, 0],
  ["Launch week", 12, 2, 4, 0],
] as any[]

export interface ProjectDashboardProps {
  /** Brand. */
  brand?: string
  /** Title. */
  title?: string
  /** Action. */
  action?: string
  /** Weeks. */
  weeks?: number
  /** Today. */
  today?: number
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

/**
 * A timeline of work with a line for today, and who has too much.
 *
 * @example
 * <ProjectDashboard />
 */
export function ProjectDashboard({
  brand = "Halfpast",
  title = "Spring release",
  action = "New task",
  weeks = 14,
  today = 6.4,
  style,
}: ProjectDashboardProps) {
  const [ref, on] = useReveal(),
    [at, setAt] = React.useState(1),
    j = jobs[at],
    x = (v: number) => (v / weeks) * 100 + "%"
  return (
    <Shell
      brand={brand}
      title={title}
      action={action}
      ranges="Plan"
      style={style}
      nav={[
        ["Plan", "day"],
        ["Tasks", "check"],
        ["Team", "people"],
        ["Files", "file"],
        ["Notes", "mail"],
      ]}
    >
      {() => (
        <>
          <T s={12}>
            <Panel
              title="Plan"
              note={j[0] + ", " + (j[4] === 100 ? "done" : j[4] + "% done")}
              side={
                <Tag tone="hot">
                  Week {Math.floor(today) + 1} of {weeks}
                </Tag>
              }
            >
              <div ref={ref} className="kp-hide" style={{ overflowX: "auto" }}>
                <div style={{ position: "relative", minWidth: 620 }}>
                  <div aria-hidden style={{ display: "flex", ...small, ...num, marginBottom: 8, paddingLeft: 130 }}>
                    {Array.from({ length: weeks }, (_, i) => (
                      <span key={i} style={{ flex: 1, borderLeft: line, paddingLeft: 6 }}>
                        {i + 1}
                      </span>
                    ))}
                  </div>
                  {jobs.map((r, i) => (
                    <button
                      key={r[0]}
                      type="button"
                      data-kp=""
                      aria-pressed={i === at}
                      onClick={() => setAt(i)}
                      onPointerEnter={() => setAt(i)}
                      style={{ ...bare, display: "flex", alignItems: "center", width: "100%", height: 46, borderTop: line }}
                    >
                      <span style={{ width: 130, flex: "none", ...row, gap: 10, color: i === at ? c.text : c.soft }}>
                        <Face name="" seed={r[3]} size={24} />
                        {r[0].split(",")[0]}
                      </span>
                      <span style={{ position: "relative", flex: 1, height: 26 }}>
                        <span
                          style={{
                            position: "absolute",
                            left: x(r[1]),
                            width: x(r[2]),
                            top: 0,
                            bottom: 0,
                            background: c.control,
                            outline: "1px solid " + (i === at ? c.arc : "transparent"),
                            overflow: "hidden",
                            clipPath: on ? "inset(-1px)" : "inset(0 100% 0 0)",
                            transition: "clip-path .9s " + curve + " " + i * 90 + "ms, outline-color .2s",
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              inset: 0,
                              width: r[4] + "%",
                              background: r[4] === 100 ? c.strong : c.arc,
                            }}
                          />
                        </span>
                      </span>
                    </button>
                  ))}
                  <span
                    aria-label="Today"
                    style={{
                      position: "absolute",
                      top: 22,
                      bottom: 0,
                      left: "calc(130px + (100% - 130px) * " + today / weeks + ")",
                      width: 1,
                      background: c.bad,
                    }}
                  >
                    <span style={{ position: "absolute", top: -4, left: -3, width: 7, height: 7, background: c.bad }} />
                  </span>
                </div>
              </div>
            </Panel>
          </T>
          <T s={4}>
            <BarChart
              title="Tasks closed"
              labels="W1, W2, W3, W4, W5, W6, W7"
              data="8, 14, 11, 19, 16, 24, 9"
              unit="tasks"
              tall={210}
            />
          </T>
          <T s={4}>
            <RadarChart
              title="Load by person"
              axes="Design, Code, Notes, Calls, Tests, Planning"
              items={[
                { name: "Ines", data: "88, 40, 72, 60, 35, 80" },
                { name: "Tomas", data: "30, 92, 45, 38, 84, 50" },
              ]}
            />
          </T>
          <T s={4}>
            <TargetBars
              title="Before launch"
              items={[
                { name: "Tasks done", value: 101, goal: 140, max: 160 },
                { name: "Bugs fixed", value: 46, goal: 44, max: 60 },
                { name: "Pages written", value: 9, goal: 16, max: 20 },
              ]}
            />
          </T>
        </>
      )}
    </Shell>
  )
}
