import type { Metadata } from "next"
import Link from "next/link"
import { ServiceDirectory } from "@/components/jobready/service-directory"
import { SiteShell } from "@/components/jobready/site-chrome"
import { featuredServices } from "@/lib/jobready-featured-services"

export const metadata: Metadata = {
  title: "Service Directory",
  description: "Browse JobReady services for business operations, payroll, staffing and technology.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return <SiteShell><main>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <h1>Service Directory</h1>
    </div></section>
    <section className="section" aria-label="JobReady services"><div className="wrap">
      <nav className="hero-actions" aria-label="Featured services">
        {featuredServices.map(({ slug, title }) => <Link className="button-secondary" key={slug} href={`/${slug}`}>{title}</Link>)}
      </nav>
      <ServiceDirectory />
    </div></section>
  </main></SiteShell>
}
