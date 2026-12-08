"use client"

import { useRouter } from "next/navigation"

import { BoxieMessage, Button, Celebration, Screen, Tag } from "@/components/stoop"
import { ITEM, sellHref } from "@/components/sell/flow"

/** 11 Item uploaded! (Figma 6:779). */
export default function ItemUploaded() {
  const router = useRouter()
  return (
    <Screen>
      <main className="flex min-h-0 flex-1 flex-col items-center gap-4 overflow-y-auto pt-4 pb-4">
        <Celebration src={ITEM.photo} alt={ITEM.alt} name={ITEM.name} price={`€${ITEM.price}`} className="shrink-0" />
        <div className="flex flex-col items-center gap-2.5 px-page text-center">
          <Tag tone="boxie">LIVE ON STOOP</Tag>
          <div>
            <h2 className="type-h2 text-fg-primary">Your sideboard is live!</h2>
            <h2 className="type-h2 text-fg-tertiary">Buyers nearby can see it.</h2>
          </div>
        </div>
        <div className="mx-4 mt-auto flex flex-col gap-3 self-stretch rounded-xl bg-surface p-4">
          <BoxieMessage>
            I’ve told 14 neighbours looking for storage. I’ll ping you when offers arrive and keep your pickup slots
            tidy.
          </BoxieMessage>
          <div className="flex flex-wrap gap-1.5">
            <Tag tone="mint">Pickup Sat &amp; Sun</Tag>
            <Tag tone="butter">Gone by Sun 22</Tag>
          </div>
        </div>
      </main>
      <div className="flex shrink-0 gap-2 px-5 pb-[max(26px,env(safe-area-inset-bottom))]">
        <Button variant="secondary" onClick={() => router.push(sellHref(10))}>
          View post
        </Button>
        <Button className="flex-1" onClick={() => router.push(sellHref(1))}>
          Back to home
        </Button>
      </div>
    </Screen>
  )
}
