import type { Metadata } from "next"
import Link from "next/link"
import { SiteShell } from "@/components/jobready/site-chrome"
import { uaeAccountingBase, uaeAccountingGroups } from "@/lib/jobready-uae-accounting"

const title = "UAE Accounting Outsourcing & Bookkeeping"
const description = "Explore UAE accounting support by workflow, industry, free zone and emirate. Scope bookkeeping, finance operations and adviser handoffs with JobReady."

export const metadata: Metadata = {
  title: { absolute: `${title} | JobReady` },
  description,
  alternates: { canonical: uaeAccountingBase },
  openGraph: { title, description, url: uaeAccountingBase },
  twitter: { card: "summary", title, description },
}

export default function AccountingDirectory() {
  return <SiteShell><main>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><Link href="/markets/uae">UAE</Link><span aria-current="page">Accounting</span></nav>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      <div className="hero-actions"><a className="button-primary" href="mailto:Hello@jobreadybpo.com?subject=UAE%20accounting%20support%20quote%20in%20AED">Request an AED quote</a></div>
    </div></section>
    <section className="page-content"><div className="wrap">
      <nav className="hero-actions" aria-label="Accounting categories">
        {uaeAccountingGroups.map(({ group }, index) => <a className="button-secondary" key={group} href={`#accounting-${index}`}>{group}</a>)}
      </nav>
      {uaeAccountingGroups.map(({ group, pages }, index) => <section className="section" key={group} id={`accounting-${index}`} style={{ scrollMarginTop: 140 }}>
        <div className="section-heading"><h2>{group}</h2></div>
        <ul className="service-grid">
          {pages.map(({ slug, title: label, location, workflow }) => <li key={slug}><Link className="related-card" href={`${uaeAccountingBase}/${slug}`}><span>{location}</span><strong>{label}</strong><p>{workflow}.</p></Link></li>)}
        </ul>
      </section>)}
    </div></section>
  </main></SiteShell>
}
