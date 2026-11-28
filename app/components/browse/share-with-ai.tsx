"use client"

import * as React from "react"
import { CheckIcon, LinkIcon } from "@heroicons/react/20/solid"

import { Button } from "@/components/stoop"

/**
 * Creates the public, read-only link for AI assistants (/llms.txt on this
 * site) and copies it, so the person can paste it into ChatGPT, Claude or any
 * other AI. The link is shown too, for when copying isn't allowed.
 */
export function ShareWithAI() {
  const [link, setLink] = React.useState<string | null>(null)
  const [copied, setCopied] = React.useState(false)

  async function share() {
    const url = `${window.location.origin}/llms.txt`
    setLink(url)
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false) // Clipboard blocked: the link stays visible to copy by hand.
    }
  }

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-surface p-4 shadow-card">
      <p className="type-body-sm text-fg-secondary">
        Give an AI assistant a read-only link to these items, so it can help you choose.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          variant="secondary"
          size="medium"
          icon={copied ? CheckIcon : LinkIcon}
          onClick={share}
        >
          {copied ? "Link copied" : "Share with an AI"}
        </Button>
        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="type-body-sm min-w-0 truncate text-fg-link underline underline-offset-2"
          >
            {link}
          </a>
        ) : null}
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  )
}
