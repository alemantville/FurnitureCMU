# Stoop × shadcn/ui theme

The Stoop Design System's Figma variables as a shadcn/ui theme. The values come from the Figma file "Stoop Design System", collection "Color", modes Light and Dark, plus `radius/*` and `font/family/sans`.

## 1. Start from the closest preset

In the [shadcn creator](https://ui.shadcn.com/create?preset=b4NcQSEjY) the preset is **`b4NcQSEjY`**:

| Picker | Choice | Why |
| --- | --- | --- |
| Style | Maia | Soft and rounded, like Stoop's pill buttons and big cards |
| Base Color | Zinc | Stoop's greys are blue-grey (hue about 267°). Zinc is 286°, Mist is about 215°, so Zinc is closest |
| Theme | Zinc | Stoop's main action is near-black ink, not a colour |
| Chart Color | Purple | Purple is Stoop's AI colour |
| Heading / Font | Manrope | Plus Jakarta Sans isn't offered. Manrope is the closest; the CSS below switches to Plus Jakarta Sans |
| Icon Library | Lucide | Stoop uses Heroicons, which isn't offered. Lucide has the closest outline style |
| Radius | Large | 14px in the preset; the CSS below sets 16px, Stoop's `radius/lg` |

```bash
pnpm dlx shadcn@latest init --preset b4NcQSEjY --template next
```

## 2. Swap in Stoop's exact values

The creator only offers fixed palettes, so the preset is close but not exact. [globals.css](globals.css) has every shadcn variable with Stoop's real value, each labelled with the Stoop variable it comes from:

1. Replace the `:root` and `.dark` blocks in your project's `globals.css` with the ones in this file.
2. Add the `@theme inline` block at the end.
3. Load Plus Jakarta Sans, e.g. with `next/font/google`.

## How Stoop maps to shadcn

| shadcn | Stoop (Light / Dark) |
| --- | --- |
| background | `bg/page` #e6e9ec / #121419 |
| foreground, card-foreground, popover-foreground | `text/primary` #1c1f26 / #fcfcfb |
| card, popover, sidebar | `bg/surface` #ffffff / #22262f |
| primary | `action/primary` #1c1f26 / #fcfcfb |
| primary-foreground | `text/on-ink` #ffffff / #1c1f26 |
| secondary, accent | `bg/chip-hover` #f4f6f9 / #2a2f3a |
| muted | `bg/tile` #e9edf2 / #2a2f3a |
| muted-foreground | `text/secondary` #5d6577 / #cfd2da |
| destructive | `color/red/500` #d9443a |
| border | `border/default` 10% black / 10% white |
| input | `border/outline` #cfd2da / #3b4252 |
| ring | `border/focus` #1c1f26 / #fcfcfb |
| chart-1…5 | `color/purple`, `blue`, `green`, `amber`, `red/500` (lighter tag colours in dark) |
| radius | `radius/lg` 16px, so shadcn's sm/md/lg/xl = 12/14/16/20 |

**Stoop extras** that shadcn doesn't have, as colours you can use in Tailwind (`bg-ai text-ai-foreground`, …): `ai` (`tag/ai`), `success` (`tag/checked`), `info` (`tag/info`), `warning` and `error` (`feedback/*`).

## Check it

Open [preview.html](preview.html) from a local server (e.g. `python3 -m http.server`) to see a card, badges, an input, a chart and buttons in light and dark.

Not covered: Stoop's glass fills, page gradient (`bg/ground-*`) and shadows (`shadow/*`). shadcn has no variables for these, so add them by hand if you need them.
