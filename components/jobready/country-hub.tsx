import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { SiteShell } from "@/components/jobready/site-chrome"
import { countryHubs } from "@/lib/jobready-country-hubs"
import { siteUrl } from "@/lib/jobready-data"

import { regionalAlternates, regionalPhone } from "@/lib/jobready-regions"

type Hub = (typeof countryHubs)[number]

export function countryMetadata(hub: Hub): Metadata {
  const canonical = `${siteUrl}/${hub.slug}`
  const title = `${hub.title} | JobReady`
  return {
    title: { absolute: title },
    description: hub.description,
    alternates: { canonical, languages: regionalAlternates },
    openGraph: { type: "website", url: canonical, title, description: hub.description },
    twitter: { card: "summary", title, description: hub.description },
  }
}

export function CountryHub({ hub }: { hub: Hub }) {
  const phone = regionalPhone(hub.slug)
  const subject = encodeURIComponent(`JobReady enquiry for ${hub.name} (${hub.currency})`)
  const quote = `mailto:Hello@jobreadybpo.com?subject=${subject}`
  const whatsapp = `https://wa.me/919172712982?text=${encodeURIComponent(`Hi JobReady, I'd like to discuss outsourcing for ${hub.name} and request a quote in ${hub.currency}.`)}`

  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <div className="wrap page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/global#global-coverage">Global Coverage</Link><span aria-current="page">{hub.name}</span></nav>
            <p className="eyebrow">{hub.name} · Quotes in {hub.currency}</p>
            <h1>{hub.headline}</h1>
            <p className="lead">{hub.description}</p>
            <div className="hero-actions">
              <a className="button-primary" href={whatsapp}>Discuss your workflow <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a className="button-secondary" id="regional-quote" style={{ scrollMarginTop: 140 }} href={quote}>Request a {hub.currency} quote</a>
              {phone && <a className="button-secondary" href={`tel:${phone}`}>Call {phone}</a>}
            </div>
          </div>
        </section>
        <section className="page-content">
          <div className="wrap page-content-grid">
            <article className="content-main">
              <h2>How JobReady supports {hub.name} clients</h2>
              <p>{hub.intro}</p>
              <h2>Workflows you can outsource</h2>
              <ul className="related-grid">
                {hub.services.map(([title, detail, href]) => (
                  <li key={href}><Link className="related-card" href={href}><h3>{title}</h3><p>{detail}</p><span>Explore service <ArrowRight size={14} aria-hidden="true" /></span></Link></li>
                ))}
              </ul>
              <h2>Start with a focused pilot</h2>
              <p>{hub.pilot}</p>
              <p><strong>What to track:</strong> {hub.measure}</p>
              <h2>Frequently asked questions</h2>
              <div className="faq-list">
                <details><summary>{hub.faq[0]}</summary><p>{hub.faq[1]}</p></details>
                <details><summary>What should we include in our quote request?</summary><p>Share the workflow, volume, working hours, tools and approval owners. JobReady will use those details to scope the team and quote in {hub.currency}.</p></details>
              </div>
            </article>
            <aside className="sidebar-card" aria-label="Delivery and other markets">
              <h2>Delivery from India</h2>
              <p>Our delivery teams in Bangalore, Delhi, Patna, India support agreed working hours, workflows and escalation paths.</p>
              {hub.slug === "uae" && <Link className="button-secondary" href="/markets/uae/accounting">Explore UAE accounting services</Link>}
              <h2>Explore other markets</h2>
              <ul className="faq-list">
                {countryHubs.filter(({ slug }) => slug !== hub.slug).map(({ slug, name, currency }) => <li key={slug}><Link href={`/${slug}`}>{name} · {currency}</Link></li>)}
              </ul>
            </aside>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
