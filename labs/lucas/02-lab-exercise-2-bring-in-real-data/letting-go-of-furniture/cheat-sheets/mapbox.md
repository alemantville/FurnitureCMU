# Mapbox · a real map and sharper addresses · for Letting go of furniture

Lucas's addition to Lab 02. Mapbox draws the real map behind "Way B · the pin" and is the first address service the page asks. It needs an account and a key; Nominatim and Photon stay as free backups.

## Add your key (once)

1. Make a free account at mapbox.com → **Account → Tokens**. Copy the **default public token** (it starts with `pk.`). Never use a secret token (`sk.`) in a web page.
2. In `letting-go/`, copy `config.example.js` to `config.js`.
3. Paste the token between the quotes: `mapboxToken: "pk.…"`.
4. Open `letting-go/index.html` in Preview. The sketch becomes a real map.

`config.js` is in `letting-go/.gitignore`, so the key is never committed. Each collaborator makes their own.

**Lock the token to where it runs:** a public token is visible to anyone who opens the page. In Mapbox → Tokens → your token → **URL restrictions**, add the address the page is served from (for example `http://localhost:*`), so nobody else can use it.

## What the page uses

| Mapbox service | In the page | For Letting go of furniture |
| --- | --- | --- |
| Mapbox GL JS (v3.9.0), style `light-v11` | `showMap()` | A real map with the pin, in place of the sketch |
| Geocoding v6 (`/search/geocode/v6/forward`) | `findWithMapbox()` | Address → neighbourhood, city and a point; tried before Nominatim |

The knobs sit at the top of the script: `MAPBOX_STYLE`, `MAP_ZOOM`, `MAPBOX_GL_VERSION`.

## When it fails

| What happens | What the seller sees |
| --- | --- |
| No `config.js`, or an empty token | The sketch, with a small note: "add a Mapbox token in config.js to see the real map" |
| Wrong token, or a URL the token isn't allowed on (401 / 403) | The sketch: "The map isn't available right now, so here's a sketch." |
| Mapbox can't find the address | The page asks Nominatim, then Photon, as before |
| No network | The example area (Arroios, Lisboa) and the sketch, as before |

## Good to know

- **Privacy:** the page keeps only the area, city and a point from Mapbox, never the full address. The pin is Way B, the exact spot the seller chose.
- **Cost:** the free tier covers 50,000 map loads and 100,000 address lookups a month, which is more than enough for a class prototype.
- **Attribution:** Mapbox puts "© Mapbox © OpenStreetMap" on the map by itself. Keep it visible.
- Look up the address when the seller presses the button, not on every key they type.
