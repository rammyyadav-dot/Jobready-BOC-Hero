import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight, CheckCircle2, MapPin, ShieldCheck, Sparkles } from "lucide-react"
import { SiteShell } from "@/components/jobready/site-chrome"
import { siteUrl } from "@/lib/jobready-data"
import {
  getRelatedUaePages,
  getUaeAccountingPage,
  uaeAccountingBase,
  uaeAccountingPages,
  type UaeAccountingPage,
} from "@/lib/jobready-uae-accounting"

type Props = { params: Promise<{ topic: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return uaeAccountingPages.map(({ slug }) => ({ topic: slug }))
}

async function resolveTopic(params: Props["params"]): Promise<UaeAccountingPage> {
  const { topic } = await params
  const page = getUaeAccountingPage(topic)
  if (!page) notFound()
  return page
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await resolveTopic(params)
  const canonical = `${uaeAccountingBase}/${page.slug}`
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    keywords: page.highIntentKeywords,
    alternates: { canonical, languages: { [page.hreflang]: canonical, "en-AE": canonical } },
    openGraph: {
      type: "website",
      title: page.metaTitle,
      description: page.metaDescription,
      url: canonical,
      siteName: "JobReady",
      locale: page.locale,
    },
    twitter: { card: "summary_large_image", title: page.metaTitle, description: page.metaDescription },
    robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
    other: {
      "geo.region": page.location === "UAE" ? "AE" : `AE-${emirateCode(page.location)}`,
      "geo.placename": page.location === "UAE" ? "United Arab Emirates" : page.location,
    },
  }
}

function emirateCode(location: string): string {
  const map: Record<string, string> = {
    "Dubai": "DU",
    "Abu Dhabi": "AZ",
    "Sharjah": "SH",
    "Ajman": "AJ",
    "Ras Al Khaimah": "RK",
    "Fujairah": "FU",
    "Umm Al Quwain": "UQ",
  }
  return map[location] ?? "AE"
}

export default async function AccountingTopic({ params }: Props) {
  const page = await resolveTopic(params)
  const canonical = `${siteUrl}${uaeAccountingBase}/${page.slug}`
  const quote = `mailto:Hello@jobreadybpo.com?subject=${encodeURIComponent(`AED quote: ${page.title}`)}`
  const chat = `https://wa.me/919172712982?text=${encodeURIComponent(`Hi JobReady, I'd like to discuss ${page.title} and request an AED quote.`)}`
  const related = getRelatedUaePages(page, 6)
  const legacyEsr = page.slug === "legacy-uae-economic-substance-records"
  const priceModelLabel = {
    monthly: "monthly retainer",
    project: "project engagement",
    fractional: "fractional engagement",
    secondment: "secondment",
  }[page.priceModel] ?? "engagement"

  const crumbs = [
    ["Home", siteUrl],
    ["UAE", `${siteUrl}/uae`],
    ["Accounting", `${siteUrl}${uaeAccountingBase}`],
    [page.title, canonical],
  ] as const

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], index) => ({
      "@type": "ListItem", position: index + 1, name, item,
    })),
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonical}#service`,
    serviceType: page.pillar,
    name: page.title,
    alternateName: page.primaryKeyword,
    description: page.metaDescription,
    url: canonical,
    inLanguage: page.locale,
    category: page.group,
    audience: { "@type": "BusinessAudience", audienceType: page.segment },
    areaServed: page.serviceArea.map((area) => ({ "@type": "AdministrativeArea", name: area })),
    provider: {
      "@type": page.localBusinessType,
      name: "JobReady",
      url: siteUrl,
      email: "Hello@jobreadybpo.com",
      telephone: "+91-9172712982",
      areaServed: "AE",
      currenciesAccepted: "AED",
      paymentAccepted: "Bank transfer, Credit card, Wire",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "AED",
      price: page.aedPriceFrom,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "AED",
        price: page.aedPriceFrom,
        valueAddedTaxIncluded: false,
        description: `Indicative starting price (${priceModelLabel}) — finalised after discovery.`,
      },
      availability: "https://schema.org/InStock",
      url: canonical,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${page.pillar} services in ${page.location}`,
      itemListElement: page.benefits.map((benefit, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: { "@type": "Service", name: benefit },
      })),
    },
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  }

  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: page.metaTitle,
    description: page.metaDescription,
    inLanguage: page.locale,
    about: { "@id": `${canonical}#service` },
    isPartOf: { "@type": "WebSite", name: "JobReady", url: siteUrl },
    breadcrumb: { "@id": `${canonical}#breadcrumb` },
    primaryImageOfPage: { "@type": "ImageObject", url: `${siteUrl}/og-image.png` },
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": page.localBusinessType,
    name: `JobReady — ${page.pillar}, ${page.location}`,
    url: canonical,
    areaServed: page.serviceArea,
    priceRange: `AED ${page.aedPriceFrom.toLocaleString("en-AE")}+`,
    address: { "@type": "PostalAddress", addressCountry: "AE", addressRegion: page.location === "UAE" ? "AE" : page.location },
  }

  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <div className="wrap page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <Link href="/uae">UAE</Link>
              <Link href={uaeAccountingBase}>Accounting</Link>
              <span aria-current="page">{page.title}</span>
            </nav>
            <p className="eyebrow">
              <MapPin size={14} aria-hidden="true" /> {page.location} · {page.pillar}
            </p>
            <h1>{page.heroHeadline}</h1>
            <p className="lead" lang={page.locale}>{page.subheadline}</p>
            <ul className="hero-meta" aria-label="At a glance">
              <li><Sparkles size={14} aria-hidden="true" /> {page.segment}</li>
              <li><ShieldCheck size={14} aria-hidden="true" /> {page.pillar}</li>
              <li>From AED {page.aedPriceFrom.toLocaleString("en-AE")} · {priceModelLabel}</li>
            </ul>
            <div className="hero-actions">
              <a className="button-primary" href={quote}>
                Request an AED quote <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="button-secondary" href={chat}>Discuss on WhatsApp</a>
            </div>
          </div>
        </section>

        <section className="page-content">
          <div className="wrap page-content-grid">
            <article className="content-main">
              <h2>Why {page.location === "UAE" ? "UAE businesses" : `${page.location} businesses`} choose JobReady</h2>
              <ul className="capability-list">
                {page.benefits.map((benefit) => (
                  <li key={benefit}>
                    <CheckCircle2 size={16} aria-hidden="true" style={{ marginRight: 8, verticalAlign: "middle" }} />
                    {benefit}
                  </li>
                ))}
              </ul>

              <h2>What the handoff covers</h2>
              <p>
                Designed for {page.segment} in {page.location}. The first workflow to agree with your finance owner
                is <strong>{page.workflow.toLowerCase()}</strong>. Define the reporting period, source records and
                approval owner before granting system access.
              </p>

              <h2>What you receive</h2>
              <p>
                {page.output}. Your reviewer uses it to identify missing inputs, assign unresolved items and sign off
                the agreed work. Primary keyword coverage: <em>{page.primaryKeyword}</em>.
              </p>

              {legacyEsr && (
                <p>
                  The UAE Ministry of Finance removed economic substance reporting requirements for financial years
                  ending after 31 December 2022. This page covers historical records and open prior-period requests.{" "}
                  <a className="text-link" href="https://mof.gov.ae/en/news/ministry-of-finance-announces-amendment-to-cabinet-decision-on-economic-substance-requirements/">
                    Read the Ministry of Finance announcement
                  </a>.
                </p>
              )}

              <h2>What to check in your pilot</h2>
              <p>{page.check}</p>

              <h2>How to start</h2>
              <ol className="capability-list">
                <li>Share a redacted example from one period and agree a sample of the expected output.</li>
                <li>Confirm transaction volumes, system access, turnaround and the approval owner.</li>
                <li>Review the pilot deliverable and open exceptions before deciding on recurring support.</li>
              </ol>

              <h2>Frequently asked questions</h2>
              <div className="faq-list">
                {page.faqs.map((faq) => (
                  <details key={faq.q}>
                    <summary>{faq.q}</summary>
                    <p>{faq.a}</p>
                  </details>
                ))}
              </div>

              <h2>Related high-intent keywords we cover</h2>
              <ul className="tag-cloud" aria-label="Related search terms">
                {page.highIntentKeywords.map((kw) => (
                  <li key={kw}><span className="tag">{kw}</span></li>
                ))}
              </ul>

              <h2>Responsibilities and pricing</h2>
              <div className="faq-list">
                <details>
                  <summary>What stays with our authorised team?</summary>
                  <p>
                    Your designated signatories and advisers retain responsibility for filings, audit opinions,
                    statutory decisions and approval of payments or adjustments. JobReady scopes preparation and
                    administration with your team.
                  </p>
                </details>
                <details>
                  <summary>What should we share for an AED quote?</summary>
                  <p>
                    Share the entity count, monthly record volume, accounting system, deadlines and required review
                    steps. Include a redacted example of this deliverable: {page.output.toLowerCase()}.
                  </p>
                </details>
                <details>
                  <summary>How is pricing structured?</summary>
                  <p>
                    Indicative pricing starts from AED {page.aedPriceFrom.toLocaleString("en-AE")} on a {priceModelLabel} basis.
                    Fixed-fee monthly, hourly and on-demand pricing options are available after the discovery call.
                  </p>
                </details>
              </div>
            </article>

            <aside className="sidebar-card" aria-label="Related UAE accounting topics">
              <h2>Service area</h2>
              <ul className="faq-list">
                {page.serviceArea.map((area) => (<li key={area}>{area}</li>))}
              </ul>
              <h2>Related {page.pillar.toLowerCase()} topics</h2>
              <ul className="faq-list">
                {related.map(({ slug, title }) => (
                  <li key={slug}>
                    <Link href={`${uaeAccountingBase}/${slug}`}>{title}</Link>
                  </li>
                ))}
              </ul>
              <Link className="text-link" href={uaeAccountingBase}>Browse all UAE accounting pages</Link>
            </aside>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              { ...breadcrumbSchema, "@id": `${canonical}#breadcrumb` },
              serviceSchema,
              faqSchema,
              webpageSchema,
              localBusinessSchema,
            ]).replace(/</g, "\\u003c"),
          }}
        />
      </main>
    </SiteShell>
  )
}
