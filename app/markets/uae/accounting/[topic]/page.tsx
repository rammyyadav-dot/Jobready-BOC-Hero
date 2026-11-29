import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowUpRight } from "lucide-react"
import { SiteShell } from "@/components/jobready/site-chrome"
import { siteUrl } from "@/lib/jobready-data"
import { uaeAccountingBase, uaeAccountingPages } from "@/lib/jobready-uae-accounting"

type Props = { params: Promise<{ topic: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return uaeAccountingPages.map(({ slug }) => ({ topic: slug }))
}

async function getTopic(params: Props["params"]) {
  const { topic } = await params
  const page = uaeAccountingPages.find(({ slug }) => slug === topic)
  if (!page) notFound()
  return page
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getTopic(params)
  const description = `${page.workflow}. Request a scoped AED quote from JobReady.`
  const canonical = `${uaeAccountingBase}/${page.slug}`
  return {
    title: { absolute: page.title },
    description,
    alternates: { canonical },
    openGraph: { type: "website", title: page.title, description, url: canonical },
    twitter: { card: "summary", title: page.title, description },
  }
}

export default async function AccountingTopic({ params }: Props) {
  const page = await getTopic(params)
  const quote = `mailto:Hello@jobreadybpo.com?subject=${encodeURIComponent(`AED quote: ${page.title}`)}`
  const chat = `https://wa.me/919172712982?text=${encodeURIComponent(`Hi JobReady, I’d like to discuss ${page.title} and request an AED quote.`)}`
  const related = uaeAccountingPages.filter((item) => item.group === page.group && item.slug !== page.slug).slice(0, 4)
  const legacyEsr = page.slug === "legacy-uae-economic-substance-records"
  const crumbs = [
    ["Home", siteUrl],
    ["UAE", `${siteUrl}/markets/uae`],
    ["Accounting", `${siteUrl}${uaeAccountingBase}`],
    [page.title, `${siteUrl}${uaeAccountingBase}/${page.slug}`],
  ]
  const schema = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })),
  }

  return <SiteShell><main>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/markets/uae">UAE</Link><Link href={uaeAccountingBase}>Accounting</Link><span aria-current="page">{page.title}</span></nav>
      <p className="eyebrow">{page.location} · {page.group}</p>
      <h1>{page.title}</h1>
      <p className="lead">{page.workflow}.</p>
      <div className="hero-actions">
        <a className="button-primary" href={quote}>Request an AED quote <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="button-secondary" href={chat}>Discuss on WhatsApp</a>
      </div>
    </div></section>
    <section className="page-content"><div className="wrap page-content-grid">
      <article className="content-main">
        <h2>What the handoff covers</h2>
        <p>Designed for {page.segment} in {page.location}. The first workflow to agree with your finance owner is the one described above. Define the reporting period, the source records and the person who approves exceptions before granting access.</p>
        <h2>What you receive</h2>
        <p>{page.output}. Your reviewer can use it to identify missing inputs, assign unresolved items and sign off the agreed work.</p>
        {legacyEsr && <p>The UAE Ministry of Finance removed economic substance reporting requirements for financial years ending after 31 December 2022. This page covers historical records and open prior-period requests. <a className="text-link" href="https://mof.gov.ae/en/news/ministry-of-finance-announces-amendment-to-cabinet-decision-on-economic-substance-requirements/">Read the Ministry of Finance announcement</a>.</p>}
        <h2>What to check in your pilot</h2>
        <p>{page.check}</p>
        <h2>How to start</h2>
        <ol className="capability-list">
          <li>Share a redacted example from one period and agree a sample of the expected output.</li>
          <li>Confirm transaction volumes, system access, turnaround and the approval owner.</li>
          <li>Review the pilot deliverable and open exceptions before deciding on recurring support.</li>
        </ol>
        <h2>Responsibilities and pricing</h2>
        <div className="faq-list">
          <details><summary>What stays with our authorised team?</summary><p>Your designated signatories and advisers retain responsibility for filings, audit opinions, statutory decisions, and approval of payments or adjustments. JobReady scopes preparation and administration with your team.</p></details>
          <details><summary>What should we share for an AED quote?</summary><p>Share the entity count, monthly record volume, accounting system, deadlines and required review steps. Include a redacted example of this deliverable: {page.output.toLowerCase()}.</p></details>
        </div>
      </article>
      <aside className="sidebar-card" aria-label="Related UAE accounting topics">
        <h2>Related UAE accounting topics</h2>
        <ul className="faq-list">{related.map(({ slug, title }) => <li key={slug}><Link href={`${uaeAccountingBase}/${slug}`}>{title}</Link></li>)}</ul>
        <Link className="text-link" href={uaeAccountingBase}>Browse all UAE accounting pages</Link>
      </aside>
    </div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
  </main></SiteShell>
}
