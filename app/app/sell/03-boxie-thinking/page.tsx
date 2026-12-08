"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { Bubble, Composer, ThinkingIndicator } from "@/components/stoop"
import { ComposerDock, SellScreen } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"

/** 03 Boxie thinking (Figma 4:1083). Moves on by itself once Boxie has an answer. */
export default function BoxieThinking() {
  const router = useRouter()
  React.useEffect(() => {
    const t = setTimeout(() => router.push(sellHref(4)), 1500)
    return () => clearTimeout(t)
  }, [router])
  return (
    <SellScreen
      title="Boxie"
      leading="close"
      leadingHref={sellHref(1)}
      className="gap-4 px-4 py-4"
      dock={
        <ComposerDock>
          <Composer disabled />
        </ComposerDock>
      }
    >
      <Bubble className="self-end">I want to sell my green sideboard</Bubble>
      <ThinkingIndicator />
    </SellScreen>
  )
}
