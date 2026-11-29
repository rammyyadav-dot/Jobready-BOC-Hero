import { backOfficeDirectory, backOfficePages, backOfficePath } from "@/lib/jobready-global-back-office"
import { uaeAccountingBase, uaeAccountingPages } from "@/lib/jobready-uae-accounting"
import { countryHubs } from "@/lib/jobready-country-hubs"
import { featuredServices } from "@/lib/jobready-featured-services"
import type { MetadataRoute } from "next"
import { industries } from "@/lib/jobready-industries"
import { pages, siteUrl } from "@/lib/jobready-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceSlugs = new Set([...pages.map(({ slug }) => slug), ...featuredServices.map(({ slug }) => slug)])
  return [
    { url: `${siteUrl}/global` },
    { url: `${siteUrl}/services` },
    { url: siteUrl + backOfficeDirectory },
    ...backOfficePages.map((page) => ({ url: siteUrl + backOfficePath(page) })),
    { url: `${siteUrl}${uaeAccountingBase}` },
    ...uaeAccountingPages.map(({ slug }) => ({ url: `${siteUrl}${uaeAccountingBase}/${slug}` })),
    ...countryHubs.map(({ slug }) => ({ url: `${siteUrl}/${slug}` })),
    ...Array.from(serviceSlugs, (slug) => ({ url: `${siteUrl}/${slug}` })),
    ...industries.map(({ slug }) => ({ url: `${siteUrl}/industries/${slug}` })),
  ]
}
