# FurnitureCMU - Design System Tokens Spec (`DesignSystemTokens.md`)

## 🧭 How to Read This File (Explanation for LLMs)

This file documents the **Figma variables, styles and components** of **Stoop Design System 2.0**: colours, typography, spacing and ready-made components. The Figma file is the source of truth; this file explains what each variable and component is for. It is enforced strictly.

- **Figma file**: [Stoop Design System 2.0](https://www.figma.com/design/YJbFzMLLxuJCpdracUCJ2Q/Stoop-Design-System-2.0). It replaces the 1.0 file ([Design System](https://www.figma.com/design/1UcV9Q72u1nnwHBD1vYlEZ/Design-System)), which is kept for history only.
- **Screens**: [Stoop Screens 2.0](https://www.figma.com/design/EsFnoSZdWbQBea9Gtfe7oL) (the sell flow is section `4:909`). They are built from this system and are the visual ground truth for the app.
- **Code**: the Next.js app in `app/`. Tokens live in `app/app/globals.css`, components in `app/components/stoop/`, and the live showcase at `/designsystem`. Each code component names its Figma node in its doc comment.
- **Look and feel**: warm and calm. Warm off-white page, ink-brown text, one terracotta accent, pastel tiles behind photos and illustrations, Inter throughout, and **Boxie**, the assistant, shown by a four-dot mark.

**How an LLM should use this file**

1. Treat the variables in sections 1 and 2 and the components in section 3 as the **only allowed styling vocabulary**.
2. The `ui-design` skill styles screens by binding these variables and using these components; the `ds-linter` subagent checks every screen against them.
3. **Token binding**: every fill, stroke, text style, spacing value and radius in a screen is bound to a variable or style in sections 1 and 2, and every button, chip, tag, card, input and message is an instance of a section 3 component.
4. The guardrails in section 4 override any other interpretation of this file.

**Variable collections and modes**

| Collection | Modes | What it holds | Pick it directly? |
| --- | --- | --- | --- |
| `Primitives` | Value | Raw palette, `spacing/*`, `radius/*`, `font/*` | Only `spacing/*` and `radius/*`. Colours and fonts are hidden: use semantic tokens. |
| `Color` | **Light / Dark** | Semantic colours (section 1) | Yes |
| `Responsive` | **Mobile / Desktop** | Type sizes, line heights and `layout/*` (section 2) | Through text styles and `layout/*` |

A screen frame sets two modes: **Color** (Light or Dark) and **Responsive** (Mobile for the 390 phone, Desktop for 1440). Everything inside follows. Never style a node differently per mode by hand.

**Naming in code**: a Figma variable becomes a CSS variable by swapping `/` for `-` (`text/primary` → `--text-primary`, `bg/tile/sky` → `--bg-tile-sky`). Tailwind class names are in the last column of each table.

---

## 1. Color Variables

Values are Light / Dark.

### 1.1 Text (`TEXT_FILL` only)

| Token | Figma Variable | Value (Light / Dark) | Tailwind | Usage / Boundary |
| --- | --- | --- | --- | --- |
| **Primary** | `text/primary` | `#2A211B` / `#F4EDE4` | `text-fg-primary` | Headings, body, latest Boxie message |
| **Secondary** | `text/secondary` | `#6F6359` / `#A89B8E` | `text-fg-secondary` | Earlier Boxie messages, sub-lines, hints, overlines |
| **Tertiary** | `text/tertiary` | `#8E8074` / `#A89B8E` | `text-fg-tertiary` | Placeholders, inactive tabs, the quiet second half of a two-tone heading ("Good finds, *near you.*") |
| **Accent** | `text/accent` | `#C4552E` / `#E2774E` | `text-fg-accent` | Terracotta: the Sell icon, the active-tab dot. Never body text |
| **On ink** | `text/on-ink` | `#FFFFFF` / `#141110` | `text-fg-on-ink` | Text and icons on `action/primary` and `bg/inverse` |
| **On tile** | `text/on-tile` | `#2A211B` / `#2A211B` | `text-fg-on-tile` | Text on pastel tiles, tags and selected chips. Same in both modes |
| **On photo** | `text/on-photo` | white / white | `text-fg-on-photo` | Text on photos and `glass/dark` |
| **Disabled** | `text/disabled` | `#A89B8E` / `#4A3F36` | `text-fg-disabled` | Disabled labels (exempt from contrast rules) |

### 1.2 Backgrounds (fills)

| Token | Figma Variable | Value (Light / Dark) | Tailwind | Usage / Boundary |
| --- | --- | --- | --- | --- |
| **Page** | `bg/page` | `#FFFFFF` / `#141110` | `bg-page` | Screen background |
| **Surface** | `bg/surface` | `#F6F3EF` / `#201A17` | `bg-surface` | Cards, detail tiles, Soft buttons, the Action tray, day pills |
| **Surface hover** | `bg/surface-hover` | `#ECE6DE` / `#2A211B` | `bg-surface-hover` | Hover on surface elements |
| **Raised** | `bg/raised` | `#FFFFFF` / `#2A211B` | `bg-raised` | Elements that sit on a surface: notes field, raised buttons, knobs |
| **Bubble** | `bg/bubble` | `#F6F3EF` / `#201A17` | `bg-bubble` | The person's message bubble |
| **Chip soft** | `bg/chip-soft` | `#F6F3EF` / `#201A17` | `bg-chip-soft` | Soft chip |
| **Chip hover** | `bg/chip-hover` | `#F6F3EF` / `#201A17` | `bg-chip-hover` | Hover on outline chips |
| **Chip selected** | `bg/chip-selected` | `#EED3BB` / `#EED3BB` | `bg-chip-selected` | Selected chip (peach), with `border/selected` |
| **Inverse** | `bg/inverse` | `#2A211B` / `#F4EDE4` | `bg-inverse` | Selected day pill, active chip, dark photo backdrop |
| **Disabled** | `bg/disabled` | `#ECE6DE` / `#2A211B` | `bg-disabled` | Disabled controls |
| **On photo** | `bg/on-photo` | white / white | `bg-on-photo` | Price tags and photo pills over photos; photo borders |
| **Accent soft** | `bg/accent-soft` | `#F6E3DC` / `#341C14` | `bg-accent-soft` | Icon tile behind the terracotta Sell icon |

**Tiles** (`bg/tile/*`, the same in both modes). Pastel backgrounds for item cards, photo stages, avatars, tags and illustrations:

| Tile | Value | Tailwind | | Tile | Value | Tailwind |
| --- | --- | --- | --- | --- | --- | --- |
| Sky | `#BCD0E3` | `bg-tile-sky` | | Sage | `#C8CCB2` | `bg-tile-sage` |
| Blush | `#EBC6BA` | `bg-tile-blush` | | Mint | `#BFE0D6` | `bg-tile-mint` |
| Peach | `#EED3BB` | `bg-tile-peach` | | Lavender | `#D9D2EE` | `bg-tile-lavender` |
| Apricot | `#E2A35E` | `bg-tile-apricot` | | Sand | `#EBDDCB` | `bg-tile-sand` |
| Butter | `#F1E3B6` | `bg-tile-butter` | | Olive | `#5F6B4C` | `bg-tile-olive` |
| Lime | `#DDE6B0` | `bg-tile-lime` | | | | |

### 1.3 Actions, glass and borders

| Token | Figma Variable | Value (Light / Dark) | Tailwind | Usage / Boundary |
| --- | --- | --- | --- | --- |
| **Primary** | `action/primary` | `#2A211B` / `#F4EDE4` | `bg-action` | Primary button, Send, the Sell button in the bottom nav. One Primary action per screen. Flips to cream in Dark |
| **Primary hover** | `action/primary-hover` | `#3B322B` / `#ECE6DE` | `bg-action-hover` | Hover on Primary |
| **Primary disabled** | `action/primary-disabled` | `#ECE6DE` / `#2A211B` | `bg-action-disabled` | Disabled Primary (Send when empty) |
| **Glass** | `glass/fill` | white 75% / white 4% | `bg-glass` | Picker option cards over glows |
| **Glass dark** | `glass/dark` | `#141110` 72% / same | `bg-glass-dark` | Captions over photos ("I'll hide the basket…") |
| **Border subtle** | `border/subtle` | `#ECE6DE` / `#F4EDE4` 10% | `border-edge-subtle` | Hairlines, bottom nav top edge, glass edges |
| **Border default** | `border/default` | `#E6DED3` / `#3B322B` | `border-edge` | Outline chips, Secondary buttons, composer, notes field, dividers |
| **Border outline** | `border/outline` | `#DDD3C6` / `#4A3F36` | `border-edge-outline` | Dashed outlines (photo request, empty thumbnail) |
| **Border selected** | `border/selected` | `#C4552E` / `#C4552E` | `border-edge-selected` | Selected chip edge (terracotta) |
| **Border focus** | `border/focus` | `#2A211B` / `#F4EDE4` | `border-edge-focus` | Focus ring (via the `focus/ring` effect) |

### 1.4 Tags and feedback

| Token | Figma Variable | Value (Light / Dark) | Tailwind | Usage / Boundary |
| --- | --- | --- | --- | --- |
| **Boxie tag** | `tag/ai/bg` · `tag/ai/text` | `#DDE6B0` · `#2A211B` (both modes) | `bg-tag-ai` · `text-tag-ai-fg` | Marks what Boxie made or decided ("LIVE ON STOOP", "Boxie") |
| **Info** | `feedback/info/bg` · `icon` · `title` · `text` | `#E3ECF5` · `#4F7DB8` · `#2E4F7C` · `#2E4560` / `#17212E` · same icon · `#8FB0DD` · `#8FB0DD` | `bg-info` · `text-info-icon` · `-title` · `-fg` | Reassurance ("Nothing is public yet"), the Find picker tile |
| **Success** | `feedback/success/*` | `#E9EFCB` · `#4F6B2E` · `#3D5320` · `#3F4A2C` / `#1E2414` · same icon · `#C9D88A` · `#C9D88A` | `bg-success` · `text-success-*` | Done states, the Give picker tile, condition meter, "found it" dot |
| **Warning** | `feedback/warning/*` | `#F6EBC8` · `#A0700F` · `#7A5408` · `#5C4A22` / `#2E2310` · same icon · `#F0D27A` · `#F0D27A` | `bg-warning` · `text-warning-*` | Boxie unsure, please check; flaws on the photo stage |
| **Error / Fallback** | `feedback/error/*` | `#F7DEDA` · `#B3392B` · `#8E2A1F` · `#5E3530` / `#3A1A16` · same icon · `#E08A84` · `#E08A84` | `bg-error` · `text-error-*` | The **fallback state** (PR H-04) |
| **Shadow soft** | `shadow/soft` | `#2A211B` 6% / black 35% | (effects only) | Composer and dock shadows |
| **Shadow strong** | `shadow/strong` | `#2A211B` 16% / black 45% | (effects only) | Card, photo, toast, knob and phone shadows |

Contrast: every text token passes 4.5:1 on its intended background in both modes, except `text/disabled` (exempt) and `text/tertiary` (placeholders and the quiet half of two-tone headings only).

---

## 2. Typography & Spacing

### 2.1 Text Styles

One family: **Inter** (Regular 400 → Bold 700). Sizes are bound to the `Responsive` collection, so text resizes when the frame switches between Mobile and Desktop. Sizes read size/line height. In code: `type-<style>` (e.g. `type-h2`, `type-body-md`).

| Style | Figma Text Style | Weight · Mobile · Desktop | Usage |
| --- | --- | --- | --- |
| **H1** | `Heading/H1` | Medium 500, −2% · 36/40 · 48/52 | Hero titles |
| **H2** | `Heading/H2` | Medium 500, −2.5% · 28/32 · 36/40 | Screen headings ("Good finds, near you."), success title |
| **H3** | `Heading/H3` | Medium 500, −2% · 24/30 · 28/36 | Boxie's opening question, stat values |
| **H4** | `Heading/H4` | Medium 500, −2% · 20/26 · 24/32 | Listing title on Review |
| **H5** | `Heading/H5` | Medium 500 · 18/24 · 20/28 | Card titles, avatar initial |
| **H6** | `Heading/H6` | SemiBold 600 · 15/20 · 16/24 | Top bar title, panel titles |
| **Body XL** | `Body/XLarge` | Medium 500 · 16/22 · 18/26 | Boxie messages |
| **Body L** | `Body/Large` | Regular · 15/22 · 16/24 | Composer text, picker rows, large chips |
| **Body M** | `Body/Medium` | Regular · 14/20 · 15/22 | Default body, bubbles, hints |
| **Body S** | `Body/Small` | Regular · 13/18 · 14/20 | Sub-lines, descriptions, tags, medium chips |
| **Label L** | `Label/Large` | Medium 500 · 15/20 · 16/22 | Picker card titles, values |
| **Label S** | `Label/Small` | Medium 500 · 13/18 · 14/20 | Detail values, small buttons, links |
| **Caption** | `Caption` | Regular · 12/16 · 12/16 | Tile labels, tray hints, price range ends |
| **Overline** | `Overline` | SemiBold 600, UPPERCASE, +12% · 10/12 · 11/14 | Section labels ("I'M AROUND ON"), stat labels |
| **Tag** | `Tag` | SemiBold 600 · 11/14 · 11/14 | Badges |
| **Button L** | `Button/Large` | SemiBold 600 · 16/20 · 16/24 | Large buttons |
| **Button S** | `Button/Small` | SemiBold 600 · 14/20 · 14/20 | Medium buttons |
| **Wordmark** | `Wordmark` | Bold 700, UPPERCASE, +22% · 14/20 | "STOOP." in the home top bar only |

### 2.2 Spacing & Radius Variables

Spacing follows a 4px rhythm with 2px and 6px steps for tight details. Scope: gaps and padding. In code, Tailwind's 4px scale: `spacing/lg` → `p-4`.

| Token | Figma Variable | Value | Tailwind step |
| --- | --- | --- | --- |
| **None** | `spacing/none` | 0 | 0 |
| **3XS** | `spacing/3xs` | 2 | 0.5 |
| **2XS** | `spacing/2xs` | 4 | 1 |
| **XS** | `spacing/xs` | 6 | 1.5 |
| **SM** | `spacing/sm` | 8 | 2 |
| **MD** | `spacing/md` | 12 | 3 |
| **LG** | `spacing/lg` | 16 | 4 |
| **XL** | `spacing/xl` | 20 | 5 |
| **2XL** | `spacing/2xl` | 24 | 6 |
| **3XL** | `spacing/3xl` | 32 | 8 |
| **4XL** | `spacing/4xl` | 40 | 10 |
| **5XL / 6XL** | `spacing/5xl` · `spacing/6xl` | 48 · 64 | 12 · 16 |

**Layout tokens** (`Responsive` collection). Use these for screen-level spacing so it adapts:

| Token | Figma Variable | Value (Mobile / Desktop) | Tailwind | Usage |
| --- | --- | --- | --- | --- |
| **Page margin** | `layout/page-margin` | 20 / 32 | `px-page` | Screen side padding |
| **Gutter** | `layout/gutter` | 12 / 24 | `gap-gutter` | Gap between columns and card grids |
| **Card padding** | `layout/card-padding` | 16 / 24 | `p-card` | Padding inside cards at screen level |
| **Section gap** | `layout/section-gap` | 24 / 40 | `gap-section` | Gap between page sections |

**Radius** (scope: corner radius):

| Token | Figma Variable | Value | Tailwind | Usage |
| --- | --- | --- | --- | --- |
| **XS** | `radius/xs` | 4 | `rounded-xs` | Bubble tail corner, meter bars |
| **SM** | `radius/sm` | 8 | `rounded-sm` | Swatches, small tiles |
| **MD** | `radius/md` | 12 | `rounded-md` | Small thumbnails, icon tiles |
| **LG** | `radius/lg` | 16 | `rounded-lg` | Large thumbnails, item card images |
| **XL** | `radius/xl` | 20 | `rounded-xl` | Bubbles, detail tiles, notices, Boxie update card |
| **2XL** | `radius/2xl` | 24 | `rounded-2xl` | Finds grid, photo request, picker cards, notes field |
| **3XL** | `radius/3xl` | 28 | `rounded-3xl` | Action tray, viewfinder, listing photo, live card |
| **4XL** | `radius/4xl` | 44 | `rounded-4xl` | Phone frame |
| **Full** | `radius/full` | 999 | `rounded-full` | Buttons, chips, tags, day pills, composer, icon buttons |

### 2.3 Effect Styles

| Style | Figma Style | Value | Tailwind | Usage |
| --- | --- | --- | --- | --- |
| **Composer** | `shadow/composer` | 0 6 20, `shadow/soft` | `shadow-composer` | Floating composer, photo pills |
| **Dock** | `shadow/dock` | 0 −6 24, `shadow/soft` | `shadow-dock` | Action tray |
| **Card** | `shadow/card` | 0 16 40, `shadow/strong` | `shadow-card` | Live card |
| **Photo** | `shadow/photo` | 0 14 28, `shadow/strong` | `shadow-photo` | Round photo in the Boxie orbit, staged photos |
| **Toast** | `shadow/toast` | 0 8 20, `shadow/strong` | `shadow-toast` | Toasts |
| **Knob** | `shadow/knob` | 0 3 8, `shadow/strong` | `shadow-knob` | Switch and slider knobs |
| **Phone** | `shadow/phone` | 0 24 60, `shadow/strong` | `shadow-phone` | Phone frame in presentations and on desktop |
| **Focus ring** | `focus/ring` | 2px `bg/page` gap + 2px `border/focus` ring | `focus-ring` | Focus state. In Figma the node must clip content or the ring won't render |
| **Boxie thinking** | (motion) | Each dot fades 1 → 0.3 → 1, 1200ms steps, staggered 0 / 300 / 900 / 600ms | `animate-think` | The Boxie mark while thinking (H-02) |

**Grids**: `grid/mobile` 390, 4 columns, margin 20, gutter 12 (Responsive = Mobile); `grid/desktop` 1440, 12 columns, gutter 24, 1200 centred (Responsive = Desktop).

### 2.4 Icons

**Heroicons** (Tailwind Labs, MIT), named `icon/<heroicon-name>`, each with a `Style` variant. Colour is bound to a text token; recolour an instance only with another text token.

| Style | Size | Use for |
| --- | --- | --- |
| `Outline` | 24, 1.5px stroke | Icon buttons, top bar, bottom nav, picker icons, detail tiles |
| `Solid` | 24, filled | Notice icons (info → information-circle, success → check-circle, warning → exclamation-circle, error → x-circle), active states |
| `Mini` | 20, filled | Inside buttons (Check, Arrow right, Camera) |
| `Micro` | 16, filled | Inside tags and bubbles (Map pin, Sparkles, Check) |

**Illustrations**: 14 flat furniture drawings (armchair, bed, burst, cabinet, chair, chaise, chest, desk, house, lamp, pouf, shell-chair, sideboard, tulip-chair) for item cards, the Boxie orbit and the celebration. In code: `public/illustrations/<name>.svg`, used through `Illustration`.

---

## 3. Components

Change content through **properties**, never by detaching. Instance-swap icons from `icon/*`. The code name is the React component in `app/components/stoop/`.

### 3.1 Base components

| Component | Variants | Properties | Usage |
| --- | --- | --- | --- |
| **`Button`** | `Style=Primary / Secondary / Soft`, `Size=Large (56) / Medium (48)`, states | Label, Leading icon, Trailing icon (Mini) | Every labelled action. One Primary per screen; Secondary = outline; Soft = surface fill ("Next") |
| **`Small button`** | `Style=Primary / Raised` | Label | Compact actions (32) |
| **`Icon button`** | `Style=Primary / Soft / Plain / Raised / Outline`, `Size=Large 56 / Medium 44 / Small 32` | Icon (Outline), Label (accessible name) | Back, close, attach, dictate, send |
| **`Shutter`** | none | none | Camera shutter: ink ring with a filled disc |
| **`Chip`** | `Style=Outline / Soft`, `Size=Large (44) / Medium (36)`, `Selected`, `Active` | Label, Icon | Answer choices and time slots. Selected = peach fill + terracotta edge; Active = inverse |
| **`Day pill`** | `Selected`, `Dot` | Day, Date | Day picker (54 tall, one row of 7) |
| **`Tag`** | `Tone=Boxie / Mint / Butter / Lavender / Sky / Blush / Peach / Sage` | Label, Icon (Micro) | Categories, area, condition, tips. Boxie tone = what Boxie made or decided |
| **`Price tag`** | none | Price | Price over an item image |
| **`Photo pill`** | `Swatch / Dot (Success, Warning)` | Label | What Boxie spotted on a photo ("Sage green", "Small chip on top") |
| **`Photo caption`** | none | Text | Boxie's note over a photo, on `glass/dark` with Sparkles |
| **`Status label`** | `Dot` | Label | Small status line ("Live") |
| **`Avatar`** | `Tone=Blush / Sky / Mint / Lavender / Sage / Butter` | Initial | The person, 40px |
| **`Badge`** | none | Label | Ink status or count |
| **`Notice`** | `Type=Info / Success / Warning / Error` | Overline, Title, Body, Show icon, Actions | Messages. Error = the fallback state |
| **`Boxie mark`** | `Size=Large / Small`, `Thinking` | none | Boxie: four dots (blush, apricot, sage, sky). Thinking animates them |
| **`Thinking indicator`** | none | Text ("Boxie's thinking…") | Boxie is working (H-02) |
| **`Composer`** | `Variant=Floating / Inset`, `State=Empty / Typing / Ready / Disabled` | Placeholder | The text input: attach + field + Dictate or Send. Send plays a check sweep on submit |
| **`Action tray`** | none | Hint, Action label, Action icon; Composer exposed | Bottom dock on decision screens: a hint, the one Primary action, and an inset composer |

### 3.2 Element components

| Component | Variants | Properties | Usage |
| --- | --- | --- | --- |
| **`Boxie message`** | `State=Latest / Earlier` | Text, Sub | Boxie's turn, no bubble, Body XL. Latest shows the mark; Earlier is secondary text without it |
| **`Bubble`** | `Sender=You / Them` | Text, Icon (Micro) | The person's turn (right) or another person's (left) |
| **`Picker option`** | `Tone=Sell / Find / Give`, `Variant=Row / Card` | Label, Sub | Boxie's opening choices |
| **`Thumbnail`** | `Size=Large 72 / Small 54`, `Photo / Empty` | Image | Taken photos; Empty is a dashed camera tile |
| **`Photo request`** | none | none | Boxie asks for 2–3 photos: example tiles, Take photos, Gallery |
| **`Item card`** | Image / Illustration | Tile, Price | One find in the Home grid |
| **`Detail tile`** | `Type=Value / Meter` | Label, Value, Icon, Level (0–4) | One detail Boxie filled in; tap to change |
| **`Price range`** | none | Price, Low, High, Sales | Suggested price against nearby sales |
| **`Stat`** | none | Label, Value, Unit | Key number on the preview ("ASKING €140") |
| **`Notes field`** | none | Placeholder | Seller's notes for Boxie, with camera, photo, mic and send |
| **`Listing photo`** | none | Photo, Tile, Index, Caption | The hero photo of a listing preview |
| **`Photo stage`** | none | Photo; Photo pills exposed | Staged photo with Boxie's findings around it |
| **`Boxie orbit`** | none | Photo | Boxie analysing: photo in a ring of illustrations |
| **`Live card`** | none | Photo, Name, Price, Tile | The listing as a card once it's live |
| **`Celebration`** | none | Live card exposed | Success moment: live card with confetti and illustrations |
| **`Top bar`** | `Type=Home / Centered` | Title, Sub, Step, Leading (Back / Close), Actions | Top of every screen. Home shows the wordmark and avatar |
| **`Bottom nav`** | `Active=Home / Picks / Chats / You` | none | Main tabs with the Primary Sell button in the middle |
| **`Screen`** | none | none | The 390 phone frame (`radius/4xl`, `shadow/phone` on desktop) |

---

## 4. Design System Guardrails (Linter Rules)

Each rule is phrased as the target, with a yes/no check the `ds-linter` can run on the Figma file. Severity uses the same scale as the Product Requirements rules library (`high`, `medium`, `low`).

| ID | Rule | Check | Severity |
| --- | --- | --- | --- |
| DS-01 | Colors are variables | Is every fill, stroke and effect colour bound to a section 1 variable (or a `glass`/`shadow` token)? Fails on any unbound colour or on a hidden primitive. Photo content is exempt. | high |
| DS-02 | Text uses text styles | Does every text layer use a section 2.1 text style? Fails on local font settings. | medium |
| DS-03 | Spacing is on-scale | Is every auto-layout padding, gap and corner radius bound to a `spacing/*`, `layout/*` or `radius/*` variable? Fails on unbound numbers. | medium |
| DS-04 | Components are instances | Is every button, chip, tag, notice, message, card, tray, top bar and nav an instance of a section 3 component? Fails on detached or hand-drawn copies. | medium |
| DS-05 | Icons come from the library | Is every icon an instance of an `icon/*` component in the right Style for its size (section 2.4)? Fails on pasted SVGs or other icon sets. | medium |
| DS-06 | Modes, not overrides | Does each screen frame set its Color mode (Light/Dark) and Responsive mode (Mobile/Desktop), with no node overriding colours per mode by hand? | medium |
| DS-07 | One Primary action | Does the screen show at most one `Button` with `Style=Primary` in the Default state (the bottom-nav Sell button and the composer's Send excepted)? | high |
| DS-08 | Boxie's work is marked | Is everything Boxie made or decided marked as Boxie's: a `Boxie message`, a `Boxie` tag, a `Photo pill`/`Photo caption`, or a `Detail tile` the person can tap to change? Fails on AI values shown as plain facts. | high |
| DS-09 | Fallback offers a way forward | Is every `Notice` with `Type=Error` followed by at least one Chip or Button that lets the person continue manually (PR H-04)? | high |
| DS-10 | Focus is visible | Do Focus states use the `focus/ring` effect on a node that clips content? | low |
| DS-11 | Accent is rare | Is `text/accent` / `border/selected` used only for the Sell icon, the active-tab dot and selected chips? Fails on accent body text or decoration. | low |
