import type { MetadataRoute } from "next"
import { industries } from "@/lib/jobready-industries"
import { pages, siteUrl } from "@/lib/jobready-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1, alternates: { languages: { "x-default": siteUrl, en: siteUrl } } },
    { url: `${siteUrl}/seo-keywords`, changeFrequency: "monthly", priority: 0.65 },
  ]
  for (const page of pages) {
    entries.push({
      url: `${siteUrl}/${page.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { languages: { "x-default": `${siteUrl}/${page.slug}`, "en-IN": `${siteUrl}/markets/en-in/${page.slug}`, "en-GB": `${siteUrl}/markets/en-gb/${page.slug}` } },
    })
    for (const locale of ["en-in", "en-gb"]) {
      entries.push({
        url: `${siteUrl}/markets/${locale}/${page.slug}`,
        changeFrequency: "monthly",
        priority: 0.65,
        alternates: { languages: { "x-default": `${siteUrl}/${page.slug}`, "en-IN": `${siteUrl}/markets/en-in/${page.slug}`, "en-GB": `${siteUrl}/markets/en-gb/${page.slug}` } },
      })
    }
  }
  for (const industry of industries) {
    entries.push({
      url: `${siteUrl}/industries/${industry.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { languages: { "x-default": `${siteUrl}/industries/${industry.slug}`, "en-IN": `${siteUrl}/markets/en-in/industries/${industry.slug}`, "en-GB": `${siteUrl}/markets/en-gb/industries/${industry.slug}` } },
    })
    for (const locale of ["en-in", "en-gb"]) {
      entries.push({
        url: `${siteUrl}/markets/${locale}/industries/${industry.slug}`,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: { languages: { "x-default": `${siteUrl}/industries/${industry.slug}`, "en-IN": `${siteUrl}/markets/en-in/industries/${industry.slug}`, "en-GB": `${siteUrl}/markets/en-gb/industries/${industry.slug}` } },
      })
    }
  }
  return entries
}
