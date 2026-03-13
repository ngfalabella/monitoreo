export type SiteFromSheet = {
  name: string
  url: string
  client: string
}

export type SiteStatus = {
  name: string
  url: string
  client: string
  status: "OK" | "ERROR"
  message?: string
}