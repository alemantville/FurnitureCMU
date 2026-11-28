"use client"

import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid"

import { cn } from "@/lib/utils"

import { IconButton } from "./icon-button"

export type PhotoCarouselProps = React.ComponentProps<"div"> & {
  /** Photo URLs, in order. */
  photos: string[]
  /** What the photos show, for screen readers (e.g. the listing title). */
  alt: string
  /** Show the "2 / 3" counter (on by default when there's more than one photo). */
  showCounter?: boolean
  /** Where the counter sits, so it can clear a top bar over the photo. */
  counterPosition?: "top" | "bottom"
}

/**
 * Stoop Photo carousel. Swipe (or scroll, or use the arrow keys) through the
 * seller's photos. One photo shows as a plain image; with more, arrows,
 * a counter and dots appear. Fills its parent: give the parent a height.
 */
export function PhotoCarousel({
  photos,
  alt,
  showCounter = true,
  counterPosition = "bottom",
  className,
  ...props
}: PhotoCarouselProps) {
  const track = React.useRef<HTMLDivElement>(null)
  const [index, setIndex] = React.useState(0)
  const many = photos.length > 1

  function go(to: number) {
    const el = track.current
    if (!el) return
    const next = Math.max(0, Math.min(photos.length - 1, to))
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" })
  }

  return (
    <div
      data-slot="photo-carousel"
      role={many ? "region" : undefined}
      aria-roledescription={many ? "carousel" : undefined}
      aria-label={many ? `${alt}: ${photos.length} photos` : undefined}
      className={cn("relative size-full overflow-hidden bg-tile", className)}
      {...props}
    >
      <div
        ref={track}
        tabIndex={many ? 0 : undefined}
        onScroll={(e) => {
          const el = e.currentTarget
          setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)))
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(index + 1)
          if (e.key === "ArrowLeft") go(index - 1)
        }}
        className="flex size-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-none [scrollbar-width:none] focus-visible:focus-ring [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- the seller's own photos
          <img
            key={i}
            src={src}
            alt={many ? `${alt}, photo ${i + 1} of ${photos.length}` : alt}
            draggable={false}
            className="size-full shrink-0 snap-center object-cover"
          />
        ))}
      </div>

      {many ? (
        <>
          <IconButton
            variant="glass"
            icon={ChevronLeftIcon}
            label="Previous photo"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="absolute top-1/2 left-2 hidden -translate-y-1/2 md:inline-flex"
          />
          <IconButton
            variant="glass"
            icon={ChevronRightIcon}
            label="Next photo"
            onClick={() => go(index + 1)}
            disabled={index === photos.length - 1}
            className="absolute top-1/2 right-2 hidden -translate-y-1/2 md:inline-flex"
          />
          {showCounter ? (
            <span
              aria-live="polite"
              className={cn(
                "type-caption absolute right-3 rounded-full bg-glass-dark px-2 py-0.5 text-fg-on-photo",
                counterPosition === "top" ? "top-3" : "bottom-3"
              )}
            >
              {index + 1} / {photos.length}
            </span>
          ) : null}
          <div aria-hidden className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
            {photos.map((_, i) => (
              <span
                key={i}
                className={cn(
                  "size-1.5 rounded-full bg-fg-on-photo transition-opacity",
                  i === index ? "opacity-100" : "opacity-50"
                )}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
