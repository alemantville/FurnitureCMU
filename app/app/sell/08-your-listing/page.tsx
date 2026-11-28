"use client"

import { useRouter } from "next/navigation"

import { AssistantMessage, Chip, ListingCard, YourReply } from "@/components/stoop"
import { ChatScreen } from "@/components/sell/chat-screen"
import { sellHref } from "@/components/sell/flow"
import { useListing } from "@/components/sell/listing"

/** 08 Your listing (Figma 22:1279). The draft listing; every field shows its source. */
export default function YourListingScreen() {
  const router = useRouter()
  const listing = useListing()
  return (
    <ChatScreen
      backHref={sellHref(8)}
      placeholder="Or tell me what to change"
      suggestions={
        <>
          <Chip onClick={() => router.push(sellHref(10))}>All good</Chip>
          <Chip>Change something</Chip>
        </>
      }
    >
      <AssistantMessage state="earlier">Where can buyers collect it?</AssistantMessage>
      <YourReply>{listing.location}</YourReply>
      <AssistantMessage sub="Check the rest of the details. Everything marked AI came from your photos.">
        Thanks! Here&apos;s your listing.
      </AssistantMessage>
      <ListingCard
        className="max-w-[480px]"
        photo={listing.photo}
        photos={listing.photos.length ? listing.photos : undefined}
        photoCount={listing.photoCount}
        title={listing.title}
        titleTag={listing.tag("checked")}
        price={listing.price}
        priceTag="checked"
        description={listing.description}
        descriptionTag={listing.fromPhotos ? "ai" : null}
        details={[
          { label: "Category", value: listing.category, tag: listing.tag("checked") },
          { label: "Colour", value: listing.colour, tag: "ai" },
          { label: "Condition", value: listing.condition, tag: listing.tag("checked") },
          { label: "Location", value: listing.location },
        ]}
      />
    </ChatScreen>
  )
}
