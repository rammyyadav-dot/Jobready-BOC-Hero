import type { Metadata } from "next"
import Link from "next/link"
import { SiteShell } from "@/components/jobready/site-chrome"
import { featuredServices } from "@/lib/jobready-featured-services"
import { industries } from "@/lib/jobready-industries"
import { pages, getPillar } from "@/lib/jobready-data"

export const metadata: Metadata = {
  title: "Service Directory",
  description: "Explore JobReady’s accounting, payroll, travel operations, recruitment and back-office services.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  const names = new Set(pages.map(({ number }) => getPillar(number)))
  const featured = new Set(featuredServices.map(({ slug }) => slug))
  return <SiteShell><main>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <h1>JobReady service directory</h1>
      <p className="lead">Find support by workflow or industry.</p>
      <Link className="button-primary" href="/markets/uae/accounting">Explore UAE accounting services</Link>
    </div></section>
    <section className="section"><div className="wrap service-grid">
      <section className="service-card"><h2>Featured services</h2><ul className="faq-list">{featuredServices.map(({ slug, title }) => <li key={slug}><Link href={`/${slug}`}>{title}</Link></li>)}</ul></section>
      {Array.from(names, (name) => <section className="service-card" key={name}><h2>{name}</h2><ul className="faq-list">{pages.filter(({ number, slug }) => getPillar(number) === name && !featured.has(slug)).map(({ slug, h1 }) => <li key={slug}><Link href={`/${slug}`}>{h1}</Link></li>)}</ul></section>)}
      <section className="service-card"><h2>Industries</h2><ul className="faq-list">{industries.map(({ slug, name }) => <li key={slug}><Link href={`/industries/${slug}`}>{name}</Link></li>)}</ul></section>
    </div></section>
  </main></SiteShell>
}
