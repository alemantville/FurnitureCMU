import { SparklesIcon } from "@heroicons/react/16/solid"

import { cn } from "@/lib/utils"

import type { IconComponent } from "./types"

const tones = {
  boxie: "bg-tag-ai text-tag-ai-fg",
  mint: "bg-tile-mint text-fg-on-tile",
  butter: "bg-tile-butter text-fg-on-tile",
  lavender: "bg-tile-lavender text-fg-on-tile",
  sky: "bg-tile-sky text-fg-on-tile",
  blush: "bg-tile-blush text-fg-on-tile",
  peach: "bg-tile-peach text-fg-on-tile",
  sage: "bg-tile-sage text-fg-on-tile",
} as const

export type TagTone = keyof typeof tones

export type TagProps = React.ComponentProps<"span"> & {
  /** Boxie (lime, spark) marks something Boxie worked out; the pastels are plain facts. */
  tone?: TagTone
  /** Heroicons Micro 16 (e.g. MapPinIcon for an area). Boxie gets the spark by default. */
  icon?: IconComponent
}

/**
 * Stoop Tag (Figma "Tag", 26:36). A static fact about an item or a plan:
 * category, area, condition, pickup window. Not tappable.
 */
export function Tag({ tone = "mint", icon, className, children, ...props }: TagProps) {
  const Icon = icon ?? (tone === "boxie" ? SparklesIcon : undefined)
  return (
    <span
      data-slot="tag"
      className={cn(
        "type-body-sm inline-flex h-7 w-fit shrink-0 items-center gap-1.5 rounded-full px-3 whitespace-nowrap",
        tones[tone],
        className
      )}
      {...props}
    >
      {Icon ? <Icon aria-hidden className={cn("shrink-0", tone === "boxie" ? "size-3" : "size-4")} /> : null}
      {children}
    </span>
  )
}

/** Stoop Price tag (Figma "Price tag", 26:37). The price on an item tile, white in both modes. */
export function PriceTag({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="price-tag"
      className={cn(
        "type-tag inline-flex h-5 w-fit items-center rounded-full bg-on-photo px-2 text-fg-on-tile",
        className
      )}
      {...props}
    />
  )
}

export type PhotoPillProps = React.ComponentProps<"span"> & {
  /** A colour or material swatch (“Sage green”, “Brass”): any CSS colour or token class. */
  swatch?: string
  /** A flag dot: success (“found it”) or warning (“Small chip on top”). */
  dot?: "success" | "warning"
}

/**
 * Stoop Photo pill (Figma "Photo pill", 26:39). A detail Boxie spotted,
 * pinned on a photo. White in both modes.
 */
export function PhotoPill({ swatch, dot, className, children, ...props }: PhotoPillProps) {
  return (
    <span
      data-slot="photo-pill"
      className={cn(
        "type-label-sm inline-flex h-[30px] w-fit items-center gap-1.5 rounded-full bg-on-photo px-3 whitespace-nowrap text-fg-on-tile",
        className
      )}
      {...props}
    >
      {swatch ? (
        <span aria-hidden className="size-3.5 shrink-0 rounded-full" style={{ backgroundColor: swatch }} />
      ) : null}
      {dot ? (
        <span
          aria-hidden
          className={cn(
            "size-2 shrink-0 rounded-full",
            dot === "success" ? "bg-success-icon" : "bg-warning-icon"
          )}
        />
      ) : null}
      {children}
    </span>
  )
}

/**
 * Stoop Photo caption (Figma "Photo caption", 26:43). Boxie’s note over a
 * photo or the camera view, on glass/dark.
 */
export function PhotoCaption({ className, children, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="photo-caption"
      className={cn(
        "type-body-sm flex h-10 items-center justify-center gap-2 rounded-full bg-glass-dark px-4 text-fg-on-photo backdrop-blur-sm",
        className
      )}
      {...props}
    >
      <SparklesIcon aria-hidden className="size-4 shrink-0" />
      <span className="truncate">{children}</span>
    </p>
  )
}

export type StatusLabelProps = React.ComponentProps<"p"> & {
  /** The live terracotta dot. Turn off for a plain eyebrow. */
  dot?: boolean
}

/** Stoop Status label (Figma "Status label", 26:47). An eyebrow above a heading (“3 PEOPLE LOOKING”). */
export function StatusLabel({ dot = true, className, children, ...props }: StatusLabelProps) {
  return (
    <p
      data-slot="status-label"
      className={cn("type-overline flex items-center gap-1.5 text-fg-secondary", className)}
      {...props}
    >
      {dot ? <span aria-hidden className="size-1.5 rounded-full bg-fg-accent" /> : null}
      {children}
    </p>
  )
}

const avatarTones = {
  blush: "bg-tile-blush",
  sky: "bg-tile-sky",
  mint: "bg-tile-mint",
  lavender: "bg-tile-lavender",
  sage: "bg-tile-sage",
  butter: "bg-tile-butter",
} as const

export type AvatarProps = React.ComponentProps<"span"> & {
  /** The person’s initial. */
  initial: string
  tone?: keyof typeof avatarTones
}

/** Stoop Avatar (Figma "Avatar", 26:64). A person’s initial on a tile colour, 40px. */
export function Avatar({ initial, tone = "blush", className, ...props }: AvatarProps) {
  return (
    <span
      data-slot="avatar"
      className={cn(
        "type-h5 inline-flex size-10 shrink-0 items-center justify-center rounded-full text-fg-on-tile",
        avatarTones[tone],
        className
      )}
      {...props}
    >
      {initial}
    </span>
  )
}
