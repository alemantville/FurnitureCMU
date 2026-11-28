# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```

## Assistant (LLM)

When the seller types in the message box, the assistant answers in the chat, knowing which step they're on. The scripted steps and answer chips stay as they are.

- **Locally, with a key:** a free model on [OpenRouter](https://openrouter.ai) answers.
  1. Make a key at [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys).
  2. Copy `.env.example` to `.env.development.local` (in `app/`) and paste it after `OPENROUTER_API_KEY=`.
  3. Restart `npm run dev`.

  `.env.development.local` is only loaded by `next dev`, and git ignores it, so the key stays on your computer.
- **Model:** the default is `google/gemma-4-31b-it:free`. Free models are shared and often busy, so OpenRouter falls back to `google/gemma-4-26b-a4b-it:free` and then `nvidia/nemotron-3.5-lightning:free` in the same request. Set `OPENROUTER_MODEL` to try another; free models end in `:free`, and only free backups are ever used.
- **Production, or no key:** a dummy engine answers with a canned, step-aware line. Nothing is sent to an LLM.
- **If the LLM fails** (rate limit, timeout, bad key): the dummy answers instead, with a notice that the assistant is offline.

Code: `lib/assistant/` (engines and prompt) and `app/api/assistant/route.ts`.

## Photos and analysis

On step 02 the + opens the camera or photo library (up to 3 photos). They're shrunk in the browser (max 1024 px, location data dropped), then `POST /api/analyze` asks a free vision model on OpenRouter what the item is: title, category, colour, condition, a short description and how sure it is. Steps 03 and 04 then ask about that item. If the model is unsure or it isn't furniture, the seller can add another photo or carry on.

Same rule as the chat: the vision model only runs under `next dev` with a key; otherwise a sample analysis (the example armchair) is used. Set `OPENROUTER_VISION_MODEL` to try another model. Code: `lib/assistant/vision.ts`, `app/api/analyze/route.ts`, `components/sell/listing-draft.ts`.

## Location step

After the lowest offer, `/sell/location` asks where buyers collect the item: **Use my current location** (the browser's position, turned into a neighbourhood by `GET /api/geocode` with OpenStreetMap's Nominatim, free and keyless), a nearby area, or a typed one. Only the area is kept and shown, never the street. It's step 8 in `SELL_SCREENS`, so the folders after it (`08-your-listing` …) are one number behind their position in the flow.

## Photos on the listing

The listing card (your listing) and the preview show every uploaded photo in a swipeable carousel (`components/stoop/photo-carousel.tsx`), with the chosen price, location and sell-by date.

## Buying

On the home screen, tap **Buy an item** or type that you want to buy ("I'm looking for a table"): `/buy` shows the furniture for sale, with prices, in the chat. Questions typed there go to the assistant, which knows the list. Buying itself isn't built yet.

## Skipping steps

Steps nothing later depends on show a **Skip** chip, and typing "skip" works too. `skipTo` in `components/sell/flow.ts` sets where each skip leads; a skip also passes over a step that needs the skipped one (04 → 06 passes over the back photo, 10 → 12 passes over the times). Photos, price and the listing review can't be skipped.

## Catalogue

All furniture lives in one list, `data/listings.json` (made-up items: title, description, category, colour, condition, price, offers, neighbourhood, status, and a photo for some). It feeds `/buy`, `/catalog` and the assistant (through `lib/catalog.ts`), and `/browse`, `/api/listings`, `/llms.txt` (through `lib/listings.ts`). Edit the JSON to add or change pieces.

`/catalog` shows every available piece. Photos are in `public/catalog/`, all CC0 from the [WordPress Photo Directory](https://wordpress.org/photos/); each item with a photo links to its source, and items without one show a placeholder.

`/robots.txt` lets crawlers in and points AI assistants to `/llms.txt`, a read-only Markdown list of everything for sale.

