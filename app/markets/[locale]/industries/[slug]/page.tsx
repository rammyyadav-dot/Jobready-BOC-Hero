import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { IndustryLanding } from "@/components/jobready/industry-landing"
import { getIndustry, industries } from "@/lib/jobready-industries"
import { markets, siteUrl, type MarketCode } from "@/lib/jobready-data"

type Props = { params: Promise<{ locale: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(markets).flatMap((locale) => industries.map((industry) => ({ locale, slug: industry.slug })))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!Object.hasOwn(markets, locale)) return {}
  const industry = getIndustry(slug)
  if (!industry) return {}
  const market = markets[locale as MarketCode]
  const canonical = `${siteUrl}/markets/${locale}/industries/${industry.slug}`
  return {
    title: `${industry.name} Operations | ${market.name}`,
    description: `${industry.description} Explore an engagement shaped for ${market.name} teams.`,
    keywords: [...industry.keywords.slice(0, 5), industry.name, market.name],
    robots: { index: false, follow: true },
    alternates: {
      canonical,
    },
    openGraph: { type: "website", title: `${industry.name} | ${market.name} | JobReady`, description: industry.description, url: canonical },
  }
}

export default async function LocalizedIndustryPage({ params }: Props) {
  const { locale, slug } = await params
  if (!Object.hasOwn(markets, locale)) notFound()
  const industry = getIndustry(slug)
  if (!industry) notFound()
  return <IndustryLanding industry={industry} marketCode={locale as MarketCode} />
}
