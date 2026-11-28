import { featuredServices } from "@/lib/jobready-featured-services"
import type { MetadataRoute } from "next"
import { industries } from "@/lib/jobready-industries"
import { pages, siteUrl } from "@/lib/jobready-data"

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceSlugs = new Set([...pages.map(({ slug }) => slug), ...featuredServices.map(({ slug }) => slug)])
  return [
    { url: siteUrl },
    ...Array.from(serviceSlugs, (slug) => ({ url: `${siteUrl}/${slug}` })),
    ...industries.map(({ slug }) => ({ url: `${siteUrl}/industries/${slug}` })),
  ]
}
