"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { Screen, TopBar } from "@/components/stoop"
import { cn } from "@/lib/utils"

export type SellScreenProps = {
  /** The Top bar title. Leave out for no Top bar. */
  title?: React.ReactNode
  /** Back (arrow) inside the flow, or Close (x) to leave it. */
  leading?: "back" | "close"
  /** Where the leading button goes. */
  leadingHref?: string
  /** The scrolling body. */
  children: React.ReactNode
  /** The bottom of the screen: a Composer or an Action tray. */
  dock?: React.ReactNode
  /** Body classes (padding and gap differ per screen in Figma). */
  className?: string
}

/**
 * One screen of the sell flow (Figma: Screen → Top bar → Body → Composer or
 * Action tray). The body scrolls; the dock stays at the bottom.
 */
export function SellScreen({
  title,
  leading = "back",
  leadingHref = "/",
  children,
  dock,
  className,
}: SellScreenProps) {
  const router = useRouter()
  return (
    <Screen>
      {title !== undefined ? (
        <TopBar title={title} leading={leading} onLeading={() => router.push(leadingHref)} />
      ) : null}
      <main className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto", className)}>{children}</main>
      {dock}
    </Screen>
  )
}

/** The Composer’s place at the bottom: 16px from the edges, 26px from the bottom. */
export function ComposerDock({ children }: { children: React.ReactNode }) {
  return <div className="shrink-0 px-4 pt-2 pb-[max(26px,env(safe-area-inset-bottom))]">{children}</div>
}

/** The Action tray’s place at the bottom: 12px from the edges, 18px from the bottom. */
export function TrayDock({ children }: { children: React.ReactNode }) {
  return <div className="shrink-0 px-3 pt-2 pb-[max(18px,env(safe-area-inset-bottom))]">{children}</div>
}
