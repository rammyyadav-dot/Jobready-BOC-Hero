import type { Metadata } from "next"
import Link from "next/link"
import { SiteShell } from "@/components/jobready/site-chrome"
import { backOfficeDirectory, backOfficeGroups, backOfficePath } from "@/lib/jobready-global-back-office"

const title = "Global Back-Office Outsourcing Solutions"
const description = "Explore JobReady’s India-based back-office support by workflow, industry, market and operating model."

export const metadata: Metadata = {
  title: { absolute: `${title} | JobReady` },
  description,
  alternates: { canonical: backOfficeDirectory },
  openGraph: { title, description, url: backOfficeDirectory },
}

export default function Directory() {
  return <SiteShell><main>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/global">Global</Link><span aria-current="page">Back-Office Solutions</span></nav>
      <h1>{title}</h1><p className="lead">{description}</p>
      <nav className="hero-actions" aria-label="Solution categories">{backOfficeGroups.map(({ group }, index) => <a className="button-secondary" href={`#solutions-${index}`} key={group}>{group}</a>)}</nav>
    </div></section>
    <div className="wrap">{backOfficeGroups.map(({ group, pages }, index) => (
      <section className="section" id={`solutions-${index}`} key={group} style={{ scrollMarginTop: 140 }}>
        <div className="section-heading"><h2>{group}</h2></div>
        <ul className="service-grid">{pages.map((page) => <li key={page.slug}><Link className="related-card" href={backOfficePath(page)}><span>{page.area}</span><strong>{page.title}</strong></Link></li>)}</ul>
      </section>
    ))}</div>
  </main></SiteShell>
}
