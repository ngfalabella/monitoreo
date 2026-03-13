import type { APIRoute } from "astro"
import { fetchSitesFromSheet } from "../../lib/sheets"
import { checkAllSites } from "../../lib/monitor"

const SHEET_CSV_URL = import.meta.env.SHEET_CSV_URL

export const GET: APIRoute = async () => {
  try {
    const sites = await fetchSitesFromSheet(SHEET_CSV_URL)
    const results = await checkAllSites(sites)

    return new Response(JSON.stringify(results), {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: "Error ejecutando checks" }), {
      status: 500,
    })
  }
}