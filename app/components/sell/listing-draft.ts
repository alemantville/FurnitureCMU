"use client"

import * as React from "react"

import type { PhotoAnalysis } from "@/lib/assistant/vision"

/**
 * The seller's photos and what the assistant saw in them, shared across
 * the sell flow. Kept in sessionStorage like the chat history: it survives
 * a reload and clears when the tab closes. Photos are already resized.
 */
export type ListingDraft = {
  photos: string[]
  analysis?: PhotoAnalysis & { engine: "openrouter" | "sample"; fallback: boolean }
  /** Where buyers collect it: a neighbourhood and city, never a street. */
  location?: string
  /** When the seller wants it sold by, e.g. "As soon as possible" or "By Fri 27". */
  sellBy?: string
}

const KEY = "stoop:listing-draft"
const EMPTY: ListingDraft = { photos: [] }
let draft: ListingDraft | null = null
const listeners = new Set<() => void>()

function read(): ListingDraft {
  if (draft) return draft
  try {
    const saved = window.sessionStorage.getItem(KEY)
    draft = saved ? (JSON.parse(saved) as ListingDraft) : EMPTY
  } catch {
    draft = EMPTY
  }
  return draft
}

function write(next: ListingDraft) {
  draft = next
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage full or blocked: the draft still lasts until the page reloads.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function setPhotos(photos: string[]) {
  write({ ...read(), photos, analysis: undefined })
}

export function setLocation(location: string) {
  write({ ...read(), location })
}

export function setSellBy(sellBy: string) {
  write({ ...read(), sellBy })
}

export function setAnalysis(analysis: NonNullable<ListingDraft["analysis"]>) {
  write({ ...read(), analysis })
}

export function useListingDraft() {
  return React.useSyncExternalStore(subscribe, read, () => EMPTY)
}

/**
 * What the item is, when the assistant was confident about the photos
 * (e.g. "Rattan armchair"); null when it was unsure or it isn't furniture.
 */
export function confidentTitle(draft: ListingDraft) {
  const a = draft.analysis
  return a && a.isFurniture && a.confidence !== "low" ? a.title : null
}

/** The item for the chat assistant's context, once real photos were analysed. */
export function draftItem() {
  const draft = read()
  return draft.analysis?.engine === "openrouter" ? (confidentTitle(draft) ?? undefined) : undefined
}
