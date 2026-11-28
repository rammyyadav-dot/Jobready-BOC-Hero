import Link from "next/link"
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react"
import { getKeyword, getPillar, getRelatedPages, markets, siteUrl, type MarketCode, type SeoPage } from "@/lib/jobready-data"
import { SiteShell } from "@/components/jobready/site-chrome"

const capabilityByPillar = {
  payroll: ["Scope roles, territories and hand-offs", "Map current systems and data inputs", "Document approvals and exception paths", "Plan onboarding, reporting and review cadence"],
  travel: ["Map booking and fulfilment workflows", "Align platform access to approved roles", "Document customer and supplier hand-offs", "Set quality checks and escalation paths"],
  destination: ["Define target audiences and market goals", "Agree partner, event and outreach scope", "Plan sales, trade or campaign activities", "Review lead, engagement and follow-up measures"],
  talent: ["Clarify roles, volumes and qualification criteria", "Agree screening, documentation and selection steps", "Coordinate onboarding and stakeholder hand-offs", "Review workforce needs and programme outcomes"],
}

function groupFor(page: SeoPage): keyof typeof capabilityByPillar {
  if (page.number <= 25) return "payroll"
  if (page.number <= 50) return "travel"
  if (page.number <= 75) return "destination"
  return "talent"
}

function introFor(page: SeoPage, keyword: string) {
  if (page.number <= 25) return `JobReady helps organisations assess ${keyword} as part of a wider people-operations model. We start by understanding where your team works, which processes are in scope and what your internal owners need to retain. The result is a clear, documented operating plan—not a one-size-fits-all promise.`
  if (page.number <= 50) return `This ${keyword} capability is designed for travel and hospitality teams balancing service expectations, booking workflows and day-to-day exceptions. JobReady maps the work to your SOPs, tools and authorised access before recommending how a dedicated support team can contribute.`
  if (page.number <= 75) return `JobReady Exhibitions Business Centre works with tourism and hospitality organisations exploring representation, trade engagement and destination marketing in India. We align audience, activities, local partners and reporting expectations before an engagement begins.`
  return `JobReady brings a practical operations lens to ${keyword}. We work with employers and service organisations to define role requirements, workflow ownership and quality measures—then shape recruitment, training or technology support to the approved scope.`
}

function questionSet(page: SeoPage) {
  return [
    { q: `What does ${page.title.split("|")[0].trim()} include?`, a: `The scope is agreed around your workflow, team, systems and service obligations. A discovery conversation establishes what JobReady can support, what remains with your organisation and which measures will be used to review delivery.` },
    { q: "How does JobReady onboard a new engagement?", a: "We map process steps, access requirements, client knowledge, approvals, quality checks and escalation routes. Onboarding sequence and launch criteria are documented with your team before work transitions." },
    { q: "Can this service support teams in more than one country?", a: "International delivery can be discussed where the service, local requirements and commercial terms allow. Use the India or UK market page for a market-specific starting point; legal, tax and regulated obligations should be confirmed with qualified advisers." },
  ]
}

export function ServiceLanding({ page, marketCode }: { page: SeoPage; marketCode?: MarketCode }) {
  const market = marketCode ? markets[marketCode] : undefined
  const keyword = getKeyword(page.number)
  const pillar = getPillar(page.number)
  const related = getRelatedPages(page)
  const offer = capabilityByPillar[groupFor(page)]
  const marketParagraph = market?.perspective
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "JobReady Business Outsourcing (OPC) Private Limited",
    url: siteUrl,
    email: "Hello@jobreadybpo.com",
    telephone: "+91 91727 12982",
    address: { "@type": "PostalAddress", addressLocality: "Patna", addressRegion: "Bihar", addressCountry: "IN" },
  }
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    serviceType: pillar,
    description: `${page.tagline} ${marketParagraph ?? "Service scope and delivery are confirmed for each engagement."}`,
    provider: { "@type": "Organization", name: "JobReady Business Outsourcing (OPC) Private Limited", url: siteUrl },
    areaServed: market ? { "@type": "Country", name: market.name } : { "@type": "Country", name: "India" },
  }
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: pillar, item: `${siteUrl}/#services` },
      { "@type": "ListItem", position: 3, name: page.h1, item: `${siteUrl}${marketCode ? `/markets/${marketCode}` : ""}/${page.slug}` },
    ],
  }
  const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c")

  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <div className="wrap page-hero-inner">
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} aria-hidden="true" /><Link href="/#services">{pillar}</Link><ChevronRight size={13} aria-hidden="true" /><span>{market?.name ?? "Global"}</span></nav>
            <span className="eyebrow">{market?.eyebrow ?? pillar.toUpperCase()}</span>
            <h1>{page.h1}</h1>
            <p className="lead">{page.tagline} {market ? marketParagraph : "A considered operating model, tailored to your processes, people and customer experience."}</p>
            <div className="hero-actions"><a className="button-primary" href={`mailto:Hello@jobreadybpo.com?subject=${encodeURIComponent(`Enquiry: ${page.title}`)}`}>{market?.cta ?? "Discuss your requirements"} <ArrowUpRight size={15} aria-hidden="true" /></a><a className="button-secondary" href="tel:+919172712982">+91 91727 12982</a><a className="button-secondary" href="https://wa.me/919172712982" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
          </div>
        </section>

        <section className="page-content">
          <div className="wrap page-content-grid">
            <article className="content-main">
              {market && <div className="market-panel"><span className="section-kicker">{market.name.toUpperCase()} MARKET PERSPECTIVE</span><h2>{market.name === "India" ? "Build the operating model around India." : "Make an international hand-off work in practice."}</h2><p>{market.detail}</p></div>}
              <h2>{market ? `A clear brief for ${market.name} teams` : `A more considered approach to ${page.h1.toLowerCase()}`}</h2>
              <p>{introFor(page, keyword?.keyword ?? page.h1.toLowerCase())}</p>
              <p>Every engagement begins with discovery. Together, we identify the process owner, systems involved, customer or employee touchpoints, expected turnaround, data responsibilities and the decisions that must stay with your organisation. That context informs the team structure and transition plan.</p>
              <h2>What a working engagement can cover</h2>
              <ul>{offer.map((item) => <li key={item}>{item}</li>)}</ul>
              <h2>How we move from brief to delivery</h2>
              <div className="process-grid">
                {["Discover the work", "Design the hand-off", "Prepare the team", "Review and improve"].map((label, index) => <article className="process-step" key={label}><span>0{index + 1}</span><h3>{label}</h3><p>{["Document the work, service boundaries and business context.", "Agree SOPs, owners, access, reporting and escalations.", "Complete knowledge transfer and test the agreed workflow.", "Use regular reviews to resolve issues and improve delivery."][index]}</p></article>)}
              </div>
              <h2>Common questions</h2>
              <div className="faq-list">{questionSet(page).map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
              <h2>Related JobReady capabilities</h2>
              <div className="related-grid">{related.map((item) => <Link className="related-card" href={`${marketCode ? `/markets/${marketCode}` : ""}/${item.slug}`} key={item.slug}><span>{getPillar(item.number)}</span><h3>{item.h1}</h3><span>View capability <ArrowRight size={12} aria-hidden="true" /></span></Link>)}</div>
              <p className="disclaimer">Service availability, delivery locations, legal or regulatory responsibilities, response times and commercial terms are confirmed in a written scope of work. Any payroll, employment, financial, healthcare or other regulated activity is subject to jurisdiction-specific review and appropriate client authorisation.</p>
            </article>
            <aside className="sidebar-card" aria-label="Contact JobReady">
              <span className="section-kicker">START WITH A CONVERSATION</span><h3>Let&apos;s talk through the work.</h3><p>Share the process, market and outcome you have in mind. We&apos;ll discuss scope, fit and a practical next step.</p>
              <a className="button-primary" href={`mailto:Hello@jobreadybpo.com?subject=${encodeURIComponent(`Enquiry: ${page.title}`)}`}>Email JobReady <ArrowUpRight size={14} aria-hidden="true" /></a>
              <div className="sidebar-stat"><strong>Service area</strong><br />{market?.name ?? "India & international engagements by scope"}</div>
              <div className="sidebar-stat"><strong>Planning keyword</strong><br />{keyword?.keyword}</div>
              <div className="sidebar-stat"><strong>Want to explore another market?</strong><br /><Link href={`/markets/en-in/${page.slug}`}>India <ArrowRight size={11} aria-hidden="true" /></Link> &nbsp;·&nbsp; <Link href={`/markets/en-gb/${page.slug}`}>United Kingdom <ArrowRight size={11} aria-hidden="true" /></Link></div>
              <p>Keyword metrics shown in the planning resource are estimates from the supplied brief, not live Google Ads data.</p>
            </aside>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(organizationSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(serviceSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(breadcrumbSchema) }} />
      </main>
    </SiteShell>
  )
}
