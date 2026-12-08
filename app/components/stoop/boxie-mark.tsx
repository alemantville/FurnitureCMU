import { cn } from "@/lib/utils"

/** Dot fills in Figma order: top-left, top-right, bottom-left, bottom-right. */
const DOTS = ["bg-tile-blush", "bg-tile-apricot", "bg-tile-sage", "bg-tile-sky"] as const

/**
 * Clockwise lighting order for the thinking animation (Figma Thinking
 * indicator steps 1→4 light dots 1, 2, 4, 3), as animation delays.
 */
const THINK_DELAY = ["0ms", "300ms", "900ms", "600ms"] as const

export type BoxieMarkProps = React.ComponentProps<"span"> & {
  /** Large (96) welcomes people on the chat screen; Small (15) sits beside Boxie’s messages. */
  size?: "large" | "small"
  /** Light one dot at a time, going round clockwise (the Thinking indicator). */
  thinking?: boolean
}

/**
 * Stoop Boxie mark (Figma "Boxie mark", 28:68). Boxie’s mark: four dots in
 * blush, apricot, sage and sky. Never recolour the dots.
 */
export function BoxieMark({ size = "small", thinking, className, ...props }: BoxieMarkProps) {
  return (
    <span
      data-slot="boxie-mark"
      aria-hidden
      className={cn(
        "grid shrink-0 grid-cols-2",
        size === "large" ? "size-24 gap-4" : "size-[15px] gap-[3px]",
        className
      )}
      {...props}
    >
      {DOTS.map((dot, index) => (
        <span
          key={dot}
          className={cn("rounded-full", dot, thinking && "animate-think opacity-30")}
          style={thinking ? { animationDelay: THINK_DELAY[index] } : undefined}
        />
      ))}
    </span>
  )
}

export type ThinkingIndicatorProps = React.ComponentProps<"p">

/**
 * Stoop Thinking indicator (Figma "Thinking indicator", 28:97). Shown while
 * Boxie works (PR H-02): the small mark lights one dot per 300ms, clockwise.
 */
export function ThinkingIndicator({
  className,
  children = "Boxie’s thinking…",
  ...props
}: ThinkingIndicatorProps) {
  return (
    <p
      data-slot="thinking-indicator"
      role="status"
      className={cn("type-body-md flex items-center gap-2 text-fg-secondary", className)}
      {...props}
    >
      <BoxieMark thinking />
      {children}
    </p>
  )
}
