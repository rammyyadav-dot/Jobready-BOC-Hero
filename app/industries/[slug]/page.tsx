import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { IndustryLanding } from "@/components/jobready/industry-landing"
import { getIndustry, industries } from "@/lib/jobready-industries"
import { siteUrl } from "@/lib/jobready-data"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const industry = getIndustry(slug)
  if (!industry) return {}
  return {
    title: `${industry.name} Outsourcing & Operations Support`,
    description: industry.description,
    keywords: [...industry.keywords.slice(0, 5), industry.name, "JobReady Business Outsourcing"],
    alternates: {
      canonical: `${siteUrl}/industries/${industry.slug}`,
      languages: {
        "x-default": `${siteUrl}/industries/${industry.slug}`,
        "en-IN": `${siteUrl}/markets/en-in/industries/${industry.slug}`,
        "en-GB": `${siteUrl}/markets/en-gb/industries/${industry.slug}`, 
      },
    },
    openGraph: { type: "website", title: `${industry.name} Outsourcing | JobReady`, description: industry.description, url: `${siteUrl}/industries/${industry.slug}` },
  }
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params
  const industry = getIndustry(slug)
  if (!industry) notFound()
  return <IndustryLanding industry={industry} />
}
