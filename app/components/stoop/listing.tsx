"use client"

import * as React from "react"
import { ArchiveBoxIcon, ArrowUpIcon, CameraIcon, MicrophoneIcon, PhotoIcon } from "@heroicons/react/24/outline"

import { cn } from "@/lib/utils"

import { IconButton } from "./icon-button"
import { PhotoPill, PriceTag } from "./tag"
import type { IconComponent } from "./types"

/** The illustrations on the Figma Illustrations page, served from /illustrations. */
export type IllustrationName =
  | "armchair"
  | "bed"
  | "burst"
  | "cabinet"
  | "chair"
  | "chaise"
  | "chest"
  | "desk"
  | "house"
  | "lamp"
  | "pouf"
  | "shell-chair"
  | "sideboard"
  | "tulip-chair"

export type IllustrationProps = Omit<React.ComponentProps<"img">, "src"> & {
  name: IllustrationName
}

/** A Stoop illustration (Figma "illustration/*"). Decorative unless you pass `alt`. */
export function Illustration({ name, alt = "", className, ...props }: IllustrationProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/illustrations/${name}.svg`}
      alt={alt}
      aria-hidden={alt === "" ? true : undefined}
      className={cn("pointer-events-none select-none", className)}
      {...props}
    />
  )
}

export type ItemCardProps = React.ComponentProps<"div"> & {
  /** The tile colour, as a bg-tile-* class. */
  tile: string
  price: React.ReactNode
  /** The item photo. */
  src?: string
  alt?: string
  /** Or an illustration when there is no photo. */
  illustration?: IllustrationName
}

/**
 * Stoop Item card, Small (Figma "Item card", 35:26). A Home mosaic tile: the
 * photo or an illustration on a tile colour, with a price tag.
 */
export function ItemCard({ tile, price, src, alt = "", illustration, className, ...props }: ItemCardProps) {
  return (
    <div data-slot="item-card" className={cn("relative flex p-2", tile, className)} {...props}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="size-full rounded-lg object-cover" />
      ) : illustration ? (
        <span className="flex size-full items-center justify-center">
          <Illustration name={illustration} className="h-auto w-[73%]" />
        </span>
      ) : null}
      <PriceTag className="absolute bottom-3 left-3">{price}</PriceTag>
    </div>
  )
}

export type DetailTileProps = Omit<React.ComponentProps<"button">, "type"> & {
  /** Value: an icon, label and value. Meter: condition as 4 bars. */
  type?: "value" | "meter"
  label: React.ReactNode
  /** The Value tile’s value (“Storage › Sideboards”). */
  value?: React.ReactNode
  /** The Meter tile’s filled bars, 0–4. */
  level?: number
  /** The Value tile’s icon, Heroicons Outline 24. */
  icon?: IconComponent
  /** The Value tile’s icon tile colour, as a bg-tile-* class. */
  tile?: string
}

/**
 * Stoop Detail tile (Figma "Detail tile", 36:36). A detail Boxie filled in on
 * the review step, tappable to change. Two per row with spacing/sm.
 */
export function DetailTile({
  type = "value",
  label,
  value,
  level = 0,
  icon: Icon = ArchiveBoxIcon,
  tile = "bg-tile-sage",
  className,
  ...props
}: DetailTileProps) {
  return (
    <button
      type="button"
      data-slot="detail-tile"
      className={cn(
        "flex h-[68px] min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-xl bg-surface px-3 text-left transition-colors outline-none hover:bg-surface-hover focus-visible:focus-ring",
        className
      )}
      {...props}
    >
      {type === "meter" ? (
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="type-caption text-fg-secondary">{label}</span>
          <span
            className="flex gap-1"
            role="meter"
            aria-valuemin={0}
            aria-valuemax={4}
            aria-valuenow={level}
          >
            {[0, 1, 2, 3].map((bar) => (
              <span
                key={bar}
                className={cn("h-2 flex-1 rounded-xs", bar < level ? "bg-success-icon" : "bg-edge")}
              />
            ))}
          </span>
        </span>
      ) : (
        <>
          <span
            className={cn(
              "flex size-[38px] shrink-0 items-center justify-center rounded-md text-fg-on-tile",
              tile
            )}
          >
            <Icon aria-hidden className="size-5" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="type-caption text-fg-secondary">{label}</span>
            <span className="type-label-sm text-fg-primary">{value}</span>
          </span>
        </>
      )}
    </button>
  )
}

export type StatProps = React.ComponentProps<"div"> & {
  label: React.ReactNode
  value: React.ReactNode
  /** A short line after the value (“· open to offers”). */
  unit?: React.ReactNode
}

/** Stoop Stat (Figma "Stat", 36:37). A key number with an overline: “ASKING €140”. */
export function Stat({ label, value, unit, className, ...props }: StatProps) {
  return (
    <div data-slot="stat" className={cn("flex flex-col gap-1", className)} {...props}>
      <p className="type-overline text-fg-secondary">{label}</p>
      <p className="flex items-baseline gap-1.5 whitespace-nowrap">
        <span className="type-h3 text-fg-primary">{value}</span>
        {unit ? <span className="type-body-sm text-fg-secondary">{unit}</span> : null}
      </p>
    </div>
  )
}

export type PriceRangeProps = React.ComponentProps<"div"> & {
  price: number
  low: number
  high: number
  /** Prices similar items sold for nearby; each is a dot on the track. */
  sales: number[]
  currency?: string
}

const SALE_DOTS = [
  "bg-info-icon",
  "bg-warning-icon",
  "bg-fg-accent",
  "bg-success-icon",
  "bg-tile-apricot",
] as const
/** Each sale dot sits a little above or below the track, as in Figma. */
const SALE_LIFT = [6, 2, 7, 3, 6] as const

/**
 * Stoop Price range (Figma "Price range", 36:42). Boxie’s suggested price
 * against what similar items sold for nearby: each dot is a sale, the ink
 * marker is your price.
 */
export function PriceRange({
  price,
  low,
  high,
  sales,
  currency = "€",
  className,
  ...props
}: PriceRangeProps) {
  const at = (n: number) => `${Math.min(100, Math.max(0, ((n - low) / (high - low)) * 100))}%`
  return (
    <div
      data-slot="price-range"
      className={cn("flex w-full items-center gap-4 rounded-xl bg-surface px-4 py-3", className)}
      {...props}
    >
      <div className="flex flex-col gap-0.5">
        <p className="type-caption text-fg-secondary">Price</p>
        <p className="type-h3 text-fg-primary">
          {currency}
          {price}
        </p>
      </div>
      <div className="relative h-[50px] min-w-0 flex-1">
        <span className="absolute inset-x-0 top-[18px] h-1 rounded-xs bg-edge" />
        {sales.map((sale, index) => (
          <span
            key={index}
            aria-hidden
            className={cn("absolute size-[9px] -translate-x-1/2 rounded-full", SALE_DOTS[index % SALE_DOTS.length])}
            style={{ left: at(sale), top: SALE_LIFT[index % SALE_LIFT.length] }}
          />
        ))}
        <span
          aria-hidden
          className="absolute top-3 size-4 -translate-x-1/2 rounded-full border-3 border-page bg-action"
          style={{ left: at(price) }}
        />
        <p className="type-caption absolute bottom-0 left-0 text-fg-secondary">
          {currency}
          {low}
        </p>
        <p className="type-caption absolute right-0 bottom-0 text-fg-secondary">
          {currency}
          {high} · {sales.length} sold nearby
        </p>
      </div>
    </div>
  )
}

export type NotesFieldProps = Omit<React.ComponentProps<"form">, "onSubmit"> & {
  placeholder?: string
  /** Create listing: the ink button. Called with the note (may be empty). */
  onSubmitNote?: (note: string) => void
}

/**
 * Stoop Notes field (Figma "Notes field", 36:56). A longer note for Boxie on
 * the analysis step, with Add photo, Add from gallery and Dictate.
 */
export function NotesField({
  placeholder = "Anything Boxie should know? e.g. tiny scuff on top",
  onSubmitNote,
  className,
  ...props
}: NotesFieldProps) {
  const [note, setNote] = React.useState("")
  return (
    <form
      data-slot="notes-field"
      className={cn(
        "flex h-44 w-full flex-col gap-2 rounded-2xl border border-edge bg-raised pt-4 pr-2 pb-2 pl-4",
        className
      )}
      onSubmit={(event) => {
        event.preventDefault()
        onSubmitNote?.(note.trim())
      }}
      {...props}
    >
      <textarea
        aria-label="Notes for Boxie"
        placeholder={placeholder}
        value={note}
        onChange={(event) => setNote(event.target.value)}
        className="type-body-lg min-h-0 flex-1 resize-none bg-transparent pr-2 text-fg-primary outline-none placeholder:text-fg-tertiary"
      />
      <div className="flex items-center gap-1">
        <IconButton variant="plain" icon={CameraIcon} label="Add photo" />
        <IconButton variant="plain" icon={PhotoIcon} label="Add from gallery" />
        <IconButton variant="plain" icon={MicrophoneIcon} label="Dictate" />
        <span className="flex-1" />
        <IconButton type="submit" variant="primary" icon={ArrowUpIcon} label="Create listing" />
      </div>
    </form>
  )
}

export type ListingPhotoProps = React.ComponentProps<"figure"> & {
  src: string
  alt: string
  /** The frame’s tile colour, as a bg-tile-* class. */
  tile?: string
  index?: React.ReactNode
  caption?: React.ReactNode
}

/**
 * Stoop Listing photo (Figma "Listing photo", 60:470). A listing’s photo in
 * its tile frame with the photo count and a caption.
 */
export function ListingPhoto({
  src,
  alt,
  tile = "bg-tile-blush",
  index,
  caption,
  className,
  ...props
}: ListingPhotoProps) {
  return (
    <figure
      data-slot="listing-photo"
      className={cn("flex w-full flex-col gap-2 rounded-2xl px-3 pt-3 pb-2", tile, className)}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-50 w-full rounded-lg object-cover" />
      <figcaption className="type-overline flex justify-between px-1 text-fg-on-tile">
        <span>{index}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  )
}

export type PhotoStagePill = {
  label: React.ReactNode
  /** A colour or material swatch (any CSS colour). */
  swatch?: string
  dot?: "success" | "warning"
  /** Where the pill sits, in px from the stage’s top-left. */
  x: number
  y: number
}

export type PhotoStageProps = React.ComponentProps<"div"> & {
  src: string
  alt: string
  pills: PhotoStagePill[]
}

/**
 * Stoop Photo stage (Figma "Photo stage", 60:475). Boxie’s staged photo with
 * the details it read pinned around it (Review). 358 × 250 at phone width.
 */
export function PhotoStage({ src, alt, pills, className, ...props }: PhotoStageProps) {
  return (
    <div
      data-slot="photo-stage"
      className={cn("relative h-[250px] w-full max-w-[358px] self-center", className)}
      {...props}
    >
      <span
        aria-hidden
        className="absolute top-[-11px] left-1/2 size-[272px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(226_163_94/0.55),rgb(226_163_94/0))]"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute top-[34px] left-1/2 h-46 w-[150px] -translate-x-1/2 rotate-3 rounded-lg border-5 border-on-photo object-cover"
      />
      {pills.map((pill, index) => (
        <PhotoPill
          key={index}
          swatch={pill.swatch}
          dot={pill.dot}
          className="absolute shadow-composer"
          style={{ left: pill.x, top: pill.y }}
        >
          {pill.label}
        </PhotoPill>
      ))}
    </div>
  )
}

const ORBIT: { name: IllustrationName; x: number; y: number }[] = [
  { name: "chair", x: 142, y: -3 },
  { name: "shell-chair", x: 237, y: 37 },
  { name: "armchair", x: 277, y: 132 },
  { name: "lamp", x: 237, y: 227 },
  { name: "tulip-chair", x: 142, y: 267 },
  { name: "chaise", x: 47, y: 227 },
  { name: "desk", x: 7, y: 132 },
  { name: "bed", x: 47, y: 37 },
]

export type BoxieOrbitProps = React.ComponentProps<"div"> & {
  src: string
  alt: string
}

/**
 * Stoop Boxie orbit (Figma "Boxie orbit", 60:494). Boxie at work: the item
 * photo in a circle, ringed by the furniture it is comparing.
 */
export function BoxieOrbit({ src, alt, className, ...props }: BoxieOrbitProps) {
  return (
    <div data-slot="boxie-orbit" className={cn("relative h-[310px] w-[330px]", className)} {...props}>
      <span
        aria-hidden
        className="absolute top-[35px] left-[45px] size-60 rounded-full bg-[radial-gradient(closest-side,rgb(226_163_94/0.55),rgb(226_163_94/0))]"
      />
      <div aria-hidden className="absolute inset-0">
        <svg className="absolute top-5 left-[30px] size-[270px] overflow-visible" viewBox="0 0 270 270">
          <circle
            cx="135"
            cy="135"
            r="134.25"
            className="fill-none stroke-edge-outline"
            strokeWidth={1.5}
            strokeDasharray="2 6"
          />
        </svg>
        {ORBIT.map((item) => (
          <span
            key={item.name}
            className="absolute size-[46px]"
            style={{ left: item.x, top: item.y }}
          >
            <Illustration name={item.name} className="size-full" />
          </span>
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute top-[88px] left-[98px] size-[134px] rounded-full border-5 border-on-photo object-cover shadow-photo"
      />
    </div>
  )
}

export type LiveCardProps = React.ComponentProps<"div"> & {
  src: string
  alt: string
  name: React.ReactNode
  price: React.ReactNode
  /** The card’s tile colour, as a bg-tile-* class. */
  tile?: string
}

/** Stoop Live card (Figma "Live card", 59:494). The listing as it went live. */
export function LiveCard({ src, alt, name, price, tile = "bg-tile-blush", className, ...props }: LiveCardProps) {
  return (
    <div
      data-slot="live-card"
      className={cn("flex w-55 flex-col gap-2 rounded-3xl px-2 pt-2 pb-3 shadow-card", tile, className)}
      {...props}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="h-45 w-full rounded-lg object-cover" />
      <div className="flex items-center justify-between px-1 text-fg-on-tile">
        <span className="type-label-sm">{name}</span>
        <span className="type-h6">{price}</span>
      </div>
    </div>
  )
}

const CONFETTI = [
  { x: 50, y: 20, size: 8, color: "bg-tile-apricot" },
  { x: 255, y: 20, size: 6, color: "bg-tile-lavender" },
  { x: 20, y: 170, size: 7, color: "bg-tile-mint" },
  { x: 300, y: 160, size: 8, color: "bg-fg-accent" },
  { x: 260, y: 300, size: 6, color: "bg-tile-apricot" },
  { x: 90, y: 305, size: 7, color: "bg-tile-lavender" },
] as const

const AROUND: { name: IllustrationName; x: number; y: number; size: number; rotate: number }[] = [
  { name: "lamp", x: 18, y: 40, size: 44, rotate: -8 },
  { name: "armchair", x: 270, y: 40, size: 48, rotate: 14 },
  { name: "shell-chair", x: 10, y: 250, size: 40, rotate: 6 },
  { name: "tulip-chair", x: 280, y: 260, size: 46, rotate: -10 },
]

export type CelebrationProps = Omit<LiveCardProps, "className"> & { className?: string }

/**
 * Stoop Celebration (Figma "Celebration", 59:503). The Item uploaded moment:
 * the Live card with furniture and confetti around it. 340 × 320.
 */
export function Celebration({ className, ...card }: CelebrationProps) {
  return (
    <div data-slot="celebration" className={cn("relative h-80 w-[340px]", className)}>
      {CONFETTI.map((dot, index) => (
        <span
          key={index}
          aria-hidden
          className={cn("absolute rounded-full", dot.color)}
          style={{ left: dot.x, top: dot.y, width: dot.size, height: dot.size }}
        />
      ))}
      {AROUND.map((item) => (
        <Illustration
          key={item.name}
          name={item.name}
          className="absolute"
          style={{
            left: item.x,
            top: item.y,
            width: item.size,
            height: item.size,
            transform: `rotate(${item.rotate}deg)`,
          }}
        />
      ))}
      <LiveCard {...card} className="absolute top-10 left-[60px] rotate-4" />
    </div>
  )
}
