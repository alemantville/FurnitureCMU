"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"

import { Button, PhotoCaption, PhotoPill, Shutter, Thumbnail } from "@/components/stoop"
import { SellScreen } from "@/components/sell/chat-screen"
import { ITEM, sellHref } from "@/components/sell/flow"

/** 05 Camera (Figma 5:320). Boxie spots the item in the viewfinder. */
export default function Camera() {
  const router = useRouter()
  return (
    <SellScreen title="Sell an item" leading="close" leadingHref={sellHref(4)} className="gap-4 pb-6">
      <div className="relative mx-4 h-[502px] shrink-0 overflow-hidden rounded-3xl bg-inverse">
        <Image src={ITEM.photo} alt={ITEM.alt} fill sizes="358px" className="object-cover" priority />
        <div className="absolute top-[300px] left-[102px] h-[150px] w-[196px] rounded-lg border-2 border-dashed border-on-photo" />
        <PhotoPill dot="success" className="absolute top-[262px] left-[82px]">
          Sideboard · found it
        </PhotoPill>
        <PhotoCaption className="absolute top-[450px] left-3 w-[334px]">
          I’ll hide the basket and umbrellas
        </PhotoCaption>
      </div>
      <p className="type-body-md text-center text-fg-secondary">Take 2–3 angles. Boxie does the rest.</p>
      <div className="flex items-center justify-between px-6">
        <Thumbnail size="small" src={ITEM.photo} alt="" />
        <Shutter aria-label="Take photo" />
        <Button variant="soft" size="medium" onClick={() => router.push(sellHref(6))}>
          Next
        </Button>
      </div>
    </SellScreen>
  )
}
