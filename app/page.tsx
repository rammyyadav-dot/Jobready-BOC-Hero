import { featuredServices } from "@/lib/jobready-featured-services"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Building2, Cpu, GraduationCap, HeartPulse, Hotel, Landmark, MonitorCog, Plane, Radio, ShoppingBag, Truck, Users, Workflow } from "lucide-react"
import { ServiceDirectory } from "@/components/jobready/service-directory"
import { SiteShell } from "@/components/jobready/site-chrome"
import { industries } from "@/lib/jobready-industries"

const servicePillars = [
  { title: "Business process outsourcing", text: "Flexible front- and back-office support, built around your workflows, quality checks and customer promises.", href: "/back-office-outsourcing-india", icon: Workflow },
  { title: "Travel & hospitality operations", text: "Reservations, GDS/CRS workflows, guest communications and travel finance support.", href: "/travel-bpo-services-india", icon: Plane },
  { title: "Global payroll & workforce", text: "Explore payroll, onboarding and workforce operations by market and engagement scope.", href: "/payroll-administration-outsourcing-india", icon: Users },
  { title: "Talent & contractual staffing", text: "Recruitment, workforce planning and hospitality talent programmes for growing teams.", href: "/hospitality-recruitment-agency-india", icon: BriefcaseBusiness },
  { title: "Destination marketing & exhibitions", text: "India representation, travel-trade roadshows and destination growth programmes.", href: "/india-tourism-representation-office", icon: Building2 },
  { title: "Technology & managed support", text: "Travel platform administration, support desk operations and system integration services.", href: "/jobready-tech-travel-platform-support", icon: MonitorCog },
]

const industryDetails = [
  "Technology, startups & GCCs",
  "Banking & financial services",
  "Trade, retail & e-commerce",
  "Healthcare & medical services",
  "Tourism & hospitality",
  "Transport, logistics & warehousing",
  "Telecommunications & media",
  "Education & professional services",
]
const industryIcons = [Cpu, Landmark, ShoppingBag, HeartPulse, Hotel, Truck, Radio, GraduationCap]
const industrySummaries = [
  "BPM, IT support, software operations and managed delivery.",
  "Operational support designed around your controls and approvals.",
  "Marketplace, order and customer experience operations.",
  "Non-clinical patient, appointment and administrative support.",
  "Travel-trained teams across reservations, guest care and trade.",
  "Shipment, warehouse and supply chain support workflows.",
  "Subscriber care, service desk and content operations.",
  "Learner services and professional practice administration.",
]

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <section className="hero global-hero">
          <div className="wrap global-hero-grid">
            <div className="global-hero-copy">
              <span className="eyebrow">PEOPLE OPERATIONS WITHOUT BORDERS</span>
              <h1>Build your back-office team<br /><span>without borders.</span></h1>
              <p className="hero-copy">Scale global operations with dedicated, compliance-ready teams across travel, payroll, and enterprise BPO - eliminating office setup costs, fixed overhead, and multi-country hiring friction.</p>
              <div className="hero-actions">
                <a className="button-primary" href="mailto:Hello@jobreadybpo.com?subject=Book%20a%20JobReady%20demo">Get a demo <ArrowRight size={16} aria-hidden="true" /></a>
                <a className="button-secondary" href="tel:+919172712982">Speak to sales <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <div className="global-hero-visual">
              <img src="/images/global-team-hero.webp" width={1264} height={848} fetchPriority="high" alt="A diverse global team working together with workforce and payroll dashboards" />
              <div className="visual-badge"><span className="badge-dot" /> People, process, progress</div>
            </div>
          </div>
        </section>

        <section className="proof-strip global-proof" aria-label="People operations support">
          <div className="wrap global-proof-grid">
            <div><strong>Hire</strong><span>Talent and recruitment support</span></div>
            <div><strong>Manage</strong><span>Onboarding and workforce operations</span></div>
            <div><strong>Pay</strong><span>Payroll coordination by scope</span></div>
            <div><strong>Scale</strong><span>Processes built around your team</span></div>
          </div>
        </section>

        <section className="section" id="india-workforce" aria-labelledby="india-workforce-title">
          <div className="wrap">
            <div className="grid gap-8 rounded-3xl bg-[#F0F2FF] p-5 sm:p-9 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:p-12" style={{ fontFamily: '"Plus Jakarta Sans Variable", system-ui, sans-serif' }}>
              <div>
                <h2 id="india-workforce-title" className="max-w-[19ch] text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                  Hire, manage, pay, &amp; equip anyone <span className="text-[#1D36F4]">in India</span>
                </h2>
                <p className="mt-4 max-w-[54ch] leading-relaxed text-[#505565]">Set up your India team with recruitment, workforce administration and payroll coordination. Talk to us about the workspace and equipment your team needs.</p>
                <Link className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#FFD746] px-5 py-3 font-bold text-[#0F0F0F] hover:bg-[#f5c926]" href="https://wa.me/919172712982?text=Hi%20JobReady%2C%20I%27d%20like%20to%20discuss%20setting%20up%20a%20team%20in%20India.">
                  Plan your India team <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
              <div className="rounded-2xl bg-white p-4 sm:p-6">
                <h3 className="mb-3 text-lg font-bold">What do you need help with?</h3>
                <ul className="grid gap-2">
                  {[
                    { label: "Hire in India", detail: "Recruitment and onboarding support", href: "/employer-of-record-india", icon: Users },
                    { label: "Manage your team", detail: "Placement records, timesheets and approvals", href: "/staffing-back-office-outsourcing-india", icon: BriefcaseBusiness },
                    { label: "Coordinate payroll", detail: "Payroll inputs, reconciliation and handoffs", href: "/payroll-administration-outsourcing-india", icon: Landmark },
                    { label: "Plan workspace and equipment", detail: "Discuss your setup requirements", href: "mailto:Hello@jobreadybpo.com?subject=India%20team%20setup%20enquiry", icon: MonitorCog },
                  ].map(({ label, detail, href, icon: Icon }) => (
                    <li key={label}>
                      <Link href={href} className="group flex min-h-14 items-center gap-3 rounded-xl border border-[#E6E8EF] p-3 hover:border-[#1D36F4] hover:bg-[#F6F7FF]">
                        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#EEF0FF] text-[#1D36F4]"><Icon size={19} aria-hidden="true" /></span>
                        <span className="min-w-0 flex-1"><strong className="block text-sm">{label}</strong><span className="mt-1 block text-sm text-[#505565]">{detail}</span></span>
                        <ArrowRight size={16} className="shrink-0 text-[#1D36F4]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="section-kicker">WHAT WE DO</p><h2>One partner. The right support for your next stage.</h2></div>
              <p>From an individual workflow to a dedicated operating team, start with the outcome you need and shape the delivery model around it.</p>
            </div>
            <div className="pillar-grid">
              {servicePillars.map(({ title, text, href, icon: Icon }, index) => <article className="pillar-card" key={title}>
                <span className="pillar-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                <h3>{title}</h3><p>{text}</p>
                <Link className="text-link" href={href}>Explore this capability <ArrowRight size={14} aria-hidden="true" /></Link>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section section-paper" id="industries">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="section-kicker">INDUSTRIES WE SUPPORT</p><h2>Built for the service industries that keep business moving.</h2></div>
              <p>JobReady scopes operational and administrative services to each client&apos;s sector, systems and responsibilities. Explore where a delivery partnership could fit.</p>
            </div>
            <div className="industry-grid">
              {industries.map((industry, index) => {
                const Icon = industryIcons[index]
                return <Link href={`/industries/${industry.slug}`} className="industry-card" key={industry.slug}>
                  <span className="industry-number">{industry.number} / INDUSTRY</span>
                  <h3>{industry.name}</h3><p>{industrySummaries[index]}</p>
                  <span className="industry-arrow">View industry approach <ArrowRight size={14} aria-hidden="true" /></span>
                  <Icon className="sr-only" aria-hidden="true" />
                </Link>
              })}
            </div>
          </div>
        </section>

        <section className="section section-dark">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="section-kicker">A BETTER WAY TO OUTSOURCE</p><h2>More considered than a hand-off. More human than a platform.</h2></div>
              <p>We begin with context and a clear service agreement—then build a team and operating rhythm your people can work with.</p>
            </div>
            <div className="value-grid">
              <article className="value-item"><span className="value-num">01 / UNDERSTAND</span><h3>Listen before we design.</h3><p>We learn the work, your tools, customer expectations and the exceptions your team handles every day.</p></article>
              <article className="value-item"><span className="value-num">02 / CONFIGURE</span><h3>Make the process work.</h3><p>Agree roles, access, measures, escalation paths and knowledge transfer before operational handover.</p></article>
              <article className="value-item"><span className="value-num">03 / IMPROVE</span><h3>Keep quality in view.</h3><p>Use agreed reporting and regular reviews to identify issues, refine workflows and support your goals.</p></article>
            </div>
          </div>
        </section>

        <section className="section" id="service-directory">
          <div className="wrap">
            <div className="section-heading">
              <div><p className="section-kicker">100 SERVICE LANDING PAGES</p><h2>Find the capability that fits.</h2></div>
              <p>Browse the complete JobReady service catalogue by topic. Each page explains an area of support and links to related capabilities.</p>
            </div>
            <div className="related-grid">
              {featuredServices.map(({ slug, title, outcome }) => (
                <Link className="related-card" key={slug} href={`/${slug}`}>
                  <h3>{title}</h3>
                  <p>{outcome}</p>
                </Link>
              ))}
            </div>
            <ServiceDirectory />
          </div>
        </section>

        <section className="section section-paper">
          <div className="wrap cta-band">
            <div><h2>Let&apos;s map the work that will move you forward.</h2><p>Tell us about your team, customer journey or operating challenge. We&apos;ll start with a practical conversation about scope, fit and next steps.</p></div>
            <div className="cta-actions"><a className="button-primary" href="mailto:Hello@jobreadybpo.com?subject=JobReady%20business%20enquiry">Hello@jobreadybpo.com <ArrowUpRight size={15} aria-hidden="true" /></a><a className="button-secondary" href="tel:+919172712982">+91 91727 12982</a><a className="button-secondary" href="https://wa.me/919172712982" target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
          </div>
        </section>
      </main>
    </SiteShell>
  )
}
