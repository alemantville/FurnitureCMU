"use client"

import { useRouter } from "next/navigation"

import { BoxieMessage, Bubble, Composer, PhotoRequest, Tag } from "@/components/stoop"
import { ComposerDock, SellScreen } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"

/** 04 Sell: add photos (Figma 4:1130). */
export default function AddPhotos() {
  const router = useRouter()
  const next = () => router.push(sellHref(5))
  return (
    <SellScreen
      title="Sell an item"
      leadingHref={sellHref(2)}
      className="gap-4 px-page py-4"
      dock={
        <ComposerDock>
          <Composer ready onAttach={next} onSend={next} />
        </ComposerDock>
      }
    >
      <Bubble className="self-end">I want to sell my green sideboard</Bubble>
      <BoxieMessage>
        Great! Upload the pictures. I’ll analyse them, suggest your post, and we’ll review it together.
      </BoxieMessage>
      <PhotoRequest onTakePhotos={next} onGallery={next} />
      <Tag tone="butter" className="self-start">Tip: add one of the back and any scratches</Tag>
    </SellScreen>
  )
}
