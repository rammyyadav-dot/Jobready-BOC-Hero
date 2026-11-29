import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ClipboardList, ListChecks, Users } from "lucide-react"
import { CuratedDirectory, Discovery, RoiCalculator, Verticals } from "@/components/jobready/home-interactions"
import { SiteShell } from "@/components/jobready/site-chrome"
import { countryHubs } from "@/lib/jobready-country-hubs"
import { featuredServices } from "@/lib/jobready-featured-services"
import { getPillar, pages } from "@/lib/jobready-data"
import { regionalAlternates } from "@/lib/jobready-regions"
import { uaeAccountingBase, uaeAccountingPages } from "@/lib/jobready-uae-accounting"

const title = "Enterprise Accounting & Back-Office Teams | JobReady"
const description = "Build an India-based team for accounting support, travel operations, recruitment and back-office workflows with clear handoffs and approval ownership."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/global", languages: regionalAlternates },
  openGraph: { type: "website", title, description, url: "/global" },
  twitter: { card: "summary", title, description },
}

const featuredSlugs = new Set(featuredServices.map(({ slug }) => slug))
const directoryEntries = [
  ...featuredServices.map(({ slug, title, description }) => ({ href: `/${slug}`, title, description, category: slug.startsWith("payroll") ? "Bookkeeping & Payroll" : "Industry Specific" })),
  ...uaeAccountingPages.map(({ slug, title, workflow, group }) => ({
    href: `${uaeAccountingBase}/${slug}`, title, description: workflow,
    category: slug.includes("virtual-cfo") ? "Fractional CFO" : /tax|audit|vat/.test(slug) ? "UAE Tax & Audit" : /bookkeep|payroll/.test(slug) || group === "Finance operations" ? "Bookkeeping & Payroll" : "Industry Specific",
  })),
  ...pages.filter(({ slug }) => !featuredSlugs.has(slug)).map(({ slug, h1, tagline, number }) => ({
    href: `/${slug}`, title: h1, description: tagline, category: getPillar(number) === "Global payroll & workforce" ? "Bookkeeping & Payroll" : "Industry Specific",
  })),
]

export default function HomePage() {
  return <SiteShell><main className="jr-home">
    <section className="jr-band">
      <div className="wrap jr-split">
        <div>
          <h1>Enterprise accounting, tax support &amp; back-office teams</h1>
          <p className="jr-lead">Build a dedicated India-based team for your UAE, UK or US operations. Agree the work, approval owners and reporting before you launch.</p>
          <div className="hero-actions"><Discovery /><Link className="button-secondary" href="#pricing">Calculate Your Savings</Link></div>
          <ul className="jr-proof"><li>Dedicated teams</li><li>Documented handoffs</li><li>Clear approvals</li></ul>
        </div>
        <div className="jr-dashboard" aria-label="Example finance operations dashboard">
          <div className="jr-dashboard-head"><strong>Finance operations</strong><span>Example dashboard</span></div>
          <dl>{[
            { title: "Monthly P&L", detail: "Close pack", status: "Ready for review", Icon: ClipboardList },
            { title: "UAE VAT & corporate tax", detail: "Supporting records", status: "Adviser review", Icon: ListChecks },
            { title: "Dedicated operations team", detail: "Queue ownership", status: "Owners assigned", Icon: Users },
          ].map(({ title: label, detail, status, Icon }) => <div key={label}><dt><Icon size={20} aria-hidden="true" /><span><strong>{label}</strong><small>{detail}</small></span></dt><dd>{status}</dd></div>)}</dl>
          <Link className="text-link" href="/uae">Explore UAE operations <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section className="jr-trust" aria-label="Accounting tools and operating scope">
      <div className="wrap jr-trust-row">
        <strong>Tools and workflows we can scope</strong>
        <ul><li>Zoho Books</li><li>Xero</li><li>QuickBooks</li><li>UAE tax record preparation</li><li>Access and approval controls</li></ul>
      </div>
    </section>

    <section className="jr-band" id="services">
      <div className="wrap" id="people-platform">
        <h2>JobReady is your all-in-one Global People Platform</h2>
        <Verticals />
        <nav className="jr-regional-links" id="global-coverage" aria-label="Regional services">
          {countryHubs.map(({ slug, name }) => <Link key={slug} href={`/${slug}`}>{name}<ArrowRight size={14} aria-hidden="true" /></Link>)}
        </nav>
        <div className="jr-quick-links" id="industries"><Link className="text-link" href="/services">Browse industry services <ArrowRight size={14} aria-hidden="true" /></Link><Link className="text-link" id="india-workforce" href="/india">Build your India team <ArrowRight size={14} aria-hidden="true" /></Link></div>
      </div>
    </section>

    <section className="jr-band jr-tinted" id="pricing"><div className="wrap">
      <h2>Compare your annual operating costs</h2>
      <p className="jr-lead">Model the same team size in-house and with JobReady.</p>
      <RoiCalculator />
    </div></section>

    <section className="jr-band" id="service-directory"><div className="wrap">
      <h2>Find the right service</h2>
      <CuratedDirectory entries={directoryEntries} />
    </div></section>

    <section className="jr-band jr-executive" aria-labelledby="executive-title"><div className="wrap">
      <h2 id="executive-title">Agree the scope before your team starts</h2>
      <div className="jr-commitments">
        {[["Launch plan", "Confirm staffing, access and start dates."], ["Backlog handover", "Agree the queue, review checkpoints and acceptance criteria."], ["Named point of contact", "Agree who reports progress and handles escalations."]].map(([label, detail]) => <div key={label}><CheckCircle2 size={20} aria-hidden="true" /><h3>{label}</h3><p>{detail}</p></div>)}
      </div>
      <a className="button-primary" href="mailto:Hello@jobreadybpo.com?subject=JobReady%20custom%20pricing">Get Custom Pricing <ArrowRight size={17} aria-hidden="true" /></a>
    </div></section>
  </main></SiteShell>
}
