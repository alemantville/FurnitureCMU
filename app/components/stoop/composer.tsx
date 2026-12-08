"use client"

import * as React from "react"
import { ArrowUpIcon, CheckIcon, MicrophoneIcon, PlusIcon } from "@heroicons/react/24/outline"
import { animate, press } from "motion"

import { cn } from "@/lib/utils"

import { Button } from "./button"
import { IconButton } from "./icon-button"
import type { IconComponent } from "./types"

export type ComposerProps = Omit<React.ComponentProps<"form">, "onSubmit" | "onChange"> & {
  /** Floating sits on the page with an edge and shadow; Inset sits inside the Action tray. */
  variant?: "floating" | "inset"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called with the trimmed text; the field clears when uncontrolled. */
  onSend?: (text: string) => void
  onAttach?: () => void
  /** Called by Dictate (shown while the field is empty). */
  onDictate?: () => void
  /**
   * Ready: Send shows even when the field is empty (Figma State=Ready), e.g.
   * when photos are attached. Otherwise an empty field shows Dictate.
   */
  ready?: boolean
  /** While Boxie is busy. */
  disabled?: boolean
  placeholder?: string
}

/** Settles without bounce: press-down. */
const ui = { type: "spring", stiffness: 305, damping: 33 } as const
/** A little overshoot: release and the sent ring. */
const lively = { type: "spring", stiffness: 622, damping: 17 } as const
const outEase = [0.2, 0, 0, 1] as const
/** How long Send shows the tick before going back. */
const SENT_MS = 1200

/**
 * Stoop Composer (Figma "Composer", 30:140). The chat input: Attach + field +
 * Dictate or Send. Empty, Typing, Ready and Disabled follow from the value,
 * `ready` and `disabled`.
 *
 * Send motion: springs down on press, and on send a ring sweeps round the
 * button and fades out while the arrow swaps to a tick in the success colour.
 * Sending still happens on a tap or Enter. The motion plays even when the
 * device asks for reduced motion: a team decision, so the send confirmation
 * looks the same for everyone.
 */
export function Composer({
  variant = "floating",
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  onAttach,
  onDictate,
  ready = false,
  disabled = false,
  placeholder = "Ask Boxie anything",
  className,
  ...props
}: ComposerProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const text = value ?? inner
  const empty = text.trim() === ""

  const [sent, setSent] = React.useState(false)
  const showSend = !empty || ready || sent || disabled

  const sendRef = React.useRef<HTMLSpanElement>(null)
  const ringRef = React.useRef<SVGSVGElement>(null)
  const sweepRef = React.useRef<SVGCircleElement>(null)
  const resetTimer = React.useRef<number | undefined>(undefined)

  function update(next: string) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  // Press-down spring on the Send button.
  React.useEffect(() => {
    const button = sendRef.current?.querySelector("button")
    if (!button) return
    return press(button, (element) => {
      animate(element, { scale: 0.9 }, ui)
      return () => {
        animate(element, { scale: 1 }, lively)
      }
    })
  }, [showSend])

  React.useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  function celebrate() {
    window.clearTimeout(resetTimer.current)
    setSent(true)
    navigator.vibrate?.(12)

    const ring = ringRef.current
    const sweep = sweepRef.current
    if (ring && sweep) {
      animate(ring, { opacity: 1, scale: 1 }, { duration: 0 })
      animate(sweep, { strokeDashoffset: [1, 0] }, { duration: 0.35, ease: outEase }).then(() =>
        animate(ring, { scale: [1, 1.12], opacity: [1, 0] }, { duration: 0.5, ease: outEase })
      )
    }

    resetTimer.current = window.setTimeout(() => setSent(false), SENT_MS)
  }

  const attachStyle = ready || disabled || variant === "inset" ? "soft" : "outline"
  const SendIcon: IconComponent = sent ? CheckIcon : ArrowUpIcon

  return (
    <form
      data-slot="composer"
      className={cn(
        "flex h-[52px] w-full items-center gap-1 rounded-full bg-page p-1",
        variant === "floating" && "border border-edge shadow-composer",
        className
      )}
      onSubmit={(event) => {
        event.preventDefault()
        if ((empty && !ready) || disabled) return
        onSend?.(text.trim())
        update("")
        celebrate()
      }}
      {...props}
    >
      <IconButton
        variant={attachStyle}
        icon={PlusIcon}
        label="Add a photo"
        disabled={disabled}
        onClick={onAttach}
      />
      <input
        aria-label="Message"
        className="type-body-lg min-w-0 flex-1 truncate bg-transparent px-1.5 text-fg-primary outline-none placeholder:text-fg-tertiary disabled:text-fg-disabled disabled:placeholder:text-fg-disabled"
        placeholder={placeholder}
        value={text}
        disabled={disabled}
        onChange={(event) => update(event.target.value)}
      />
      {showSend ? (
        <span ref={sendRef} className="relative inline-flex shrink-0">
          <svg
            ref={ringRef}
            aria-hidden
            viewBox="0 0 50 50"
            className="pointer-events-none absolute -inset-[3px] size-[50px] overflow-visible opacity-0"
          >
            <circle
              ref={sweepRef}
              cx="25"
              cy="25"
              r="24"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1}
              className="fill-none stroke-success-icon"
              strokeWidth={2}
              strokeLinecap="round"
              transform="rotate(-90 25 25)"
            />
          </svg>
          <IconButton
            type="submit"
            variant="primary"
            icon={SendIcon}
            label={sent ? "Sent" : "Send"}
            disabled={disabled || (empty && !ready && !sent)}
            data-sent={sent ? "" : undefined}
            className="data-sent:bg-success! data-sent:text-success-icon!"
          />
        </span>
      ) : (
        <IconButton variant="plain" icon={MicrophoneIcon} label="Dictate" onClick={onDictate} />
      )}
      <span className="sr-only" aria-live="polite">
        {sent ? "Message sent" : ""}
      </span>
    </form>
  )
}

export type ActionTrayProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** The hint before the action (“7 details ready to go”). */
  hint: React.ReactNode
  /** The one Primary action’s label (“Confirm”, “Pick times”). */
  action: React.ReactNode
  onAction?: () => void
  actionDisabled?: boolean
  /** Leading icon on the action (e.g. CheckIcon from 20/solid). */
  actionIcon?: IconComponent
  /** Trailing icon on the action (e.g. ArrowRightIcon). */
  actionTrailingIcon?: IconComponent
  /** Props for the Inset Composer under the action. */
  composer?: Omit<ComposerProps, "variant">
}

/**
 * Stoop Action tray (Figma "Action tray", 30:169). The bottom of a step in the
 * sell flow: a hint and the one Primary action above an Inset Composer, so
 * people can confirm or tell Boxie what to change. Sits 12px from the edges.
 */
export function ActionTray({
  hint,
  action,
  onAction,
  actionDisabled,
  actionIcon,
  actionTrailingIcon,
  composer,
  className,
  ...props
}: ActionTrayProps) {
  return (
    <div
      data-slot="action-tray"
      className={cn("flex w-full flex-col gap-1.5 rounded-3xl bg-surface p-2 shadow-dock", className)}
      {...props}
    >
      <div className="flex items-center gap-2 pt-1 pr-1.5 pb-0.5 pl-3">
        <p className="type-caption min-w-0 flex-1 text-fg-secondary">{hint}</p>
        <Button
          size="medium"
          icon={actionIcon}
          trailingIcon={actionTrailingIcon}
          disabled={actionDisabled}
          onClick={onAction}
        >
          {action}
        </Button>
      </div>
      <Composer variant="inset" ready {...composer} />
    </div>
  )
}
