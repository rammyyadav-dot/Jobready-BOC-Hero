import { BackOfficeLanding, backOfficeMetadata } from "@/components/jobready/back-office-landing"
import { flagshipBackOfficePages } from "@/lib/jobready-global-back-office"
import { CountryHub, countryMetadata } from "@/components/jobready/country-hub"
import { countryHubs } from "@/lib/jobready-country-hubs"
import { FeaturedService, featuredMetadata } from "@/components/jobready/featured-service"
import { featuredServices, getFeaturedService } from "@/lib/jobready-featured-services"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ServiceLanding } from "@/components/jobready/service-landing"
import { getPage, getPillar, pages, siteUrl } from "@/lib/jobready-data"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  const slugs = new Set([...pages.map(({ slug }) => slug), ...featuredServices.map(({ slug }) => slug), ...countryHubs.map(({ slug }) => slug), ...flagshipBackOfficePages.map(({ slug }) => slug)])
  return Array.from(slugs, (slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const hub = countryHubs.find((item) => item.slug === slug)
  if (hub) return countryMetadata(hub)
  const flagship = flagshipBackOfficePages.find((page) => page.slug === slug)
  if (flagship) return backOfficeMetadata(flagship)
  const featured = getFeaturedService(slug)
  if (featured) return featuredMetadata(featured)
  const page = getPage(slug)
  if (!page) return {}
  const pageTitle = page.title.replace(/\s*(?:\||–|-)\s*JobReady(?:\s+[A-Za-z]+)?\s*$/i, "").trim()
  return {
    title: { absolute: pageTitle },
    description: `${page.tagline} JobReady Business Outsourcing scopes ${getPillar(page.number)} around your workflows and service requirements.`,
    keywords: [page.h1, page.title, getPillar(page.number), "JobReady Business Outsourcing"],
    alternates: {
      canonical: `${siteUrl}/${page.slug}`,
    },
    openGraph: { type: "website", title: pageTitle, description: page.tagline, url: `${siteUrl}/${page.slug}` },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const hub = countryHubs.find((item) => item.slug === slug)
  if (hub) return <CountryHub hub={hub} />
  const flagship = flagshipBackOfficePages.find((page) => page.slug === slug)
  if (flagship) return <BackOfficeLanding page={flagship} />
  const featured = getFeaturedService(slug)
  if (featured) return <FeaturedService service={featured} />
  const page = getPage(slug)
  if (!page) notFound()
  return <ServiceLanding page={page} />
}
