"use client"

import type { TagType } from "@/components/stoop"
import { useChatHistory, type HistoryTurn } from "@/components/sell/chat-history"
import { ITEM_PHOTO } from "@/components/sell/flow"
import { confidentTitle, useListingDraft } from "@/components/sell/listing-draft"

/** The scripted example the screens were designed with, used until the seller uploads photos. */
const EXAMPLE = {
  title: "Wooden armchair with beige cushions",
  description:
    "Solid wood armchair with removable beige cushions. Sturdy frame, light wear on the armrests. Some light marks on the back, shown in the photos.",
  category: "Armchairs › Wooden armchairs",
  colour: "Brown, beige",
  condition: "Good, light marks on the back",
  noun: "chairs",
  short: "armchair",
}

/**
 * The seller's answer on a step: the chip they tapped, or the last thing
 * they typed there. Null when they skipped or never answered.
 */
function answerOn(history: HistoryTurn[], slug: string) {
  const turns = history.filter((t) => t.slug === slug && t.role === "seller" && !t.passedOver)
  const last = turns.at(-1)
  if (!last || (last.choice && last.text === "Skip")) return null
  return last.text
}

/** "€40" from "let's go with €40" or "40 euros"; "Free" for a giveaway; null if no amount. */
function priceFrom(text: string | null) {
  if (!text) return null
  if (/\bfree\b|\bgive it away\b/i.test(text)) return "Free"
  const amount = text.match(/\d{1,5}/)
  return amount ? `€${amount[0]}` : null
}

/**
 * The listing as it stands: the seller's uploaded photos and what the
 * assistant saw in them, plus the price and lowest offer they chose in the
 * chat. Without an upload it is the scripted example, so the screens look
 * as designed.
 */
export function useListing() {
  const draft = useListingDraft()
  const { all: history } = useChatHistory()

  const analysis = draft.analysis
  const title = confidentTitle(draft)
  // Only a real analysis counts; the sample (no key, or the model failed) keeps the designed example.
  const fromPhotos = Boolean(analysis && analysis.engine === "openrouter" && title)
  // A field filled from real photos is marked AI; the scripted example keeps its designed tags.
  const tag = (designed: TagType): TagType => (fromPhotos ? "ai" : designed)

  const price = priceFrom(answerOn(history, "06-price")) ?? "€45"
  // Lowest offer: what they chose; none for "fixed price" or a skip; the scripted €36 if never reached.
  const lowest = answerOn(history, "07-lowest-offer")
  const reachedLowest = history.some((t) => t.slug === "07-lowest-offer")
  const lowestOffer = lowest
    ? /fixed|no offers/i.test(lowest)
      ? null
      : priceFrom(lowest)
    : reachedLowest
      ? null
      : "€36"

  return {
    /** The first uploaded photo, or the example photo. */
    photo: draft.photos[0] ?? ITEM_PHOTO,
    /** The uploaded photos (empty without an upload). */
    photos: draft.photos,
    /** Photos for a carousel: the uploads, or the example photo. */
    photoList: draft.photos.length ? draft.photos : [ITEM_PHOTO],
    photoCount: draft.photos.length
      ? `${draft.photos.length} photo${draft.photos.length > 1 ? "s" : ""}`
      : "2 photos",
    title: fromPhotos ? title! : EXAMPLE.title,
    /** Short name for sentences: "sofa", "armchair". */
    short: fromPhotos ? title!.toLowerCase() : EXAMPLE.short,
    description: fromPhotos && analysis!.description ? analysis!.description : EXAMPLE.description,
    category: fromPhotos ? analysis!.category : EXAMPLE.category,
    colour: fromPhotos ? analysis!.colour : EXAMPLE.colour,
    condition: fromPhotos ? analysis!.condition : EXAMPLE.condition,
    /** "Similar sofas near you…" */
    similar: fromPhotos ? analysis!.category.toLowerCase() : EXAMPLE.noun,
    price,
    /** The lowest offer the seller accepts, or null for a fixed price / skipped step. */
    lowestOffer,
    /** Where buyers collect it (area only). */
    location: draft.location ?? answerOn(history, "location") ?? "Gràcia, Barcelona",
    /** When they want it sold by, for the listing; null for "No rush", a skip, or not answered. */
    sellBy: (() => {
      const value = draft.sellBy ?? answerOn(history, "09-sell-by")
      return value && !/no rush/i.test(value) ? value : null
    })(),
    fromPhotos,
    tag,
  }
}
