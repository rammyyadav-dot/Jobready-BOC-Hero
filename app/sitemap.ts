import type { MetadataRoute } from "next"
import { industries } from "@/lib/jobready-industries"
import { pages, siteUrl } from "@/lib/jobready-data"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...pages.map(({ slug }) => ({ url: `${siteUrl}/${slug}` })),
    ...industries.map(({ slug }) => ({ url: `${siteUrl}/industries/${slug}` })),
  ]
}
