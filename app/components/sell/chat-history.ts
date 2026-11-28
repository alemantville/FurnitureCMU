"use client"

import * as React from "react"

import { SELL_SCREENS } from "@/components/sell/flow"
import type { Turn } from "@/lib/assistant/types"

/**
 * One message in the chat, and the step it was sent on. `choice` marks a
 * tapped decision (a chip); `question` marks the question it answered.
 */
export type HistoryTurn = Turn & {
  slug: string
  fallback?: boolean
  choice?: boolean
  question?: boolean
  /** An invisible marker: this step was passed over by a skip, so its screen recap is hidden later. */
  passedOver?: boolean
}

/**
 * The typed conversation across the whole sell flow, so it stays in the
 * chat when the seller moves between steps. Kept in sessionStorage: it
 * survives a reload and clears when the tab closes.
 */
const KEY = "stoop:chat-history"
const EMPTY: HistoryTurn[] = []
let turns: HistoryTurn[] | null = null
const listeners = new Set<() => void>()

function read(): HistoryTurn[] {
  if (turns) return turns
  try {
    const saved = window.sessionStorage.getItem(KEY)
    turns = saved ? (JSON.parse(saved) as HistoryTurn[]) : []
  } catch {
    turns = []
  }
  return turns
}

function write(next: HistoryTurn[]) {
  turns = next
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage blocked (private mode): the history still lasts until the page reloads.
  }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/** Where a step sits in the flow, for ordering the history. */
export function stepIndex(slug: string) {
  return SELL_SCREENS.findIndex((s) => s.slug === slug)
}

export function addTurn(turn: HistoryTurn) {
  write([...read(), turn])
}

/** Answering a step again (after going back) replaces what came after it, like editing a chat. */
export function rewindTo(slug: string) {
  const current = stepIndex(slug)
  if (current < 0) return // not a sell step (e.g. the buy screen): leave the sell history alone
  const kept = read().filter((t) => stepIndex(t.slug) <= current)
  if (kept.length !== read().length) write(kept)
}

/** Steps strictly between two sell steps, e.g. 05 when skipping from 04 to 06. */
function stepsBetween(fromSlug: string, toSlug: string) {
  const from = stepIndex(fromSlug)
  const to = stepIndex(toSlug)
  return SELL_SCREENS.slice(from + 1, Math.max(from + 1, to)).map((s) => s.slug)
}

/** Marks the steps a skip passed over, so their screens' recaps don't claim answers that never happened. */
export function markPassedOver(fromSlug: string, toSlug: string) {
  const between = stepsBetween(fromSlug, toSlug)
  if (!between.length) return
  write([
    ...read().filter((t) => !between.includes(t.slug)),
    ...between.map((slug) => ({ slug, role: "seller" as const, text: "", passedOver: true })),
  ])
}

/** Skipping a step with the Skip chip: saved like a decision ("Skip"), plus the steps it passes over. */
export function recordSkip(slug: string, toSlug: string, question?: string) {
  recordDecision(slug, "Skip", question)
  markPassedOver(slug, toSlug)
}

/** A decision tapped on a step (a chip, or a multi-select confirmed with Next), with the question it answered. */
export function recordDecision(slug: string, label: string, question?: string) {
  rewindTo(slug)
  // A new decision on this step replaces an earlier one made before going back.
  const kept = read().filter((t) => !(t.slug === slug && (t.choice || t.question)))
  const added: HistoryTurn[] = []
  if (question) added.push({ slug, role: "assistant", text: question, question: true })
  added.push({ slug, role: "seller", text: label, choice: true })
  write([...kept, ...added])
}

export function useChatHistory() {
  const all = React.useSyncExternalStore(subscribe, read, () => EMPTY)
  return { all, add: addTurn, rewindTo }
}
