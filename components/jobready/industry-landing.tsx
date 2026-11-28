import Link from "next/link"
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react"
import { SiteShell } from "@/components/jobready/site-chrome"
import { industries, type Industry } from "@/lib/jobready-industries"
import { markets, siteUrl, type MarketCode } from "@/lib/jobready-data"

const supportingCapabilities: Record<string, string[]> = {
  "technology-startups-gcc-outsourcing": ["jobready-tech-travel-platform-support", "travel-booking-engine-maintenance", "travel-data-api-integration-services", "global-payroll-for-tech-companies"],
  "banking-financial-services-outsourcing": ["omnichannel-customer-support-bpo", "global-payroll-services", "payroll-reconciliation-reporting", "bpo-outsourcing-company-patna-bihar"],
  "retail-ecommerce-outsourcing": ["omnichannel-customer-support-bpo", "travel-crm-data-management", "travel-refunds-chargeback-management", "b2b-sales-outsourcing-partner"],
  "healthcare-outsourcing-services": ["omnichannel-customer-support-bpo", "hospitality-recruitment-agency-india", "talent-acquisition-outsourcing-rpo", "workforce-planning-consultancy"],
  "tourism-hospitality-outsourcing": ["travel-bpo-services-india", "hospitality-back-office-services", "india-tourism-representation-office", "hotel-representation-company-india"],
  "transport-logistics-outsourcing": ["omnichannel-customer-support-bpo", "travel-crm-data-management", "workforce-planning-consultancy", "b2b-sales-outsourcing-partner"],
  "telecommunications-media-outsourcing": ["omnichannel-customer-support-bpo", "bpo-outsourcing-company-patna-bihar", "b2b-sales-outsourcing-partner", "integrated-marketing-services-travel"],
  "education-professional-services-outsourcing": ["hospitality-training-and-placement-academy", "hospitality-recruitment-agency-india", "omnichannel-customer-support-bpo", "global-payroll-services"],
}

const capabilityTitles: Record<string, string> = {
  "jobready-tech-travel-platform-support": "Travel platform administration & support",
  "travel-booking-engine-maintenance": "Booking engine maintenance",
  "travel-data-api-integration-services": "Data and API integrations",
  "global-payroll-for-tech-companies": "Workforce operations for technology teams",
  "omnichannel-customer-support-bpo": "Omnichannel customer support",
  "global-payroll-services": "Global payroll services",
  "payroll-reconciliation-reporting": "Payroll reconciliation and reporting",
  "bpo-outsourcing-company-patna-bihar": "Business process outsourcing",
  "travel-crm-data-management": "CRM and data administration",
  "travel-refunds-chargeback-management": "Refund process coordination",
  "b2b-sales-outsourcing-partner": "B2B sales and account support",
  "hospitality-recruitment-agency-india": "Talent acquisition and recruitment",
  "talent-acquisition-outsourcing-rpo": "Recruitment process outsourcing",
  "workforce-planning-consultancy": "Workforce planning support",
  "travel-bpo-services-india": "Travel process outsourcing",
  "hospitality-back-office-services": "Hospitality back-office operations",
  "india-tourism-representation-office": "India representation and market entry",
  "hotel-representation-company-india": "Hotel representation in India",
  "integrated-marketing-services-travel": "Digital marketing operations",
  "hospitality-training-and-placement-academy": "Training and placement pathways",
}

function marketBody(industry: Industry, marketCode?: MarketCode) {
  if (!marketCode) return `Whether you are an established operator or an ambitious startup, operational support should fit the work—not the other way around. JobReady starts with a discovery conversation about workflows, user needs, systems and ownership. Together we set the boundaries, define success measures and decide where a partner can responsibly add capacity.`
  const market = markets[marketCode]
  if (marketCode === "en-in") return `For organisations operating in India or serving Indian customers, the delivery conversation starts with local workflows, language needs, data handling and accountable process owners. JobReady is headquartered in Bihar; regional and sector requirements are confirmed with each client before work begins. ${market.detail}`
  return `For UK organisations considering a delivery partner in India, JobReady can help frame the operational questions: which queues or back-office processes are suitable, what controls must remain in-house, how hand-offs will work across time zones and which outcomes should be reviewed. ${market.detail}`
}

export function IndustryLanding({ industry, marketCode }: { industry: Industry; marketCode?: MarketCode }) {
  const paths = supportingCapabilities[industry.slug] ?? []
  const market = marketCode ? markets[marketCode] : undefined
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${industry.name} outsourcing and operations support`,
    description: industry.description,
    provider: { "@type": "Organization", name: "JobReady Business Outsourcing (OPC) Private Limited", url: siteUrl },
    areaServed: market?.name ?? "International markets by engagement",
  }
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Industries", item: `${siteUrl}/#industries` },
      { "@type": "ListItem", position: 3, name: industry.name, item: `${siteUrl}${marketCode ? `/markets/${marketCode}` : ""}/industries/${industry.slug}` },
    ],
  }
  const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c")
  const neighboring = industries.filter((item) => item.slug !== industry.slug).slice(0, 3)

  return (
    <SiteShell>
      <main>
        <section className="page-hero"><div className="wrap page-hero-inner">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} aria-hidden="true" /><Link href="/#industries">Industries</Link><ChevronRight size={13} aria-hidden="true" /><span>{market?.name ?? "Global"}</span></nav>
          <span className="eyebrow">{market?.eyebrow ?? industry.eyebrow}</span><h1>{industry.title}</h1><p className="lead">{industry.description}</p>
          <div className="hero-actions"><a className="button-primary" href={`mailto:Hello@jobreadybpo.com?subject=${encodeURIComponent(`Industry enquiry: ${industry.name}`)}`}>{market?.cta ?? "Discuss your operations"} <ArrowUpRight size={15} aria-hidden="true" /></a><a className="button-secondary" href="tel:+919172712982">+91 91727 12982</a><a className="button-secondary" href="https://wa.me/919172712982" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
        </div></section>
        <section className="page-content"><div className="wrap page-content-grid">
          <article className="content-main">
            {market && <div className="market-panel"><span className="section-kicker">{market.name.toUpperCase()} MARKET PERSPECTIVE</span><h2>Plan for your market, not a template.</h2><p>{marketBody(industry, marketCode)}</p></div>}
            <h2>Operations support, defined around your sector</h2><p>{marketBody(industry, marketCode)}</p>
            <h2>Where JobReady can help</h2><ul>{industry.needs.map((need) => <li key={need}>{need}</li>)}</ul>
            <h2>Who we work with</h2><p>{industry.buyer}. Our first conversation is about the workflow, stakeholder responsibilities, customer or employee impact and the evidence your team needs to evaluate a partner.</p>
            <h2>Suggested SEO keyword targets</h2><p>These phrases are topic targets for planning and on-page coverage—not live search-volume claims. Validate demand, local variants and paid-search costs in Google Keyword Planner for each target market.</p>
            <div className="keyword-pills">{industry.keywords.map((keyword) => <span className="keyword-pill" key={keyword}>{keyword}</span>)}</div>
            <h2>Related JobReady capabilities</h2><div className="related-grid">{paths.map((path) => <Link className="related-card" href={`${marketCode ? `/markets/${marketCode}` : ""}/${path}`} key={path}><span>JOBREADY SERVICE</span><h3>{capabilityTitles[path] ?? path.replaceAll("-", " ")}</h3><span>Explore capability <ArrowRight size={12} aria-hidden="true" /></span></Link>)}</div>
            <div className="market-panel guardrail-panel"><h2>Responsible scope comes first.</h2><p>{industry.guardrail} Each engagement documents responsibilities, access and controls before delivery begins.</p></div>
          </article>
          <aside className="sidebar-card"><span className="section-kicker">START WITH THE WORK</span><h3>Bring us a process to solve.</h3><p>Tell us what is changing, where the pressure is and what good delivery looks like to your team.</p><a className="button-primary" href={`mailto:Hello@jobreadybpo.com?subject=${encodeURIComponent(`Industry enquiry: ${industry.name}`)}`}>Contact JobReady <ArrowUpRight size={14} aria-hidden="true" /></a><div className="sidebar-stat"><strong>Buyer teams</strong><br />{industry.buyer}</div><div className="sidebar-stat"><strong>Coverage</strong><br />{market?.name ?? "India-based delivery; international work by agreement"}</div><p>All service availability and delivery claims are confirmed in an agreed scope.</p></aside>
        </div></section>
        <section className="section section-paper"><div className="wrap"><div className="section-heading"><div><p className="section-kicker">MORE INDUSTRIES</p><h2>Explore other sectors.</h2></div><p>See the industry capabilities JobReady is prepared to discuss.</p></div><div className="industry-grid">{neighboring.map((item) => <Link className="industry-card" key={item.slug} href={`${marketCode ? `/markets/${marketCode}` : ""}/industries/${item.slug}`}><span className="industry-number">{item.number} / INDUSTRY</span><h3>{item.name}</h3><p>{item.description.slice(0, 108)}…</p><span className="industry-arrow">Explore industry <ArrowRight size={14} aria-hidden="true" /></span></Link>)}</div></div></section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(breadcrumb) }} />
      </main>
    </SiteShell>
  )
}
