"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

import {
  AssistantMessage,
  Background,
  Chip,
  Composer,
  Notice,
  TopBar,
  TypingIndicator,
  YourReply,
} from "@/components/stoop"
import {
  type HistoryTurn,
  markPassedOver,
  recordDecision,
  recordSkip,
  stepIndex,
  useChatHistory,
} from "@/components/sell/chat-history"
import { draftItem } from "@/components/sell/listing-draft"
import { BUY_HREF, BUY_SLUG, skipHref } from "@/lib/assistant/steps"
import type { AssistantResponse } from "@/lib/assistant/types"
import { cn } from "@/lib/utils"

/** The step slug for a route: "/" is 01-start, "/sell/<slug>" is that slug, "/buy" the buy screen. */
function slugFor(pathname: string) {
  if (pathname.startsWith(BUY_HREF)) return BUY_SLUG
  const match = pathname.match(/^\/sell\/([^/]+)/)
  return match ? match[1] : "01-start"
}

/** How long the confirmation stays on screen before moving to the next step. */
const ADVANCE_MS = 1400
/** How many recent turns go to the assistant as context. */
const CONTEXT_TURNS = 10

/**
 * What the seller types in the composer, and the assistant's answers.
 * Answers come from POST /api/assistant: an LLM under `next dev` with a
 * key, canned replies otherwise. The conversation is shared across steps
 * (see chat-history.ts), so earlier messages stay in the chat.
 */
function useTypedChat() {
  const slug = slugFor(usePathname())
  const router = useRouter()
  const history = useChatHistory()
  const [busy, setBusy] = React.useState(false)
  const advanceTimer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearTimeout(advanceTimer.current), [])

  const here = stepIndex(slug)
  // Earlier sell steps only (the buy screen's messages stay on the buy screen).
  const earlier = history.all.filter((t) => stepIndex(t.slug) >= 0 && stepIndex(t.slug) < here)
  // A step's own tapped decision shows on the screens after it; here its chips already show it.
  const turns = history.all.filter((t) => t.slug === slug && !t.choice && !t.question)

  async function send(text: string) {
    history.rewindTo(slug)
    const context = [...earlier, ...turns]
      .slice(-CONTEXT_TURNS)
      .map(({ role, text }) => ({ role, text }))
    history.add({ slug, role: "seller", text })
    setBusy(true)
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, history: context, message: text, item: draftItem() }),
      })
      const data = (await response.json()) as Partial<AssistantResponse> & { error?: string }
      const reply = response.ok && data.reply ? data.reply : (data.error ?? "Something went wrong.")
      history.add({ slug, role: "assistant", text: reply, fallback: data.fallback === true })
      if (response.ok && data.next) {
        // The typed answer counts like tapping the chip: show the confirmation, then move on.
        const next = data.next
        markPassedOver(slug, slugFor(next)) // a typed "skip" may pass over a step that needed this one
        advanceTimer.current = window.setTimeout(() => router.push(next), ADVANCE_MS)
        return // stay busy until the next step opens
      }
    } catch {
      history.add({
        slug,
        role: "assistant",
        text: "I couldn't reach the assistant. Use the answers on screen to carry on.",
        fallback: true,
      })
    }
    setBusy(false)
  }

  return { slug, earlier, turns, busy, send }
}

/** A chip's label, without its hint (e.g. "€45", not "€45 suggested"). */
function chipLabel(chip: Element) {
  return [...chip.childNodes]
    .filter((node) => !(node instanceof HTMLElement && node.classList.contains("type-caption")))
    .map((node) => node.textContent ?? "")
    .join("")
    .trim()
}

/**
 * Notices which decision the seller taps (a chip, or Next after picking
 * several), and saves it to the chat history when the flow moves forward.
 * Taps that only toggle a choice, or a Back, save nothing.
 */
function useDecisionCapture(slug: string, thread: React.RefObject<HTMLDivElement | null>) {
  const pending = React.useRef<{ label: string; question?: string } | null>(null)

  React.useEffect(() => {
    return () => {
      const decision = pending.current
      if (!decision) return
      // Only a step forward counts: the URL already shows the next screen here.
      if (stepIndex(slugFor(window.location.pathname)) > stepIndex(slug)) {
        recordDecision(slug, decision.label, decision.question)
      }
    }
  }, [slug])

  /** The question on screen when the decision was made: the newest assistant message. */
  function currentQuestion() {
    const messages = thread.current?.querySelectorAll('[data-slot="assistant-message"]')
    const last = messages?.[messages.length - 1]
    return last?.querySelector("p")?.textContent?.trim() || undefined
  }

  return {
    capture(event: React.MouseEvent) {
      const button = (event.target as HTMLElement).closest("button")
      // data-decision="ignore" marks controls that aren't answers (e.g. "Add another photo").
      if (!button || button.closest('[data-slot="your-reply"], [data-slot="photo-chip"], [data-decision="ignore"]')) return
      if (button.dataset.slot === "chip") {
        pending.current = { label: chipLabel(button), question: currentQuestion() }
        return
      }
      // A plain button (e.g. Next) confirms the chips picked above it.
      const picked = [...(thread.current?.querySelectorAll('[data-slot="chip"][aria-pressed="true"]') ?? [])]
      pending.current = {
        label: picked.map(chipLabel).join(", ") || button.innerText.trim(),
        question: currentQuestion(),
      }
    },
    clear() {
      pending.current = null
    },
    question: currentQuestion,
  }
}

/** One turn from an earlier step: the seller's reply or decision, or the assistant's (faded). */
function HistoryItem({ turn }: { turn: HistoryTurn }) {
  if (turn.passedOver) return null
  return turn.role === "seller" ? (
    <YourReply>{turn.text}</YourReply>
  ) : (
    <AssistantMessage state="earlier">{turn.text}</AssistantMessage>
  )
}

/**
 * Each screen opens with a recap of the step before it: that step's
 * question (faded) and a scripted reply. Split them off so the seller's
 * real answer can stand in for the scripted one.
 */
function splitRecap(children: React.ReactNode) {
  const items = React.Children.toArray(children)
  let end = 0
  let hasRecapReply = false
  while (end < items.length) {
    const item = items[end]
    if (!React.isValidElement(item)) break
    const isQuestion =
      item.type === AssistantMessage && (item.props as { state?: string }).state === "earlier"
    const isReply = item.type === YourReply
    if (!isQuestion && !isReply) break
    if (isReply) hasRecapReply = true
    end++
  }
  const lead = items.slice(0, end)
  return {
    questions: lead.filter((item) => React.isValidElement(item) && item.type !== YourReply),
    rest: items.slice(end),
    hasRecapReply,
  }
}

/**
 * One screen of the selling flow. On a phone it fills the screen; from the
 * md breakpoint it is a centred column up to 720 wide on the ground. Type
 * and page margins follow the Responsive tokens (Mobile, then Desktop at md).
 */
export function SellFrame({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <Background type="screen" className="flex justify-center">
      <div className={cn("relative flex h-svh w-full max-w-[720px] flex-col", className)}>
        {children}
      </div>
    </Background>
  )
}

export type ChatScreenProps = {
  /** Where the back button goes. Leave out on the home screen: no back button. */
  backHref?: string
  /** The thread: Assistant messages, Your replies, choices. */
  children: React.ReactNode
  /** Suggested answers shown above the composer ("Bottom" in Figma). */
  suggestions?: React.ReactNode
  /** The composer's placeholder for this step. */
  placeholder: string
  /** What the composer's + does (e.g. add photos). */
  onAttach?: () => void
  /** The step's main button (e.g. Next), shown on the right of the bottom row, opposite Skip. */
  action?: React.ReactNode
}

/**
 * The chat layout shared by screens 01–11 (Figma: Top bar → Thread →
 * Bottom). The thread is bottom-aligned and scrolls; it opens scrolled to
 * the newest message.
 */
export function ChatScreen({
  backHref,
  children,
  suggestions,
  placeholder,
  onAttach,
  action,
}: ChatScreenProps) {
  const router = useRouter()
  const thread = React.useRef<HTMLDivElement>(null)
  const chat = useTypedChat()
  const lastAssistant = chat.turns.findLastIndex((t) => t.role === "assistant")
  const decision = useDecisionCapture(chat.slug, thread)

  // History from earlier steps: the step just before this one answers this
  // screen's recap question, so its turns replace the scripted reply there.
  const previousIndex = stepIndex(chat.slug) - 1
  const older = chat.earlier.filter((t) => stepIndex(t.slug) < previousIndex)
  const { questions, rest, hasRecapReply } = splitRecap(children)
  // The recap already shows the previous step's question, so don't repeat a saved one.
  const previous = chat.earlier.filter(
    (t) => stepIndex(t.slug) === previousIndex && !(t.question && questions.length > 0)
  )
  // A skip passed over the previous step: drop its recap, which would claim an answer never given.
  const passedOver = previous.some((t) => t.passedOver)
  const showRealAnswer = previous.length > 0 && hasRecapReply

  // Skip: only on steps nothing later depends on (see skipTo in flow.ts).
  const skipTo = skipHref(chat.slug)
  function skip() {
    if (!skipTo || chat.busy) return
    decision.clear()
    recordSkip(chat.slug, slugFor(skipTo), decision.question())
    router.push(skipTo)
  }

  // Open on the newest message, and follow each new typed turn.
  React.useEffect(() => {
    const el = thread.current
    if (el) el.scrollTop = el.scrollHeight
  }, [chat.earlier.length, chat.turns.length, chat.busy])

  return (
    <SellFrame>
      <TopBar
        showBack={backHref !== undefined}
        onBack={
          backHref !== undefined
            ? () => {
                decision.clear()
                router.push(backHref)
              }
            : undefined
        }
      />
      <div
        ref={thread}
        onClickCapture={decision.capture}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-4 md:px-page"
      >
        <div className="mt-auto flex flex-col gap-4">
          {/* Decisions and messages from earlier steps, faded like older messages. */}
          {older.map((turn, i) => (
            <HistoryItem key={`older-${i}`} turn={turn} />
          ))}
          {passedOver ? (
            rest
          ) : showRealAnswer ? (
            <>
              {questions}
              {previous.map((turn, i) => (
                <HistoryItem key={`previous-${i}`} turn={turn} />
              ))}
              {rest}
            </>
          ) : (
            children
          )}
          {chat.turns.map((turn, i) =>
            turn.role === "seller" ? (
              <YourReply key={i}>{turn.text}</YourReply>
            ) : (
              <div key={i} className="flex flex-col items-start gap-2">
                <AssistantMessage state={i === lastAssistant ? "latest" : "earlier"}>
                  {turn.text}
                </AssistantMessage>
                {turn.fallback ? (
                  <Notice type="warning">
                    The assistant is offline right now, so this is a sample answer.
                  </Notice>
                ) : null}
              </div>
            )
          )}
          {chat.busy ? <TypingIndicator /> : null}
        </div>
      </div>
      <div className="flex flex-col gap-3 px-page pt-2 pb-6">
        {suggestions ? (
          <div onClickCapture={decision.capture} className="flex flex-wrap gap-2">
            {suggestions}
          </div>
        ) : null}
        {/* Skip (ghost) on the left, the step's main button on the right. */}
        {skipTo || action ? (
          <div className="flex items-center justify-between gap-2">
            {skipTo ? (
              <span data-decision="ignore">
                <Chip variant="ghost" onClick={skip} disabled={chat.busy}>
                  Skip
                </Chip>
              </span>
            ) : (
              <span />
            )}
            {action ? <div onClickCapture={decision.capture}>{action}</div> : null}
          </div>
        ) : null}
        <Composer
          placeholder={placeholder}
          onAttach={onAttach}
          onSend={(text) => {
            decision.clear() // a typed answer is saved as typed turns instead
            chat.send(text)
          }}
          disabled={chat.busy}
        />
      </div>
    </SellFrame>
  )
}

/** Answer chips inside the thread ("Choices" in Figma), wrapped with spacing/sm. */
export function Choices({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap gap-2">{children}</div>
}
