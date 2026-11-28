"use client"

import { AssistantMessage, YourReply } from "@/components/stoop"
import { ChatScreen } from "@/components/sell/chat-screen"
import { FurnitureCard } from "@/components/sell/furniture-card"
import { CATALOG } from "@/lib/catalog"

/**
 * Buy: the furniture for sale, in the chat. Reached from the start screen
 * by tapping "Buy an item" or typing that you want to buy. Questions typed
 * here go to the assistant, which knows the list and its prices.
 */
export default function BuyScreen() {
  return (
    <ChatScreen backHref="/" placeholder="Ask about anything you see">
      <AssistantMessage state="earlier">Hey Marta! What do you want to do today?</AssistantMessage>
      <YourReply>Buy an item</YourReply>
      <AssistantMessage sub={`${CATALOG.length} pieces near you. Ask me if you're looking for something.`}>
        Here&apos;s what&apos;s for sale.
      </AssistantMessage>
      <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Furniture for sale">
        {CATALOG.map((item) => (
          <li key={item.id}>
            <FurnitureCard item={item} compact className="h-full" />
          </li>
        ))}
      </ul>
    </ChatScreen>
  )
}
