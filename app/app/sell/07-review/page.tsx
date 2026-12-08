"use client"

import { useRouter } from "next/navigation"
import { CheckIcon } from "@heroicons/react/20/solid"
import { MapPinIcon } from "@heroicons/react/16/solid"

import { ActionTray, BoxieMessage, DetailTile, PhotoStage, PriceRange, Tag } from "@/components/stoop"
import { SellScreen, TrayDock } from "@/components/sell/chat-screen"
import { ITEM, sellHref } from "@/components/sell/flow"

/** 07 Review Boxie’s suggestions (Figma 5:435). */
export default function Review() {
  const router = useRouter()
  return (
    <SellScreen
      title="Sell an item"
      leadingHref={sellHref(6)}
      className="gap-4 px-4 py-4"
      dock={
        <TrayDock>
          <ActionTray
            hint="7 details ready to go"
            action="Confirm"
            actionIcon={CheckIcon}
            onAction={() => router.push(sellHref(8))}
          />
        </TrayDock>
      }
    >
      <BoxieMessage>Here’s my read. Tap anything to change it.</BoxieMessage>
      <PhotoStage
        src={ITEM.photo}
        alt={ITEM.alt}
        className="shrink-0"
        pills={[
          { label: "2 doors · 2 drawers", x: 12, y: 34 },
          { label: "Sage green", swatch: "#c8ccb2", x: 231, y: 26 },
          { label: "Brass", swatch: "#b8913a", x: 267, y: 132 },
          { label: "Small chip on top", dot: "warning", x: 12, y: 186 },
        ]}
      />
      <div className="flex flex-col gap-2">
        <h4 className="type-h4 text-fg-primary">{ITEM.title}</h4>
        <p className="type-body-sm text-fg-secondary">
          Hand-painted, solid and roomy. Small chip on the top, shown in photo 3.
        </p>
      </div>
      <div className="flex gap-2">
        <DetailTile label="Category" value="Storage › Sideboards" className="flex-1" />
        <DetailTile type="meter" label="Condition · Good" level={3} className="flex-1" />
      </div>
      <PriceRange price={ITEM.price} low={120} high={160} sales={[125, 132, 137, 146, 155]} />
      <Tag tone="mint" icon={MapPinIcon} className="self-start">Estrela, Lisbon · area only</Tag>
    </SellScreen>
  )
}
