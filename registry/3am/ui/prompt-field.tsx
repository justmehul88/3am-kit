"use client"

import * as React from "react"
import { c, bare, small, Icon, label as labelStyle } from "@/registry/3am/lib/kit"

export interface PromptFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "style" | "onSubmit"> {
  /** Text in the field at the start. */
  defaultValue?: string
  /** Hint inside the empty field. */
  placeholder?: string
  /** File name shown in the attachment chip. Pass an empty string for none. */
  defaultFile?: string
  /** Runs with the text and the file name. */
  onSend?: (value: string, file: string | null) => void
  style?: React.CSSProperties
}

/** A writing field with an attachment you can add and remove. */
export function PromptField({
  defaultValue = "Turn these interview notes into three clear findings",
  placeholder = "Ask for something",
  defaultFile = "interviews-march.txt",
  onSend,
  style,
  ...props
}: PromptFieldProps) {
  const [text, setText] = React.useState(defaultValue)
  const [file, setFile] = React.useState<string | null>(defaultFile || null)
  const input = React.useRef<HTMLInputElement>(null)
  return (
    <div
      style={{
        boxSizing: "border-box",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 18,
        padding: 16,
        background: c.raised,
        border: "1px solid " + c.line,
        color: c.text,
        ...style,
      }}
      {...props}
    >
      <textarea
        aria-label={placeholder}
        className="kit-field"
        value={text}
        placeholder={placeholder}
        rows={2}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "100%",
          boxSizing: "border-box",
          resize: "none",
          border: 0,
          padding: 0,
          background: "transparent",
          color: c.soft,
          fontFamily: "inherit",
          fontSize: 19,
          lineHeight: "1.5",
          letterSpacing: "-0.01em",
          outline: "none",
        }}
      />
      {file && (
        <div
          style={{
            alignSelf: "flex-start",
            display: "flex",
            alignItems: "center",
            gap: 8,
            height: 34,
            padding: "0 8px 0 10px",
            animation: "kit-in .22s cubic-bezier(.2,.8,.2,1) both",
            background: c.control,
            ...small,
            color: c.text,
          }}
        >
          <Icon name="file" />
          <span>{file}</span>
          <button
            type="button"
            aria-label={"Remove " + file}
            className="kit-btn"
            onClick={() => setFile(null)}
            style={{ ...bare, width: 24, height: 24, display: "grid", placeItems: "center", color: c.soft }}
          >
            <Icon name="x" size={14} />
          </button>
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button
          type="button"
          className="kit-btn"
          onClick={() => input.current?.click()}
          style={{
            ...bare,
            ...labelStyle,
            height: 36,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "0 12px 0 10px",
            border: "1px solid " + c.line,
            color: c.soft,
          }}
        >
          <Icon name="paperclip" />
          Add file
        </button>
        <input
          ref={input}
          type="file"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) setFile(f.name)
          }}
        />
        <button
          type="button"
          aria-label="Send"
          className="kit-btn"
          onClick={() => onSend?.(text, file)}
          style={{ ...bare, width: 36, height: 36, display: "grid", placeItems: "center", background: c.arc, color: c.ink }}
        >
          <Icon name="up" size={18} />
        </button>
      </div>
    </div>
  )
}
