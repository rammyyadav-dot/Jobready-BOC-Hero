import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteShell } from "@/components/jobready/site-chrome"
import { siteUrl } from "@/lib/jobready-data"
import {
  UAE_EMIRATES,
  UAE_FREE_ZONES,
  UAE_SOURCE_MARKETS,
  uaeAccountingBase,
  uaeAccountingHighIntentPillars,
  uaeAccountingPages,
  uaeAccountingPillars,
  uaeSourceMarketPages,
} from "@/lib/jobready-uae-accounting"

const title = "UAE Accounting Outsourcing, Corporate Tax & Virtual CFO"
const description =
  "100 job-ready SEO pages for outsourced accounting, bookkeeping, VAT return filing, corporate tax, virtual CFO and IFRS compliance across Dubai, Abu Dhabi, Sharjah, Ajman, RAK, Fujairah and UAQ — covering DMCC, DIFC, ADGM, JAFZA, Meydan and every major UAE free zone."

export const metadata: Metadata = {
  title: { absolute: `${title} | JobReady` },
  description,
  keywords: [
    "outsourced accounting services dubai",
    "accounting outsourcing dubai uae",
    "corporate tax accounting services dubai",
    "vat return filing services dubai",
    "virtual cfo services dubai",
    "bookkeeping services sharjah",
    "outsourced accounting abu dhabi",
    "adgm accounting support abu dhabi",
    "dmcc accounting bookkeeping",
    "difc financial reporting",
    "ifrs bookkeeping uae",
    "job-ready accountants uae",
  ],
  alternates: { canonical: uaeAccountingBase },
  openGraph: { title, description, url: uaeAccountingBase, siteName: "JobReady", type: "website" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  other: { "geo.region": "AE", "geo.placename": "United Arab Emirates" },
}

export default function AccountingDirectory() {
  const canonical = `${siteUrl}${uaeAccountingBase}`

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonical}#collection`,
    url: canonical,
    name: title,
    description,
    inLanguage: "en-AE",
    isPartOf: { "@type": "WebSite", name: "JobReady", url: siteUrl },
    hasPart: uaeAccountingPages.map((page) => ({
      "@type": "Service",
      name: page.title,
      url: `${canonical}/${page.slug}`,
      serviceType: page.pillar,
      areaServed: page.location,
    })),
  }

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${canonical}#itemlist`,
    numberOfItems: uaeAccountingPages.length,
    itemListElement: uaeAccountingPages.map((page, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${canonical}/${page.slug}`,
      name: page.title,
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "UAE", item: `${siteUrl}/uae` },
      { "@type": "ListItem", position: 3, name: "Accounting", item: canonical },
    ],
  }

  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <div className="wrap page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <Link href="/uae">UAE</Link>
              <span aria-current="page">Accounting</span>
            </nav>
            <p className="eyebrow">Job-Ready Accounting · UAE</p>
            <h1>{title}</h1>
            <p className="lead">
              Enterprise-grade outsourced accounting, bookkeeping, VAT return filing, corporate tax, IFRS compliance
              and virtual CFO services across every emirate and free zone. One hundred SEO-tuned engagement pages,
              one AED quote request.
            </p>
            <ul className="hero-meta" aria-label="Headline keyword pillars">
              {uaeAccountingHighIntentPillars.map(({ label, anchor }) => (
                <li key={label}><a href={`#${anchor}`}>{label}</a></li>
              ))}
            </ul>
            <div className="hero-actions">
              <a
                className="button-primary"
                href="mailto:Hello@jobreadybpo.com?subject=UAE%20accounting%20support%20quote%20in%20AED"
              >
                Request an AED quote <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="button-secondary" href="https://wa.me/919172712982">Chat on WhatsApp</a>
            </div>
          </div>
        </section>

        <section className="page-content">
          <div className="wrap">
            <div className="section-heading">
              <h2>Source-market expatriate desks</h2>
              <p>Dedicated bilingual engagement pods for British, Indian, US / MNC, French, DACH, Chinese, Russian and Japanese founders in the UAE.</p>
            </div>
            <div className="market-grid" aria-label="Source market desks">
              {UAE_SOURCE_MARKETS.map(({ label, blurb, locale, slugMatch }) => {
                const match = uaeSourceMarketPages.find((p) => p.slug.includes(slugMatch)) ??
                  uaeAccountingPages.find((p) => p.slug.includes(slugMatch))
                return (
                  <div className="market-chip" key={label}>
                    <strong>{label}</strong>
                    <span lang={locale}>{blurb}</span>
                    {match && (
                      <div style={{ marginTop: 10 }}>
                        <Link className="text-link" href={`${uaeAccountingBase}/${match.slug}`}>
                          Open desk <ArrowUpRight size={12} aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="section-heading">
              <h2>Coverage by emirate</h2>
              <p>Mainland, free zone and offshore coverage across the UAE — field-ready pods in Dubai and Abu Dhabi, plus the northern emirates.</p>
            </div>
            <div className="emirate-grid" aria-label="Emirate coverage">
              {UAE_EMIRATES.map(({ name, summary }) => (
                <div className="emirate-card" key={name}>
                  <strong>{name}</strong>
                  <p>{summary}</p>
                </div>
              ))}
            </div>

            <ul className="zone-chips" aria-label="Free zones covered">
              {UAE_FREE_ZONES.map((zone) => (<li key={zone}>{zone}</li>))}
            </ul>

            <div className="section-heading">
              <h2>100 SEO-tuned engagement pages by pillar</h2>
              <p>Every page maps to a priced AED engagement, with Service / FAQ / LocalBusiness schema and segment-aware copy.</p>
            </div>

            {uaeAccountingPillars.map(({ pillar, pages }) => {
              const anchor = `pillar-${pillar.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
              return (
                <section className="section" key={pillar} id={anchor} style={{ scrollMarginTop: 140, marginBottom: 56 }}>
                  <div className="section-heading" style={{ marginBottom: 20 }}>
                    <h2 style={{ fontSize: 28 }}>{pillar}</h2>
                    <p>{pages.length} engagement pages · priced in AED · segment-aware delivery.</p>
                  </div>
                  <ul className="service-grid">
                    {pages.map(({ slug, title: label, location, tagline }) => (
                      <li key={slug}>
                        <Link className="related-card" href={`${uaeAccountingBase}/${slug}`}>
                          <span>{location}</span>
                          <strong>{label}</strong>
                          <p>{tagline}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([collectionSchema, itemListSchema, breadcrumbSchema]).replace(/</g, "\\u003c"),
          }}
        />
      </main>
    </SiteShell>
  )
}
