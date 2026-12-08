import { Button as ButtonPrimitive } from "@base-ui/react/button"

import { cn } from "@/lib/utils"

import type { IconComponent } from "./types"

const variants = {
  primary:
    "bg-action text-fg-on-ink hover:bg-action-hover disabled:bg-action-disabled disabled:text-fg-disabled",
  soft: "bg-surface text-fg-primary hover:bg-surface-hover disabled:text-fg-disabled",
  plain: "text-fg-primary hover:bg-surface focus-visible:bg-page disabled:text-fg-disabled",
  raised: "bg-raised text-fg-primary hover:bg-surface disabled:text-fg-disabled",
  outline:
    "border border-edge text-fg-primary hover:bg-chip-hover focus-visible:bg-page disabled:border-edge-subtle disabled:text-fg-disabled",
} as const

const sizes = {
  large: "size-14 [&_svg]:size-6",
  medium: "size-11 [&_svg]:size-5",
  small: "size-8 [&_svg]:size-4",
} as const

export type IconButtonProps = Omit<ButtonPrimitive.Props, "children"> & {
  /**
   * Primary = Send. Soft = close, back, new chat. Plain = actions in a toolbar.
   * Raised = save on item tiles and back over photos. Outline = attach.
   */
  variant?: keyof typeof variants
  /** Large 56, Medium 44, Small 32. */
  size?: keyof typeof sizes
  /** Heroicons Outline 24 (`@heroicons/react/24/outline`). */
  icon: IconComponent
  /** Accessible name; the button has no visible text. */
  label: string
}

/** Stoop Icon button (Figma "Icon button", 22:139). Round, one icon. */
export function IconButton({
  variant = "soft",
  size = "medium",
  icon: Icon,
  label,
  className,
  ...props
}: IconButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="icon-button"
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors outline-none focus-visible:focus-ring disabled:pointer-events-none [&_svg]:shrink-0",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      <Icon aria-hidden />
    </ButtonPrimitive>
  )
}

export type ShutterProps = Omit<ButtonPrimitive.Props, "children">

/**
 * Stoop Shutter (Figma "Shutter", 54:423). The camera’s take-photo button: an
 * ink ring around a filled disc. Disabled while Boxie is still framing the item.
 */
export function Shutter({ className, ...props }: ShutterProps) {
  return (
    <ButtonPrimitive
      data-slot="shutter"
      aria-label="Take photo"
      className={cn(
        "inline-flex size-21 shrink-0 cursor-pointer items-center justify-center rounded-full border-4 border-fg-primary bg-page transition-transform outline-none focus-visible:focus-ring active:scale-95 disabled:pointer-events-none disabled:opacity-40",
        className
      )}
      {...props}
    >
      <span aria-hidden className="size-16 rounded-full bg-action" />
    </ButtonPrimitive>
  )
}
