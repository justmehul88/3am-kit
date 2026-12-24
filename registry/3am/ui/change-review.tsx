"use client"

import * as React from "react"
import { c, card, between, strong, small, bare, row, Icon, num } from "@/registry/3am/lib/kit"

export interface ChangeReviewProps {
  /** Heading above the files. */
  title?: string
  /** Files with the lines before and after. */
  files?: Array<{ name: string; added: number; removed: number; before: string; after: string }>
  /** Typeface of the code. */
  font?: React.CSSProperties
  /** Extra styles for the outer box. */
  style?: React.CSSProperties
}

const DEFAULT_CHANGE_REVIEW_FILES: NonNullable<ChangeReviewProps["files"]> = [
  { name: "cart/total.ts", added: 6, removed: 2, before: "return items.sum(price)", after: "return toCents(items.sum(price))" },
  { name: "cart/receipt.tsx", added: 3, removed: 3, before: "<Total>{total}</Total>", after: "<Total>{format(total)}</Total>" },
  { name: "tests/total.test.ts", added: 18, removed: 0, before: "// no rounding test", after: "expect(total(3)).toBe(29.97)" },
]

const DEFAULT_CODE_FONT: React.CSSProperties = {
  fontFamily: '"JetBrains Mono", ui-monospace, monospace',
  fontSize: 13,
  lineHeight: 1.6,
}

/**
 * Edited files with the old and new line.
 *
 * Keyboard and screen readers: Each file opens with a button that says whether it is open. Added and removed lines have a sign, not only a color.
 *
 * When not to use it: Skip it for very long files. It shows short excerpts well.
 *
 * @example
 * <ChangeReview
 *   title="Round prices to cents"
 *   files={[
 *     { name: "cart/total.ts", added: 6, removed: 2, before: "return items.sum(price)", after: "return toCents(items.sum(price))" },
 *     { name: "cart/receipt.tsx", added: 3, removed: 3, before: "<Total>{total }</Total>", after: "<Total>{format(total) }</Total>" },
 *   ]}
 * />
 */
export function ChangeReview({
  title = "Round prices to cents",
  files = DEFAULT_CHANGE_REVIEW_FILES,
  font = DEFAULT_CODE_FONT,
  style,
}: ChangeReviewProps) {
  const [open, setOpen] = React.useState(0)
  const line = (kind: string, text: string) => (
    <div
      style={{
        display: "flex",
        gap: 10,
        padding: "3px 16px",
        background: kind === "+" ? "rgba(140, 199, 154,0.12)" : "rgba(255, 107, 87,0.12)",
        color: c.text,
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere",
      }}
    >
      <span style={{ color: kind === "+" ? c.good : c.bad }}>{kind}</span>
      <span>{text}</span>
    </div>
  )
  return (
    <div style={{ ...style, ...card }}>
      <div style={{ ...between, padding: "14px 16px" }}>
        <span style={strong}>{title}</span>
        <span style={small}>{files.length} files</span>
      </div>
      {files.map((f: any, i: number) => (
        <div key={i} style={{ borderTop: "1px solid " + c.line }}>
          <button
            className="kit-btn"
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
            style={{ ...bare, ...row, width: "100%", boxSizing: "border-box", padding: "12px 16px" }}
          >
            <span style={{ transform: open === i ? "none" : "rotate(-90deg)", transition: "transform .2s", color: c.dim }}>
              <Icon name="chevron" size={14} />
            </span>
            <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{f.name}</span>
            <span style={{ color: c.good, ...num }}>+{f.added}</span>
            <span style={{ color: c.bad, ...num }}>-{f.removed}</span>
          </button>
          {open === i && (
            <div style={{ padding: "6px 0 12px", ...font }}>
              {line("-", f.before)}
              {line("+", f.after)}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
