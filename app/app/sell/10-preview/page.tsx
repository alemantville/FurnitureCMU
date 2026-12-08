"use client"

import { useRouter } from "next/navigation"

import { ActionTray, ListingPhoto, Stat, Tag } from "@/components/stoop"
import { SellScreen, TrayDock } from "@/components/sell/chat-screen"
import { ITEM, sellHref } from "@/components/sell/flow"

/** 10 Preview + upload (Figma 6:702). How buyers will see it. */
export default function Preview() {
  const router = useRouter()
  return (
    <SellScreen
      title="Preview"
      leadingHref={sellHref(9)}
      className="gap-3 px-page py-4"
      dock={
        <TrayDock>
          <ActionTray
            hint="Nothing is public yet"
            action="Upload item!"
            onAction={() => router.push(sellHref(11))}
          />
        </TrayDock>
      }
    >
      <p className="type-overline text-fg-secondary">How buyers will see it</p>
      <h2 className="type-h2 text-fg-primary">
        Sage sideboard,
        <br />
        <span className="text-fg-tertiary">brass handles.</span>
      </h2>
      <ListingPhoto src={ITEM.photo} alt={ITEM.alt} index="01 / 03" caption="STAGED BY BOXIE" className="shrink-0" />
      <div className="flex gap-4 border-b border-edge pb-3">
        <Stat label="Asking" value={`€${ITEM.price}`} unit="· open to offers" />
        <Stat label="Pickup" value="Sat 12–15" unit="· Sun 12–18" />
      </div>
      <p className="type-body-sm text-fg-secondary">
        Hand-painted, two doors, brass handles. Solid and roomy, with a small chip on the top (photo 3).
      </p>
      <div className="flex flex-wrap gap-1.5">
        <Tag tone="butter">Sideboards</Tag>
        <Tag tone="mint">Estrela, Lisbon</Tag>
        <Tag tone="lavender">Good condition</Tag>
      </div>
    </SellScreen>
  )
}
