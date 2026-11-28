import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ServiceLanding } from "@/components/jobready/service-landing"
import { getPage, getPillar, pages, siteUrl } from "@/lib/jobready-data"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return pages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = getPage(slug)
  if (!page) return {}
  const pageTitle = page.title.replace(/\s*(?:\||–|-)\s*JobReady(?:\s+[A-Za-z]+)?\s*$/i, "").trim()
  return {
    title: pageTitle,
    description: `${page.tagline} JobReady Business Outsourcing scopes ${getPillar(page.number)} around your workflows and service requirements.`,
    keywords: [page.h1, page.title, getPillar(page.number), "JobReady Business Outsourcing"],
    alternates: {
      canonical: `${siteUrl}/${page.slug}`,
      languages: {
        "x-default": `${siteUrl}/${page.slug}`,
        "en-IN": `${siteUrl}/markets/en-in/${page.slug}`,
        "en-GB": `${siteUrl}/markets/en-gb/${page.slug}`, 
      },
    },
    openGraph: { type: "website", title: pageTitle, description: page.tagline, url: `${siteUrl}/${page.slug}` },
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const page = getPage(slug)
  if (!page) notFound()
  return <ServiceLanding page={page} />
}
