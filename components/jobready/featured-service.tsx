import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteShell } from "@/components/jobready/site-chrome"
import { siteUrl } from "@/lib/jobready-data"
import { featuredServices } from "@/lib/jobready-featured-services"

type Service = (typeof featuredServices)[number]

export function featuredMetadata(service: Service): Metadata {
  const canonical = `${siteUrl}/${service.slug}`
  return {
    title: { absolute: `${service.title} | JobReady` },
    description: service.description,
    alternates: { canonical },
    openGraph: { type: "website", url: canonical, title: service.title, description: service.description },
    twitter: { card: "summary", title: service.title, description: service.description },
  }
}

export function FeaturedService({ service }: { service: Service }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${siteUrl}/${service.slug}`,
    provider: { "@type": "Organization", name: "JobReady Business Outsourcing", url: siteUrl },
  }
  const subject = encodeURIComponent(service.title)

  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <div className="wrap page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/#service-directory">Services</Link></nav>
            <p className="eyebrow">{service.audience}</p>
            <h1>{service.title}</h1>
            <p className="lead"><strong>{service.outcome}</strong></p>
            <p className="lead">{service.description}</p>
            <div className="hero-actions">
              <a className="button-primary" href={`https://wa.me/919172712982?text=${encodeURIComponent(`I’d like to discuss ${service.title} with JobReady.`)}`}>Discuss on WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a className="button-secondary" href={`mailto:Hello@jobreadybpo.com?subject=${subject}`}>Email JobReady</a>
            </div>
          </div>
        </section>
        <section className="page-content">
          <div className="wrap page-content-grid">
            <article className="content-main">
              <h2>What your team can hand over</h2>
              <div className="related-grid">{service.deliverables.map(([title, detail]) => (
                <div className="related-card" key={title}><h3>{title}</h3><p>{detail}</p></div>
              ))}</div>
              <h2>How to get started</h2>
              <p>{service.handoff}</p>
              <h2>Common question</h2>
              <div className="faq-list"><details><summary>{service.question}</summary><p>{service.answer}</p></details></div>
            </article>
            <aside className="sidebar-card" aria-label="Related JobReady services">
              <h2>Related services</h2>
              <div className="faq-list">{featuredServices.filter(({ slug }) => slug !== service.slug).map(({ slug, title }) => (
                <p key={slug}><Link href={`/${slug}`}>{title}</Link></p>
              ))}</div>
            </aside>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      </main>
    </SiteShell>
  )
}
