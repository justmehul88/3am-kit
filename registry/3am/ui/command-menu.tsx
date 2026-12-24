"use client"

import * as React from "react"

export interface CommandItem {
  label: string
  group: string
  keys?: string
}

const DEFAULT_ITEMS: CommandItem[] = [
  { label: "Start a new draft", group: "Create", keys: "N" },
  { label: "Invite a reviewer", group: "People", keys: "I" },
  { label: "Compare versions", group: "Review", keys: "V" },
  { label: "Copy share link", group: "Share", keys: "L" },
]

export interface CommandMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Commands, with a group and the keys that run them. */
  items?: CommandItem[]
  /** Hint inside the search field. */
  placeholder?: string
  /** Shown when nothing matches. */
  emptyText?: string
  /** Runs when someone chooses a command. */
  onSelect?: (item: CommandItem) => void
}

/** A filterable command list with arrow-key and Enter support. */
export function CommandMenu({
  items = DEFAULT_ITEMS,
  placeholder = "Find a command",
  emptyText = "Nothing matches. Try a shorter word.",
  onSelect,
  className = "",
  ...props
}: CommandMenuProps) {
  const id = React.useId()
  const [query, setQuery] = React.useState("")
  const [index, setIndex] = React.useState(0)
  const found = items.filter((i) => (i.label + " " + i.group).toLowerCase().includes(query.trim().toLowerCase()))
  const current = Math.min(index, Math.max(0, found.length - 1))

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!found.length) return
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setIndex((current + 1) % found.length)
    }
    if (e.key === "ArrowUp") {
      e.preventDefault()
      setIndex((current - 1 + found.length) % found.length)
    }
    if (e.key === "Enter") {
      e.preventDefault()
      onSelect?.(found[current])
    }
  }

  return (
    <div
      className={
        "w-full overflow-hidden border border-[var(--kit-line,#2C2A25)] bg-[var(--kit-raised,#22211E)] text-sm leading-[1.4] text-[var(--kit-text,#F5F3EE)] " +
        className
      }
      {...props}
    >
      <input
        role="combobox"
        aria-expanded="true"
        aria-controls={id}
        aria-activedescendant={found.length ? id + "-" + current : undefined}
        aria-label={placeholder}
        value={query}
        placeholder={placeholder}
        onChange={(e) => {
          setQuery(e.target.value)
          setIndex(0)
        }}
        onKeyDown={onKeyDown}
        className="w-full border-0 border-b border-[var(--kit-line,#2C2A25)] bg-transparent px-4 py-[15px] text-base text-[var(--kit-text,#F5F3EE)] outline-none placeholder:text-[var(--kit-dim,#A19C90)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--kit-accent,#FFD400)]"
      />
      <div id={id} role="listbox" aria-label="Results" className="min-h-40 p-1.5">
        {found.map((item, i) => (
          <div
            key={item.label}
            id={id + "-" + i}
            role="option"
            aria-selected={i === current}
            onMouseEnter={() => setIndex(i)}
            onClick={() => onSelect?.(item)}
            className={
              "flex h-10 cursor-pointer items-center gap-2.5 px-2.5 transition-colors duration-100 " +
              (i === current ? "bg-[var(--kit-line,#2C2A25)]" : "")
            }
          >
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            <span className="text-[13px] text-[var(--kit-dim,#A19C90)]">{item.group}</span>
            {item.keys && (
              <span className="border border-[var(--kit-line,#2C2A25)] px-1.5 py-px text-xs text-[var(--kit-dim,#A19C90)]">
                {item.keys}
              </span>
            )}
          </div>
        ))}
        {!found.length && <div className="px-2.5 py-[11px] text-[var(--kit-dim,#A19C90)]">{emptyText}</div>}
      </div>
    </div>
  )
}
