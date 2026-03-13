import { SiteFromSheet, SiteStatus } from "./types"

export async function checkSite(site: SiteFromSheet): Promise<SiteStatus> {
  try {
    const res = await fetch(site.url, { method: "GET" })

    if (!res.ok) {
      return {
        ...site,
        status: "ERROR",
        message: `HTTP ${res.status}`,
      }
    }

    return { ...site, status: "OK" }

  } catch (error: any) {
    let message = "Error desconocido"

    if (error.code === "ENOTFOUND") message = "DNS / Host no encontrado"
    if (error.code === "CERT_HAS_EXPIRED") message = "SSL vencido"
    if (error.message?.includes("SSL")) message = "Error de certificado SSL"

    return {
      ...site,
      status: "ERROR",
      message,
    }
  }
}

export async function checkAllSites(sites: SiteFromSheet[]) {
  const results: SiteStatus[] = []

  for (const site of sites) {
    const status = await checkSite(site)
    results.push(status)
  }

  return results
}