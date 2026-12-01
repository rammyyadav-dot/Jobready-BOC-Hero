import pages from "@/data/jobready-uae-accounting.json"

export type UaeAccountingPage = (typeof pages)[number]
export type UaeAccountingFaq = UaeAccountingPage["faqs"][number]

export const uaeAccountingBase = "/markets/uae/accounting"
export const uaeAccountingPages = pages as UaeAccountingPage[]

export const uaeAccountingGroups = Array.from(new Set(pages.map(({ group }) => group)), (group) => ({
  group,
  pages: pages.filter((page) => page.group === group) as UaeAccountingPage[],
}))

export const uaeAccountingPillars = Array.from(new Set(pages.map(({ pillar }) => pillar)), (pillar) => ({
  pillar,
  pages: pages.filter((page) => page.pillar === pillar) as UaeAccountingPage[],
}))

export const uaeAccountingLocations = Array.from(new Set(pages.map(({ location }) => location)), (location) => ({
  location,
  pages: pages.filter((page) => page.location === location) as UaeAccountingPage[],
}))

export const uaeAccountingLanguages = Array.from(new Set(pages.map(({ locale }) => locale)), (locale) => ({
  locale,
  pages: pages.filter((page) => page.locale === locale) as UaeAccountingPage[],
}))

export const uaeSourceMarketPages = (pages as UaeAccountingPage[]).filter(
  ({ locale }) => locale !== "en-AE",
)

export function getUaeAccountingPage(slug: string): UaeAccountingPage | undefined {
  return (pages as UaeAccountingPage[]).find((page) => page.slug === slug)
}

export function getRelatedUaePages(page: UaeAccountingPage, count = 6): UaeAccountingPage[] {
  const samePillar = (pages as UaeAccountingPage[]).filter(
    (item) => item.pillar === page.pillar && item.slug !== page.slug,
  )
  const sameLocation = (pages as UaeAccountingPage[]).filter(
    (item) =>
      item.location === page.location &&
      item.pillar !== page.pillar &&
      item.slug !== page.slug,
  )
  const seen = new Set<string>()
  const ordered: UaeAccountingPage[] = []
  for (const candidate of [...samePillar, ...sameLocation]) {
    if (seen.has(candidate.slug)) continue
    seen.add(candidate.slug)
    ordered.push(candidate)
    if (ordered.length >= count) break
  }
  return ordered
}

export const UAE_EMIRATES: ReadonlyArray<{ name: string; summary: string }> = [
  { name: "Dubai", summary: "DMCC, DIFC, JAFZA, Meydan, Business Bay and Dubai South — mainland and free-zone coverage." },
  { name: "Abu Dhabi", summary: "ADGM, Mussafah, Al Maryah Island and KIZAD — energy, financial services and industrial." },
  { name: "Sharjah", summary: "SAIF Zone, Hamriyah and SPC — manufacturing, publishing and logistics." },
  { name: "Ajman", summary: "Ajman Free Zone and Ajman Media City — SME, trading and media." },
  { name: "Ras Al Khaimah", summary: "RAKEZ, RAK ICC and RAK Maritime City — industrial, holding and maritime." },
  { name: "Fujairah", summary: "Creative City and Fujairah Port — media, maritime and bunker services." },
  { name: "Umm Al Quwain", summary: "UAQ Free Trade Zone — low-cost entity structuring and e-commerce." },
]

export const UAE_FREE_ZONES: ReadonlyArray<string> = [
  "DMCC", "DIFC", "ADGM", "JAFZA", "Meydan", "DSO", "SPC", "Hamriyah",
  "SAIF Zone", "RAKEZ", "UAQ FTZ", "Creative City", "JLT", "Dubai South",
]

export const UAE_SOURCE_MARKETS: ReadonlyArray<{
  label: string
  blurb: string
  locale: string
  slugMatch: string
}> = [
  { label: "British", blurb: "UK GAAP, HMRC-aligned and FRS 102 compatible reporting.", locale: "en-AE", slugMatch: "british" },
  { label: "Indian", blurb: "INR bridge, Ind AS mapping and India parent reporting.", locale: "en-AE", slugMatch: "india" },
  { label: "US & global MNC", blurb: "US GAAP, SOX-aware controls and group-controller reviews.", locale: "en-AE", slugMatch: "us-gaap" },
  { label: "French", blurb: "Services comptables en français avec correspondance en France.", locale: "fr-FR", slugMatch: "french" },
  { label: "DACH (German)", blurb: "HGB-/Konzern-tauglicher Abschluss und Reporting auf Deutsch.", locale: "de-DE", slugMatch: "dach" },
  { label: "Chinese", blurb: "中文财务对接 — 总部合并与关联交易合规。", locale: "zh-CN", slugMatch: "chinese" },
  { label: "Russian & CIS", blurb: "Отчётность для головной компании, валютный учёт и KYC.", locale: "ru-RU", slugMatch: "cis" },
  { label: "Japanese", blurb: "日本本社向け決算サポートと監査対応。", locale: "ja-JP", slugMatch: "japanese" },
]

export const uaeAccountingHighIntentPillars = [
  { label: "Outsourced accounting", anchor: "pillar-core-accounting-compliance" },
  { label: "Corporate tax & VAT", anchor: "pillar-finance-governance-tax" },
  { label: "Virtual CFO", anchor: "pillar-talent-secondment-fractional" },
  { label: "Free zone bookkeeping", anchor: "pillar-free-zone-specialisation" },
  { label: "Industry finance", anchor: "pillar-industry-finance" },
] as const
