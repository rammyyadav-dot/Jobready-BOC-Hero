import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ServiceLanding } from "@/components/jobready/service-landing"
import { getPage, getPillar, markets, pages, siteUrl, type MarketCode } from "@/lib/jobready-data"

type Props = { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return Object.keys(markets).flatMap((locale) => pages.map((page) => ({ locale, slug: page.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!(locale in markets)) return {}
  const page = getPage(slug)
  if (!page) return {}
  const market = markets[locale as MarketCode]
  const canonical = `${siteUrl}/markets/${locale}/${slug}`
  return {
    title: `${page.h1} | ${market.name} | JobReady`,
    description: `${page.tagline} Explore ${getPillar(page.number)} for ${market.name} teams with JobReady Business Outsourcing.`,
    keywords: [page.h1, getPillar(page.number), market.name, "JobReady Business Outsourcing"],
    alternates: {
      canonical,
      languages: {
        "x-default": `${siteUrl}/${slug}`,
        "en-IN": `${siteUrl}/markets/en-in/${slug}`,
        "en-GB": `${siteUrl}/markets/en-gb/${slug}`,
      },
    },
    openGraph: { type: "website", title: `${page.h1} | ${market.name}`, description: page.tagline, url: canonical },
  }
}

export default async function LocalizedServicePage({ params }: Props) {
  const { locale, slug } = await params
  if (!(locale in markets)) notFound()
  const page = getPage(slug)
  if (!page) notFound()
  return <ServiceLanding page={page} marketCode={locale as MarketCode} />
}
