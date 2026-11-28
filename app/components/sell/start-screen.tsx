"use client"

import Link from "next/link"

import { AssistantMessage, Chip } from "@/components/stoop"
import { ChatScreen } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"
import { BUY_HREF } from "@/lib/assistant/steps"

/**
 * 01 Start (Figma 21:957). The app's home: the chat opens here, with no back button.
 * Sell and Buy are real links (not script-only buttons), so search engines and AI
 * assistants reading the page can follow them to the items for sale.
 */
export function StartScreen() {
  return (
    <ChatScreen
      placeholder="Or tell me what you need"
      suggestions={
        <>
          <Chip render={<Link href={sellHref(2)} />} nativeButton={false}>
            Sell an item
          </Chip>
          <Chip render={<Link href={BUY_HREF} />} nativeButton={false}>
            Buy an item
          </Chip>
          <Chip>Donate an item</Chip>
        </>
      }
    >
      <AssistantMessage>Hey Marta! What do you want to do today?</AssistantMessage>
    </ChatScreen>
  )
}
