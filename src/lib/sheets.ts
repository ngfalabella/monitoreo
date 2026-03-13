import { SiteFromSheet } from "./types"

export async function fetchSitesFromSheet(csvUrl: string): Promise<SiteFromSheet[]> {
 const res = await fetch(`${csvUrl}&t=${Date.now()}`, {
  cache: "no-store",
})
  if (!res.ok) throw new Error("No se pudo leer el CSV")

  const text = await res.text()
  const lines = text.split("\n").slice(1)

  return lines
    .map(line => line.split(","))
    .filter(cols => cols.length >= 3)
    .map(([name, url, client]) => ({
      name: name.trim(),
      url: url.trim(),
      client: client.trim(),
    }))
}