import { Button as ButtonPrimitive } from "@base-ui/react/button"

import { cn } from "@/lib/utils"

import type { IconComponent } from "./types"

export type ChipProps = ButtonPrimitive.Props & {
  /** Outline for answers and filters (“ASAP”); Soft for suggestions (“Any time”). */
  variant?: "outline" | "soft"
  /** Large 44 for quick offers and time slots; Medium 36 for answers and filters. */
  size?: "large" | "medium"
  /** The person’s pick: peach with a terracotta edge. Exposed as `aria-pressed`. */
  selected?: boolean
  /** Ink, for a filter that is on. */
  active?: boolean
  /** Leading icon, Heroicons Micro 16 (`@heroicons/react/16/solid`). */
  icon?: IconComponent
}

/**
 * Stoop Chip (Figma "Chip", 24:67). A choice the person can pick.
 * Wrap a group with `flex flex-wrap gap-1.5` (spacing/xs).
 */
export function Chip({
  variant = "outline",
  size = "medium",
  selected,
  active,
  icon: Icon,
  className,
  children,
  ...props
}: ChipProps) {
  return (
    <ButtonPrimitive
      data-slot="chip"
      aria-pressed={selected}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border whitespace-nowrap transition-colors outline-none focus-visible:focus-ring disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0",
        size === "large" ? "type-body-lg h-11 px-4" : "type-body-sm h-9 px-3",
        selected
          ? "border-edge-selected bg-chip-selected text-fg-on-tile"
          : active
            ? "border-transparent bg-inverse text-fg-on-ink"
            : variant === "outline"
              ? "border-edge text-fg-primary hover:bg-chip-hover focus-visible:bg-page"
              : "border-transparent bg-chip-soft text-fg-primary hover:bg-surface-hover",
        className
      )}
      {...props}
    >
      {Icon ? <Icon aria-hidden /> : null}
      {children}
    </ButtonPrimitive>
  )
}

export type DayPillProps = ButtonPrimitive.Props & {
  /** The weekday letter (“S”). Leave out for a letter-only row. */
  day?: string
  /** The date (“21”), or the letter in a letter-only row. */
  date: React.ReactNode
  selected?: boolean
  /** The apricot dot: both people are free that day. */
  dot?: boolean
}

/**
 * Stoop Day pill (Figma "Day pill", 24:149). One day in a week picker
 * (“I’m around on”). Selected is ink. Put seven in a row with `flex-1`.
 */
export function DayPill({ day, date, selected, dot, className, ...props }: DayPillProps) {
  return (
    <ButtonPrimitive
      data-slot="day-pill"
      aria-pressed={selected}
      className={cn(
        "group flex h-[54px] min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full transition-colors outline-none focus-visible:focus-ring disabled:pointer-events-none",
        selected ? "bg-action text-fg-on-ink" : "bg-surface text-fg-primary hover:bg-surface-hover",
        "disabled:text-fg-disabled",
        className
      )}
      {...props}
    >
      {day ? (
        <span
          className={cn(
            "type-caption",
            selected ? "text-fg-on-ink" : "text-fg-secondary group-disabled:text-fg-disabled"
          )}
        >
          {day}
        </span>
      ) : null}
      <span className="type-button-sm">{date}</span>
      {dot ? <span aria-hidden className="size-[5px] rounded-full bg-tile-apricot" /> : null}
    </ButtonPrimitive>
  )
}
