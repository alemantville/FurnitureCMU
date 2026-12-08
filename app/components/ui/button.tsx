import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/*
 * Restyled with Stoop Design System 2.0 (Figma "Button" 21:170, "Small button" 22:18).
 *   default   = Stoop Primary   (ink)
 *   secondary = Stoop Secondary (outline, border/default)
 *   soft      = Stoop Soft      (bg/surface)
 *   link      = underlined Label/Small
 *   size lg = Large 56, default = Medium 48, sm = Small button 32
 * The other variants and sizes stay because other shadcn primitives use them.
 */
const buttonCva = cva(
  "group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-transparent bg-clip-padding whitespace-nowrap transition-colors outline-none select-none focus-visible:focus-ring active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none data-disabled:pointer-events-none aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "bg-action text-fg-on-ink hover:bg-action-hover disabled:bg-action-disabled disabled:text-fg-disabled",
        secondary:
          "border-edge bg-transparent text-fg-primary hover:bg-chip-hover focus-visible:bg-page aria-expanded:bg-chip-hover disabled:border-edge-subtle disabled:text-fg-disabled",
        soft: "bg-surface text-fg-primary hover:bg-surface-hover aria-expanded:bg-surface-hover disabled:text-fg-disabled",
        outline:
          "border-edge bg-transparent text-fg-primary hover:bg-chip-hover focus-visible:bg-page aria-expanded:bg-chip-hover disabled:border-edge-subtle disabled:text-fg-disabled",
        ghost:
          "text-fg-primary hover:bg-chip-hover aria-expanded:bg-chip-hover disabled:text-fg-disabled",
        destructive:
          "bg-error text-error-fg hover:bg-error/80 disabled:opacity-50",
        link: "type-label-sm rounded-sm text-fg-secondary underline decoration-from-font underline-offset-2 hover:text-fg-primary",
      },
      size: {
        default: "type-button-sm h-12 px-5",
        lg: "type-button-lg h-14 px-6",
        sm: "type-label-sm h-8 gap-1.5 px-3",
        xs: "type-caption h-7 gap-1 px-3 [&_svg:not([class*='size-'])]:size-4",
        icon: "size-11",
        "icon-lg": "size-14 [&_svg:not([class*='size-'])]:size-6",
        "icon-sm": "size-8 [&_svg:not([class*='size-'])]:size-4",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type ButtonVariantProps = VariantProps<typeof buttonCva>

/** Link buttons ignore size so their Label text style and auto height win. */
function buttonVariants(props: Parameters<typeof buttonCva>[0] = {}) {
  return buttonCva({
    ...props,
    size: props?.variant === "link" ? null : props?.size,
  })
}

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & ButtonVariantProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
