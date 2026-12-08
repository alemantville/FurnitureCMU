import {
  CameraIcon as CameraOutlineIcon,
  ChevronRightIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  TagIcon,
} from "@heroicons/react/24/outline"
import { CameraIcon } from "@heroicons/react/20/solid"

import { cn } from "@/lib/utils"

import { BoxieMark } from "./boxie-mark"
import { Button } from "./button"
import type { IconComponent } from "./types"

export type BoxieMessageProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Latest = the newest message, with Boxie’s mark, in text/primary. Earlier = older ones. */
  state?: "latest" | "earlier"
  children: React.ReactNode
  /** An optional hint line under the message. */
  sub?: React.ReactNode
}

/**
 * Stoop Boxie message (Figma "Boxie message", 33:24). Boxie’s turn. No bubble:
 * it reads like the app speaking, in Body/XLarge.
 */
export function BoxieMessage({ state = "latest", sub, className, children, ...props }: BoxieMessageProps) {
  return (
    <div data-slot="boxie-message" className={cn("flex w-full items-start gap-3", className)} {...props}>
      <span
        className={cn(
          "flex size-7 shrink-0 items-center justify-center rounded-full",
          state === "earlier" && "hidden"
        )}
      >
        <BoxieMark />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p
          className={cn(
            "type-body-xl",
            state === "latest" ? "text-fg-primary" : "text-fg-secondary"
          )}
        >
          {children}
        </p>
        {sub ? <p className="type-body-sm text-fg-secondary">{sub}</p> : null}
      </div>
    </div>
  )
}

export type BubbleProps = React.ComponentProps<"div"> & {
  /** You = your reply, right-aligned. Them = the other person, left-aligned. */
  sender?: "you" | "them"
  /** A tick for a confirmation (“✓ Confirm”), Heroicons Mini 20. */
  icon?: IconComponent
}

/** Stoop Bubble (Figma "Bubble", 33:33). A person’s message. Grows to 280 wide, then wraps. */
export function Bubble({ sender = "you", icon: Icon, className, children, ...props }: BubbleProps) {
  return (
    <div
      data-slot="bubble"
      className={cn("flex w-full", sender === "you" ? "justify-end" : "justify-start", className)}
      {...props}
    >
      <p
        className={cn(
          "type-body-md flex max-w-[280px] items-center gap-1.5 rounded-xl bg-bubble px-4 py-2 text-fg-primary",
          sender === "you" ? "rounded-br-xs" : "rounded-bl-xs"
        )}
      >
        {Icon ? <Icon aria-hidden className="size-4 shrink-0" /> : null}
        <span>{children}</span>
      </p>
    </div>
  )
}

const pickerTones = {
  sell: { Icon: TagIcon, icon: "text-fg-accent", tile: "bg-accent-soft" },
  find: { Icon: MagnifyingGlassIcon, icon: "text-info-icon", tile: "bg-info" },
  give: { Icon: HeartIcon, icon: "text-success-icon", tile: "bg-success" },
} as const

export type PickerOptionProps = React.ComponentProps<"button"> & {
  /** Sell (terracotta, tag), Find (blue, search), Give (green, heart). */
  tone: keyof typeof pickerTones
  /** Row = the outline pill on the chat welcome; Card = the softer picker with a sub-line. */
  variant?: "row" | "card"
  /** The Card’s sub-line. */
  sub?: React.ReactNode
}

/** Stoop Picker option (Figma "Picker option", 33:73). One of Boxie’s three starting points. */
export function PickerOption({
  tone,
  variant = "row",
  sub,
  className,
  children,
  ...props
}: PickerOptionProps) {
  const { Icon, icon, tile } = pickerTones[tone]
  if (variant === "card") {
    return (
      <button
        type="button"
        data-slot="picker-option"
        className={cn(
          "flex h-[68px] w-full cursor-pointer items-center gap-3 rounded-2xl border border-edge-subtle bg-glass pr-3 pl-2 text-left backdrop-blur-md transition-colors outline-none hover:bg-surface focus-visible:focus-ring",
          className
        )}
        {...props}
      >
        <span className={cn("flex size-[46px] shrink-0 items-center justify-center rounded-full", tile)}>
          <Icon aria-hidden className={cn("size-6", icon)} />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="type-label-lg text-fg-primary">{children}</span>
          {sub ? <span className="type-body-sm text-fg-secondary">{sub}</span> : null}
        </span>
        <ChevronRightIcon aria-hidden className="size-4 shrink-0 text-fg-tertiary" />
      </button>
    )
  }
  return (
    <button
      type="button"
      data-slot="picker-option"
      className={cn(
        "type-body-lg flex h-[50px] w-full cursor-pointer items-center gap-3 rounded-full border border-edge bg-page px-4 text-left text-fg-primary transition-colors outline-none hover:bg-chip-hover focus-visible:focus-ring",
        className
      )}
      {...props}
    >
      <Icon aria-hidden className={cn("size-5 shrink-0", icon)} />
      {children}
    </button>
  )
}

export type ThumbnailProps = React.ComponentProps<"span"> & {
  /** The photo. Leave out for an empty slot to fill. */
  src?: string
  alt?: string
  /** Large 72, Small 54. */
  size?: "large" | "small"
  /** The tile colour behind the photo (the placeholder), as a bg-tile-* class. */
  tile?: string
}

/** Stoop Thumbnail (Figma "Thumbnail", 33:82). A photo the person added, or an empty slot. */
export function Thumbnail({
  src,
  alt = "",
  size = "large",
  tile = "bg-tile-blush",
  className,
  ...props
}: ThumbnailProps) {
  return (
    <span
      data-slot="thumbnail"
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden",
        size === "large" ? "size-18 rounded-lg" : "size-[54px] rounded-md",
        src
          ? tile
          : "border border-dashed border-edge-outline bg-surface text-fg-secondary [&_svg]:size-6",
        className
      )}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="size-full object-cover" />
      ) : (
        <CameraOutlineIcon aria-hidden />
      )}
    </span>
  )
}

export type PhotoRequestProps = React.ComponentProps<"div"> & {
  onTakePhotos?: () => void
  onGallery?: () => void
}

/**
 * Stoop Photo request (Figma "Photo request", 33:83). Boxie asks for photos at
 * the start of selling: example tiles, what to shoot, Take photos or Gallery.
 */
export function PhotoRequest({ onTakePhotos, onGallery, className, ...props }: PhotoRequestProps) {
  return (
    <div
      data-slot="photo-request"
      className={cn(
        "flex w-full flex-col items-center gap-3 rounded-2xl bg-page px-4 pt-5 pb-4 text-center",
        "dashed-outline",
        className
      )}
      {...props}
    >
      <div aria-hidden className="relative h-[120px] w-[190px]">
        <span className="absolute top-[18px] left-[18px] h-[88px] w-[76px] -rotate-4 rounded-lg bg-tile-sky" />
        <span className="absolute top-[20px] left-[96px] h-[88px] w-[76px] rotate-3 rounded-lg bg-tile-sage" />
        <span className="absolute top-[12px] left-[52px] h-[88px] w-[76px] rotate-4 rounded-lg bg-tile-blush" />
      </div>
      <p className="type-body-xl text-fg-primary">Add 2–3 photos</p>
      <p className="type-body-sm text-fg-secondary">
        The whole item, the back, and any marks. Messy rooms are fine.
      </p>
      <div className="flex w-full gap-2 pt-1.5">
        <Button size="medium" icon={CameraIcon} className="flex-1" onClick={onTakePhotos}>
          Take photos
        </Button>
        <Button size="medium" variant="secondary" onClick={onGallery}>
          Gallery
        </Button>
      </div>
    </div>
  )
}
