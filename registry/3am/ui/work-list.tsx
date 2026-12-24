"use client"

import * as React from "react"
import { useReveal, card, between, strong, small, num, row, rise, c, Icon, type } from "@/registry/3am/lib/kit"

export interface WorkListProps {
  /** Heading above the list. */
  title?: string
  /** Hint inside the add field. */
  placeholder?: string
  /** Tasks shown at the start. */
  items?: Array<{ label: string; due: string; done: boolean }>
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_WORK_LIST_ITEMS: NonNullable<WorkListProps["items"]> = [
  { label: "Print name badges", due: "Mon", done: true },
  { label: "Confirm the caterer", due: "Tue", done: false },
  { label: "Test the projector", due: "Wed", done: false },
  { label: "Send the parking map", due: "Thu", done: false },
]

/**
 * A short list you can finish and add to.
 *
 * Keyboard and screen readers: Each task is a real checkbox with its own label. Press Enter in the field to add a task.
 *
 * When not to use it: Skip it for long projects with owners and dates across teams. Task Board fits those better.
 *
 * @example
 * <WorkList
 *   title="Before the open day"
 *   placeholder="Add something"
 *   items={[
 *     { label: "Print name badges", due: "Mon", done: true },
 *     { label: "Confirm the caterer", due: "Tue", done: false },
 *   ]}
 * />
 */
export function WorkList({
  title = "Before the open day",
  items = DEFAULT_WORK_LIST_ITEMS,
  placeholder = "Add something",
  style,
}: WorkListProps) {
  const [ref, shown] = useReveal()
  const [list, setList] = React.useState<any[]>(items.map((i: any) => ({ ...i })))
  const [text, setText] = React.useState("")
  const key = JSON.stringify(items)
  React.useEffect(() => setList(items.map((i: any) => ({ ...i }))), [key])
  const left = list.filter((i) => !i.done).length
  return (
    <div ref={ref} style={{ ...style, ...card }}>
      <div style={{ ...between, padding: "18px 20px 8px" }}>
        <span style={strong}>{title}</span>
        <span style={{ ...small, ...num }}>{left} left</span>
      </div>
      {list.map((i, k) => (
        <label
          key={k}
          className="kit-row"
          style={{ ...row, gap: 12, minHeight: 42, padding: "0 20px", cursor: "pointer", ...rise(k, shown) }}
        >
          <input
            className="kit-field"
            type="checkbox"
            checked={i.done}
            onChange={() => setList(list.map((x, j) => (j === k ? { ...x, done: !x.done } : x)))}
            style={{ width: 18, height: 18, margin: 0, accentColor: c.arc }}
          />
          <span style={{ flex: 1, color: i.done ? c.dim : c.text, textDecoration: i.done ? "line-through" : "none" }}>
            {i.label}
          </span>
          <span style={small}>{i.due}</span>
        </label>
      ))}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!text.trim()) return
          setList([...list, { label: text.trim(), due: "Today", done: false }])
          setText("")
        }}
        style={{ ...row, borderTop: "1px solid " + c.line, padding: "4px 20px", marginTop: 8, color: c.dim }}
      >
        <Icon name="plus" />
        <input
          className="kit-field"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label={placeholder}
          placeholder={placeholder}
          style={{ ...type, fontSize: 16, flex: 1, minWidth: 0, height: 40, border: 0, background: "transparent", color: c.text }}
        />
      </form>
    </div>
  )
}
