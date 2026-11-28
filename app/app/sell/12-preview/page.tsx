"use client"

import { useRouter } from "next/navigation"

import {
  BottomSheet,
  Button,
  FieldRow,
  Notice,
  PhotoCarousel,
  SheetSection,
  TopBar,
} from "@/components/stoop"
import { SellFrame } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"
import { useListing } from "@/components/sell/listing"

/** 12 Preview (Figma 23:1069). The listing as buyers will see it. From md the hero is a rounded 480-tall card. */
export default function PreviewScreen() {
  const router = useRouter()
  const listing = useListing()
  return (
    <SellFrame className="overflow-y-auto">
      <div className="relative h-[380px] w-full shrink-0 overflow-clip md:mt-6 md:h-[480px] md:rounded-2xl">
        <PhotoCarousel photos={listing.photoList} alt={listing.title} counterPosition="top" />
        <TopBar
          type="over-photo"
          title="Preview"
          onBack={() => router.push(sellHref(12))}
          className="absolute inset-x-0 top-0"
        />
      </div>

      <div className="relative flex flex-col gap-3 px-page pb-6">
        <BottomSheet overlapHero>
          <SheetSection
            type="title"
            showDivider={false}
            title={listing.title}
            price={listing.price}
            priceNote={listing.lowestOffer ? "Open to offers" : "Fixed price"}
          />
          <SheetSection type="text" heading="Description">
            {listing.description}
          </SheetSection>
          <SheetSection type="details" heading="Details">
            <FieldRow label="Category" value={listing.category} />
            <FieldRow label="Colour" value={listing.colour} />
            <FieldRow label="Condition" value={listing.condition} />
            <FieldRow label="Location" value={listing.location} />
            {listing.sellBy ? <FieldRow label="Available" value={listing.sellBy} /> : null}
          </SheetSection>
        </BottomSheet>
        <Notice className="w-full">This is what buyers will see. Nothing is public yet.</Notice>
        <div className="flex w-full gap-2">
          <Button variant="secondary" className="flex-1" onClick={() => router.push(sellHref(9))}>
            Edit
          </Button>
          <Button className="flex-1" onClick={() => router.push(sellHref(14))}>
            Upload item
          </Button>
        </div>
      </div>
    </SellFrame>
  )
}
