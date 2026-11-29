import pages from "@/data/jobready-uae-accounting.json"

export const uaeAccountingBase = "/markets/uae/accounting"
export const uaeAccountingPages = pages

export const uaeAccountingGroups = Array.from(new Set(pages.map(({ group }) => group)), (group) => ({
  group,
  pages: pages.filter((page) => page.group === group),
}))
