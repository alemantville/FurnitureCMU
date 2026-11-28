/**
 * GET /api/geocode?lat=…&lon=… → { area }
 *
 * Turns the seller's position into a neighbourhood and city with
 * OpenStreetMap's Nominatim (free, no key). Only the area is returned:
 * never the street or house number, so the exact address never reaches
 * the listing.
 */
const NOMINATIM = "https://nominatim.openstreetmap.org/reverse"
/** The bits of an address that are fine to show, most specific first. */
const AREA_KEYS = ["neighbourhood", "suburb", "quarter", "city_district", "village", "town"] as const
const CITY_KEYS = ["city", "town", "village", "municipality", "county"] as const

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const lat = Number(searchParams.get("lat"))
  const lon = Number(searchParams.get("lon"))
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return Response.json({ error: "Send a valid lat and lon." }, { status: 400 })
  }

  try {
    const url = `${NOMINATIM}?lat=${lat}&lon=${lon}&format=jsonv2&zoom=14&addressdetails=1&accept-language=en`
    const response = await fetch(url, {
      // Nominatim's usage policy asks for an identifying User-Agent.
      headers: { "User-Agent": "Stoop prototype (class project)", Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error(`Nominatim ${response.status}`)
    const data = await response.json()
    const address = (data?.address ?? {}) as Record<string, string>
    const area = AREA_KEYS.map((k) => address[k]).find(Boolean)
    const city = CITY_KEYS.map((k) => address[k]).find(Boolean)
    const label = [area, city].filter((v, i, all) => v && all.indexOf(v) === i).join(", ")
    if (!label) return Response.json({ error: "No area found here." }, { status: 404 })
    return Response.json({ area: label })
  } catch (error) {
    console.warn("[geocode]", error)
    return Response.json({ error: "Couldn't look up the area." }, { status: 502 })
  }
}
