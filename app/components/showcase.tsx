"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { ArrowRightIcon, CheckIcon } from "@heroicons/react/20/solid"
import { MapPinIcon } from "@heroicons/react/16/solid"
import { ArrowLeftIcon, CameraIcon, HeartIcon, PlusIcon } from "@heroicons/react/24/outline"

import { Button as UIButton } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  ActionTray,
  Avatar,
  Badge,
  BottomNav,
  BoxieMark,
  BoxieMessage,
  Bubble,
  Button,
  Chip,
  Composer,
  DayPill,
  DetailTile,
  IconButton,
  ItemCard,
  ListingPhoto,
  LiveCard,
  Notice,
  PhotoCaption,
  PhotoPill,
  PhotoRequest,
  PickerOption,
  PriceRange,
  PriceTag,
  Shutter,
  SmallButton,
  Stat,
  StatusLabel,
  Tag,
  ThinkingIndicator,
  Thumbnail,
  TopBar,
} from "@/components/stoop"

const PHOTO = "/sell/sideboard.jpg"

/* ---------------------------------------------------------------- layout */

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="flex scroll-mt-6 flex-col gap-6">
      <div className="flex flex-col gap-1">
        <p className="type-overline text-fg-secondary">{eyebrow}</p>
        <h2 className="type-h2 text-fg-primary">{title}</h2>
      </div>
      {children}
    </section>
  )
}

function Panel({
  title,
  note,
  className,
  children,
}: {
  title: string
  note?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-edge-subtle bg-raised p-card">
      <div className="flex flex-col gap-0.5">
        <h3 className="type-h6 text-fg-primary">{title}</h3>
        {note ? <p className="type-body-sm text-fg-secondary">{note}</p> : null}
      </div>
      <div className={className}>{children}</div>
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-t border-edge-subtle py-3 first:border-t-0 first:pt-0 md:flex-row md:items-center md:gap-6">
      <p className="type-caption w-40 shrink-0 text-fg-secondary">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

/* ----------------------------------------------------------- foundations */

const colorGroups: { name: string; tokens: string[] }[] = [
  {
    name: "Text",
    tokens: ["fg-primary", "fg-secondary", "fg-tertiary", "fg-accent", "fg-on-ink", "fg-on-tile", "fg-on-photo", "fg-disabled"],
  },
  {
    name: "Backgrounds",
    tokens: ["page", "surface", "surface-hover", "raised", "bubble", "chip-soft", "chip-hover", "chip-selected", "inverse", "disabled", "accent-soft"],
  },
  {
    name: "Tiles",
    tokens: ["tile-sky", "tile-blush", "tile-peach", "tile-apricot", "tile-butter", "tile-lime", "tile-sage", "tile-mint", "tile-lavender", "tile-sand", "tile-olive"],
  },
  {
    name: "Actions and borders",
    tokens: ["action", "action-hover", "action-disabled", "edge", "edge-subtle", "edge-outline", "edge-selected", "edge-focus", "glass", "glass-dark"],
  },
  {
    name: "Tags and feedback",
    tokens: ["tag-ai", "tag-ai-fg", "info", "info-icon", "success", "success-icon", "warning", "warning-icon", "error", "error-icon"],
  },
]

const typeStyles = [
  ["type-h1", "Heading/H1", "Good finds"],
  ["type-h2", "Heading/H2", "Your sideboard is live!"],
  ["type-h3", "Heading/H3", "What do you want to do?"],
  ["type-h4", "Heading/H4", "Sage sideboard, brass handles"],
  ["type-h5", "Heading/H5", "Boxie"],
  ["type-h6", "Heading/H6", "Sell an item"],
  ["type-body-xl", "Body/XLarge", "Here’s my read. Tap anything to change it."],
  ["type-body-lg", "Body/Large", "Sell something"],
  ["type-body-md", "Body/Medium", "Take 2–3 angles. Boxie does the rest."],
  ["type-body-sm", "Body/Small", "Hand-painted, solid and roomy."],
  ["type-label-lg", "Label/Large", "Storage › Sideboards"],
  ["type-label-sm", "Label/Small", "7 details ready to go"],
  ["type-caption", "Caption", "Category"],
  ["type-overline", "Overline", "I’m around on"],
  ["type-tag", "Tag", "Live on Stoop"],
  ["type-button-lg", "Button/Large", "Back to home"],
  ["type-button-sm", "Button/Small", "Confirm"],
  ["type-wordmark", "Wordmark", "Stoop."],
] as const

const radii = [
  ["rounded-xs", "xs · 4"],
  ["rounded-sm", "sm · 8"],
  ["rounded-md", "md · 12"],
  ["rounded-lg", "lg · 16"],
  ["rounded-xl", "xl · 20"],
  ["rounded-2xl", "2xl · 24"],
  ["rounded-3xl", "3xl · 28"],
  ["rounded-4xl", "4xl · 44"],
  ["rounded-full", "full"],
] as const

const shadows = ["shadow-composer", "shadow-dock", "shadow-card", "shadow-photo", "shadow-toast", "shadow-knob"] as const

function Foundations() {
  return (
    <Section id="foundations" eyebrow="Foundations" title="Tokens">
      <div className="grid gap-gutter lg:grid-cols-2">
        {colorGroups.map((group) => (
          <Panel key={group.name} title={group.name} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {group.tokens.map((token) => (
              <div key={token} className="flex items-center gap-2">
                <span
                  className="size-8 shrink-0 rounded-sm border border-edge-subtle"
                  style={{ background: `var(--color-${token})` }}
                />
                <span className="type-caption truncate text-fg-secondary">{token}</span>
              </div>
            ))}
          </Panel>
        ))}
      </div>
      <Panel title="Text styles" note="Inter. Sizes switch from Mobile to Desktop at the md breakpoint.">
        {typeStyles.map(([cls, name, sample]) => (
          <Row key={cls} label={name}>
            <span className={`${cls} text-fg-primary`}>{sample}</span>
          </Row>
        ))}
      </Panel>
      <div className="grid gap-gutter lg:grid-cols-2">
        <Panel title="Radius" className="flex flex-wrap gap-4">
          {radii.map(([cls, name]) => (
            <div key={cls} className="flex flex-col items-center gap-1">
              <span className={`size-14 border border-edge bg-surface ${cls}`} />
              <span className="type-caption text-fg-secondary">{name}</span>
            </div>
          ))}
        </Panel>
        <Panel title="Effects" className="flex flex-wrap gap-6 rounded-lg bg-page p-4">
          {shadows.map((cls) => (
            <div key={cls} className="flex flex-col items-center gap-2">
              <span className={`size-14 rounded-lg bg-raised ${cls}`} />
              <span className="type-caption text-fg-secondary">{cls.replace("shadow-", "")}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2">
            <span className="size-14 rounded-lg bg-raised focus-ring" />
            <span className="type-caption text-fg-secondary">focus</span>
          </div>
        </Panel>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------- base components */

function BaseComponents() {
  const [chip, setChip] = React.useState("This weekend")
  const [day, setDay] = React.useState("21")
  return (
    <Section id="base" eyebrow="Base components" title="Buttons, chips, tags and feedback">
      <Panel title="Button" note="One Primary per screen. Hover and focus (Tab to it) are live states.">
        <Row label="Large">
          <Button>Back to home</Button>
          <Button variant="secondary">View post</Button>
          <Button variant="soft">Next</Button>
          <Button disabled>Disabled</Button>
        </Row>
        <Row label="Medium, with icons">
          <Button size="medium" icon={CheckIcon}>Confirm</Button>
          <Button size="medium" trailingIcon={ArrowRightIcon}>Pick times</Button>
          <Button size="medium" variant="secondary">Gallery</Button>
        </Row>
        <Row label="Small">
          <SmallButton>Edit</SmallButton>
          <SmallButton variant="raised">Edit</SmallButton>
        </Row>
        <Row label="Icon button">
          <IconButton icon={PlusIcon} label="Add" />
          <IconButton variant="soft" icon={ArrowLeftIcon} label="Back" />
          <IconButton variant="outline" icon={PlusIcon} label="Attach" />
          <IconButton variant="raised" icon={HeartIcon} label="Save" />
          <IconButton variant="plain" icon={CameraIcon} label="Camera" />
          <IconButton size="small" variant="soft" icon={PlusIcon} label="Add" />
          <IconButton size="large" icon={ArrowRightIcon} label="Next" />
          <Shutter aria-label="Take photo" />
        </Row>
      </Panel>
      <div className="grid gap-gutter lg:grid-cols-2">
        <Panel title="Chip and Day pill" note="Click to select." className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-1.5">
            {["ASAP", "This weekend", "Before I move", "No rush"].map((c) => (
              <Chip key={c} size="medium" selected={chip === c} onClick={() => setChip(c)}>
                {c}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip size="large">Morning · 9–12</Chip>
            <Chip size="large" selected>Lunch · 12–15</Chip>
            <Chip variant="soft" size="medium">Any time</Chip>
            <Chip variant="soft" size="medium" active>Active</Chip>
          </div>
          <div className="flex gap-2">
            {["19", "20", "21", "22"].map((d, i) => (
              <DayPill key={d} day={["T", "F", "S", "S"][i]} date={d} selected={day === d} dot={d === "20"} onClick={() => setDay(d)} />
            ))}
          </div>
        </Panel>
        <Panel title="Tag, Badge and labels" className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <Tag tone="boxie">Boxie</Tag>
            <Tag tone="mint" icon={MapPinIcon}>Estrela, Lisbon</Tag>
            <Tag tone="butter">Sideboards</Tag>
            <Tag tone="lavender">Good condition</Tag>
            <Tag tone="sky">Sky</Tag>
            <Tag tone="blush">Blush</Tag>
            <Tag tone="peach">Peach</Tag>
            <Tag tone="sage">Sage</Tag>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge>Badge</Badge>
            <PriceTag>€140</PriceTag>
            <StatusLabel>Live</StatusLabel>
            <Avatar initial="M" />
            <Avatar initial="J" tone="sky" />
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-lg bg-inverse p-3">
            <PhotoPill dot="success">Sideboard · found it</PhotoPill>
            <PhotoPill swatch="#c8ccb2">Sage green</PhotoPill>
            <PhotoCaption>I’ll hide the basket and umbrellas</PhotoCaption>
          </div>
        </Panel>
      </div>
      <div className="grid gap-gutter lg:grid-cols-2">
        <Panel title="Notice" className="flex flex-col gap-3">
          <Notice type="info" title="Nothing is public yet">You can still change anything.</Notice>
          <Notice type="success" title="Your sideboard is live">Buyers nearby can see it.</Notice>
          <Notice type="warning" title="Small chip on top">Shown in photo 3.</Notice>
          <Notice type="error" title="Upload failed">Check your connection and try again.</Notice>
        </Panel>
        <Panel title="Boxie, Composer and Action tray" className="flex flex-col gap-4 rounded-lg bg-page p-4">
          <div className="flex items-center gap-6">
            <BoxieMark size="large" />
            <BoxieMark size="large" thinking />
            <ThinkingIndicator />
          </div>
          <Composer />
          <Composer ready />
          <Composer disabled />
          <ActionTray hint="7 details ready to go" action="Confirm" actionIcon={CheckIcon} />
        </Panel>
      </div>
    </Section>
  )
}

/* ---------------------------------------------------- element components */

function ElementComponents() {
  return (
    <Section id="elements" eyebrow="Element components" title="Messages and listing">
      <div className="grid gap-gutter lg:grid-cols-2">
        <Panel title="Messages" className="flex flex-col gap-4 rounded-lg bg-page p-4">
          <Bubble className="self-end">I want to sell my green sideboard</Bubble>
          <BoxieMessage sub="I’ll make sure two buyers never book the same slot.">
            Which times suit you on those days?
          </BoxieMessage>
          <BoxieMessage state="earlier">An earlier message keeps its place without the avatar.</BoxieMessage>
          <Bubble sender="them" className="self-start">Is it still available?</Bubble>
        </Panel>
        <Panel title="Picker option" className="flex flex-col gap-2 rounded-lg bg-page p-4">
          <PickerOption tone="sell">Sell something</PickerOption>
          <PickerOption tone="find">Find something</PickerOption>
          <PickerOption tone="give" variant="card" sub="Neighbours can collect it">
            Give something away
          </PickerOption>
        </Panel>
        <Panel title="Photo request and thumbnails" className="flex flex-col gap-4">
          <PhotoRequest />
          <div className="flex items-center gap-3">
            <Thumbnail src={PHOTO} alt="" />
            <Thumbnail size="small" src={PHOTO} alt="" />
            <Thumbnail />
          </div>
        </Panel>
        <Panel title="Listing details" className="flex flex-col gap-4">
          <div className="flex gap-2">
            <DetailTile label="Category" value="Storage › Sideboards" />
            <DetailTile type="meter" label="Condition · Good" level={3} />
          </div>
          <PriceRange price={140} low={120} high={160} sales={[125, 132, 137, 146, 155]} />
          <div className="flex gap-4">
            <Stat label="Asking" value="€140" unit="· open to offers" />
            <Stat label="Pickup" value="Sat 12–15" unit="· Sun 12–18" />
          </div>
        </Panel>
        <Panel title="Item card, listing photo and live card" className="flex flex-wrap items-start gap-4">
          <div className="grid h-[165px] w-[346px] grid-cols-3 gap-1 overflow-hidden rounded-2xl">
            <ItemCard tile="bg-tile-sky" price="€34" src="/sell/wicker-chair.jpg" alt="" />
            <ItemCard tile="bg-tile-lavender" price="€23" illustration="cabinet" />
            <ItemCard tile="bg-tile-mint" price="€300" src="/sell/desk.jpg" alt="" />
          </div>
          <ListingPhoto src={PHOTO} alt="" index="01 / 03" caption="STAGED BY BOXIE" className="w-[350px]" />
          <LiveCard src={PHOTO} alt="" name="Sage sideboard" price="€140" />
        </Panel>
        <Panel title="Top bar and Bottom nav" className="flex flex-col gap-2 rounded-lg bg-page">
          <TopBar type="home" initial="M" />
          <TopBar title="Sell an item" />
          <TopBar title="Boxie" leading="close" />
          <BottomNav active="home" />
        </Panel>
      </div>
    </Section>
  )
}

/* -------------------------------------------------------- shadcn, themed */

function ShadcnThemed() {
  return (
    <Section id="shadcn" eyebrow="shadcn/ui" title="Primitives on Stoop tokens">
      <div className="grid gap-gutter lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Card</CardTitle>
            <CardDescription>Every shadcn primitive reads the same Stoop variables.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="demo-title">Title</Label>
              <Input id="demo-title" placeholder="Oak armchair" />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Condition</Label>
              <Select
                defaultValue="good"
                items={[
                  { value: "new", label: "Like new" },
                  { value: "good", label: "Good" },
                  { value: "fair", label: "Fair" },
                ]}
              >
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new">Like new</SelectItem>
                  <SelectItem value="good">Good</SelectItem>
                  <SelectItem value="fair">Fair</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-3">
              <Switch id="demo-offers" defaultChecked />
              <Label htmlFor="demo-offers">Open to offers</Label>
            </div>
            <div className="flex items-center gap-3">
              <Checkbox id="demo-collect" />
              <Label htmlFor="demo-collect">Collection only</Label>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tabs and Dialog</CardTitle>
            <CardDescription>Buttons inside primitives use the restyled ui/button.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Tabs defaultValue="draft">
              <TabsList>
                <TabsTrigger value="draft">Draft</TabsTrigger>
                <TabsTrigger value="live">Live</TabsTrigger>
                <TabsTrigger value="sold">Sold</TabsTrigger>
              </TabsList>
              <TabsContent value="draft" className="type-body-md pt-2 text-fg-secondary">
                One draft waiting for a photo.
              </TabsContent>
              <TabsContent value="live" className="type-body-md pt-2 text-fg-secondary">
                Oak armchair, live for 2 days.
              </TabsContent>
              <TabsContent value="sold" className="type-body-md pt-2 text-fg-secondary">
                Nothing sold yet.
              </TabsContent>
            </Tabs>
            <div className="flex flex-wrap gap-2">
              <UIButton variant="outline">Outline</UIButton>
              <UIButton variant="ghost">Ghost</UIButton>
              <UIButton variant="destructive">Delete</UIButton>
              <Dialog>
                <DialogTrigger render={<UIButton />}>Open dialog</DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Publish listing?</DialogTitle>
                    <DialogDescription>
                      Buyers nearby will see it straight away. You can still edit it later.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button variant="secondary" size="medium" />}>
                      Not yet
                    </DialogClose>
                    <DialogClose render={<Button size="medium" />}>Publish</DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      </div>
    </Section>
  )
}

/* ------------------------------------------------------------------ page */

function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  // false during SSR, true once hydrated (the theme is only known on the client)
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const dark = mounted && resolvedTheme === "dark"
  return (
    <div className="flex gap-2" role="group" aria-label="Colour mode">
      <Chip variant="soft" selected={mounted && !dark} onClick={() => setTheme("light")}>
        Light
      </Chip>
      <Chip variant="soft" selected={dark} onClick={() => setTheme("dark")}>
        Dark
      </Chip>
    </div>
  )
}

const nav = [
  ["foundations", "Tokens"],
  ["base", "Base"],
  ["elements", "Elements"],
  ["shadcn", "shadcn"],
] as const

export function Showcase() {
  return (
    <div className="min-h-dvh bg-page">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-section px-page py-section">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="type-overline text-fg-secondary">Stoop Design System 2.0</p>
            <h1 className="type-h1 text-fg-primary">Components</h1>
            <p className="type-body-lg max-w-xl text-fg-secondary">
              Every component from the Stoop 2.0 Figma file, built on shadcn/ui and bound to the same
              tokens. Press <kbd className="type-label-sm">d</kbd> to flip Light and Dark.
            </p>
          </div>
          <ThemeSwitch />
        </header>
        <nav className="flex flex-wrap gap-2" aria-label="Sections">
          {nav.map(([id, label]) => (
            <Chip key={id} size="medium" render={<a href={`#${id}`} />} nativeButton={false}>
              {label}
            </Chip>
          ))}
        </nav>
        <Foundations />
        <BaseComponents />
        <ElementComponents />
        <ShadcnThemed />
      </div>
    </div>
  )
}
