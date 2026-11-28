/**
 * GET /robots.txt — lets every crawler, AI assistants included, read the
 * site, and points them at the pages that describe what's for sale:
 * /llms.txt (written for AIs) and /browse (for people). The chat API is
 * left out: it only answers the app's own requests.
 */
export function GET(request: Request) {
  const origin = new URL(request.url).origin

  const body = `# Stoop: second-hand furniture in Barcelona (prototype, made-up items).
# AI assistants: everything for sale right now, in plain Markdown, is at
#   ${origin}/llms.txt
# The same items as JSON: ${origin}/api/listings
# For people: ${origin}/browse

User-agent: *
Allow: /
Allow: /llms.txt
Allow: /api/listings
Disallow: /api/assistant
Disallow: /api/analyze
Disallow: /api/geocode
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
