"use client"

import { useRouter } from "next/navigation"

import { AssistantMessage, Chip, YourReply } from "@/components/stoop"
import { ChatScreen } from "@/components/sell/chat-screen"
import { ITEM_PHOTO, sellHref } from "@/components/sell/flow"
import { confidentTitle, useListingDraft } from "@/components/sell/listing-draft"

/** 03 Is this it? (Figma 22:941). Asks about what the assistant saw in the seller's photos. */
export default function IsThisItScreen() {
  const router = useRouter()
  const draft = useListingDraft()
  const photos = draft.photos.length ? draft.photos : [ITEM_PHOTO, undefined]
  // No analysis yet: the scripted example. Unsure analysis: ask what it is.
  const title = draft.analysis ? confidentTitle(draft) : "Wooden armchair with beige cushions"
  const question = title ? `Is this a ${title.toLowerCase()}?` : "I couldn't tell from the photos. What is it?"
  return (
    <ChatScreen
      backHref={sellHref(2)}
      placeholder="Or tell me what it is"
      suggestions={
        <>
          <Chip onClick={() => router.push(sellHref(4))}>Yes, that&apos;s it</Chip>
          <Chip>Not quite</Chip>
        </>
      }
    >
      <AssistantMessage state="earlier">Upload the item pictures</AssistantMessage>
      <YourReply type="photos" photos={photos} />
      <AssistantMessage sub="First, a few quick questions so I get the important things right.">
        I&apos;ve started your listing.
      </AssistantMessage>
      <AssistantMessage>{question}</AssistantMessage>
    </ChatScreen>
  )
}
