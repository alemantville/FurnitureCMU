import { Button as UIButton } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import type { IconComponent } from "./types"

type UIButtonProps = React.ComponentProps<typeof UIButton>

export type ButtonProps = Omit<UIButtonProps, "variant" | "size"> & {
  /**
   * Primary (ink) = the one main action on a screen. Secondary (outline) and
   * Soft (bg/surface) are the alternatives.
   */
  variant?: "primary" | "secondary" | "soft"
  /** Large 56 at the bottom of screens; Medium 48 inline and in the Action tray. */
  size?: "large" | "medium"
  /** Leading icon, Heroicons Mini 20 (`@heroicons/react/20/solid`). */
  icon?: IconComponent
  /** Trailing icon, e.g. ArrowRightIcon for “Pick times →”. */
  trailingIcon?: IconComponent
}

/**
 * Stoop Button (Figma "Button", 21:170). Every tappable action with a label.
 * Hover, focus and disabled are real states; stretch with `className="w-full"`.
 */
export function Button({
  variant = "primary",
  size = "large",
  icon: Icon,
  trailingIcon: TrailingIcon,
  children,
  ...props
}: ButtonProps) {
  return (
    <UIButton
      variant={variant === "primary" ? "default" : variant}
      size={size === "large" ? "lg" : "default"}
      {...props}
    >
      {Icon ? <Icon aria-hidden data-icon="inline-start" /> : null}
      {children}
      {TrailingIcon ? <TrailingIcon aria-hidden data-icon="inline-end" /> : null}
    </UIButton>
  )
}

export type SmallButtonProps = Omit<UIButtonProps, "variant" | "size"> & {
  /** Primary (ink), or Raised (white) for tinted backgrounds such as a Notice. */
  variant?: "primary" | "raised"
}

/**
 * Stoop Small button (Figma "Small button", 22:18). A compact 32px action
 * inside notices and cards (“View post”, “Try again”).
 */
export function SmallButton({ variant = "primary", className, ...props }: SmallButtonProps) {
  return (
    <UIButton
      variant="default"
      size="sm"
      className={cn(
        variant === "raised" && "bg-raised text-fg-primary hover:bg-surface disabled:bg-raised",
        className
      )}
      {...props}
    />
  )
}
