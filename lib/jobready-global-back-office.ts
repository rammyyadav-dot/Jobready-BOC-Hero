import pages from "@/data/jobready-global-back-office.json"

export type BackOfficePage = (typeof pages)[number]

export const backOfficeDirectory = "/global/back-office"
export const backOfficePages = pages
export const flagshipBackOfficePages = pages.slice(0, 5)

export function backOfficePath(page: BackOfficePage) {
  return page.id <= 5 ? `/${page.slug}` : `${backOfficeDirectory}/${page.slug}`
}

export const backOfficeGroups = Array.from(new Set(pages.map(({ group }) => group)), (group) => ({
  group,
  pages: pages.filter((page) => page.group === group),
}))
