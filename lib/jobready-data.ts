import seoData from "@/data/jobready-pages.json"

export type SeoPage = {
  number: number
  slug: string
  title: string
  h1: string
  tagline: string
}

export type Keyword = {
  number: number
  keyword: string
  monthlySearches: number
  intent: string
  difficulty: number
  cpcUsd: number
}

export const pages = seoData.pages as SeoPage[]
export const keywords = seoData.keywords as Keyword[]

export const markets = {
  "en-in": {
    name: "India",
    hreflang: "en-IN",
    eyebrow: "INDIA MARKET",
    perspective:
      "For teams building in or entering India, start with the operating model, service scope and local requirements that fit your business. JobReady is headquartered in Bihar and can discuss an India-focused delivery plan with you.",
    detail:
      "We scope each engagement around your markets, customer expectations, systems and approved operating procedures. Where employment, payroll, licensing or regulated activity is involved, responsibilities and jurisdictional coverage are confirmed in writing before launch.",
    cta: "Discuss your India requirements",
  },
  "en-gb": {
    name: "United Kingdom",
    hreflang: "en-GB",
    eyebrow: "UK & INTERNATIONAL TEAMS",
    perspective:
      "For UK-based organisations exploring a delivery partner in India, the first step is a clear service boundary: what stays with your team, what can be delegated and how quality will be measured.",
    detail:
      "We map workflows to your tools, hand-offs, customer promises and reporting needs before recommending a delivery model. Market-specific legal, tax and employment decisions should be confirmed with qualified advisers in each relevant jurisdiction.",
    cta: "Plan an international delivery model",
  },
} as const

export type MarketCode = keyof typeof markets

export function getPage(slug: string) {
  return pages.find((page) => page.slug === slug)
}

export function getKeyword(pageNumber: number) {
  return keywords.find((keyword) => keyword.number === pageNumber)
}

export function getPillar(number: number) {
  if (number <= 25) return "Global payroll & workforce"
  if (number <= 50) return "Travel & hospitality operations"
  if (number <= 75) return "Destination marketing & exhibitions"
  return "Talent, training & technology"
}

export function getRelatedPages(page: SeoPage, count = 3) {
  const start = page.number <= 25 ? 1 : page.number <= 50 ? 26 : page.number <= 75 ? 51 : 76
  const end = start + 24
  return pages
    .filter((item) => item.slug !== page.slug && item.number >= start && item.number <= end)
    .slice(0, count)
}

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://jobreadybpo.com").replace(/\/$/, "")
