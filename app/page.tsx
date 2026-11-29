import type { Metadata } from "next"
import { regionalAlternates } from "@/lib/jobready-regions"
import { featuredServices } from "@/lib/jobready-featured-services"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Building2, Cpu, GraduationCap, Handshake, HeartPulse, Hotel, Landmark, MonitorCog, Radio, ShoppingBag, Truck, Users, Workflow } from "lucide-react"
import { ServiceDirectory } from "@/components/jobready/service-directory"
import { GlobalMarketSection } from "@/components/jobready/site-header"
import { SiteShell } from "@/components/jobready/site-chrome"
import { industries } from "@/lib/jobready-industries"

const peoplePlatform = [
  { label: "Payroll", href: "/payroll-administration-outsourcing-india", icon: Landmark },
  { label: "HR", href: "/staffing-back-office-outsourcing-india", icon: Users },
  { label: "IT Support", href: "/business-platform-support", icon: MonitorCog },
  { label: "BPO Services", href: "/back-office-outsourcing-india", icon: Handshake },
]

const servicePillars = [
  { title: "Business process outsourcing", text: "Flexible front- and back-office support, built around your workflows, quality checks and customer promises.", href: "/bpo-services-india", icon: Workflow },
  { title: "Customer operations", text: "Customer support, order processing, supplier follow-ups and back-office administration.", href: "/omnichannel-customer-support-bpo", icon: Users },
  { title: "Global payroll & workforce", text: "Explore payroll, onboarding and workforce operations by market and engagement scope.", href: "/payroll-administration-outsourcing-india", icon: Users },
  { title: "Talent & contractual staffing", text: "Recruitment, workforce planning and hospitality talent programmes for growing teams.", href: "/hospitality-recruitment-agency-india", icon: BriefcaseBusiness },
  { title: "Destination marketing & exhibitions", text: "India representation, trade roadshows and destination growth programmes.", href: "/india-tourism-representation-office", icon: Building2 },
  { title: "Technology & managed support", text: "Platform administration, support desk operations and system integration services.", href: "/business-platform-support", icon: MonitorCog },
]

const industryIcons = [Cpu, Landmark, ShoppingBag, HeartPulse, Hotel, Truck, Radio, GraduationCap]
const industryTaglines = [
  "Scale support and product operations.",
  "Strengthen controls and approvals.",
  "Keep orders and customers moving.",
  "Simplify non-clinical administration.",
  "Keep reservations and guest care on track.",
  "Coordinate shipments and handoffs.",
  "Keep subscriber support responsive.",
  "Streamline learner and client services.",
]

export const metadata: Metadata = { alternates: { canonical: "/global", languages: regionalAlternates } }

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <section className="hero global-hero">
          <div className="wrap global-hero-grid">
            <div className="global-hero-copy">
              <span className="eyebrow">PEOPLE OPERATIONS WITHOUT BORDERS</span>
              <h1 className="[font-family:'Plus_Jakarta_Sans_Variable',system-ui,sans-serif] [font-weight:800]">
                Build your back-office team{" "}
                <span className="inline-block rounded-lg bg-[var(--jr-yellow)] px-[0.18em] text-[var(--jr-black)]">Borderless</span>
              </h1>
              <p className="hero-copy">Run customer operations, payroll administration and back-office workflows with a dedicated team in India.</p>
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

        <section className="section" id="people-platform" aria-labelledby="people-platform-title">
          <div className="wrap [font-family:'Plus_Jakarta_Sans_Variable',system-ui,sans-serif]">
            <h2 id="people-platform-title" className="mx-auto max-w-[24ch] text-center text-3xl leading-tight font-extrabold tracking-tight text-[var(--jr-black)] sm:text-5xl">
              Your all-in-one Global People Platform
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-4">
              {peoplePlatform.map(({ label, href, icon: Icon }) => (
                <li className="min-w-0" key={href}>
                  <Link href={href} className="group relative flex h-full min-h-28 flex-col items-start justify-between gap-3 rounded-xl border border-[var(--jr-border)] bg-[var(--jr-white)] p-4 text-[var(--jr-black)] motion-safe:transition-colors hover:border-[var(--jr-blue)] hover:bg-[var(--jr-paper)] focus-visible:border-[var(--jr-blue)] sm:min-h-32 sm:p-5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[var(--jr-paper)] text-[var(--jr-blue)] group-hover:bg-[var(--jr-yellow)] group-hover:text-[var(--jr-black)]" aria-hidden="true"><Icon size={20} strokeWidth={1.9} /></span>
                    <span className="text-sm leading-snug font-extrabold sm:text-lg">{label}</span>
                    <ArrowUpRight size={16} className="absolute top-4 right-4 text-[var(--jr-blue)] sm:top-5 sm:right-5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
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

        <GlobalMarketSection />

        <section className="section section-paper scroll-mt-32" id="industries" aria-labelledby="industries-title">
          <div className="wrap [font-family:'Plus_Jakarta_Sans_Variable',system-ui,sans-serif]">
            <div className="mb-7 max-w-[36rem] sm:mb-9">
              <p className="section-kicker">INDUSTRIES WE SUPPORT</p>
              <h2 id="industries-title" className="text-3xl leading-tight font-extrabold tracking-tight text-[var(--jr-black)] sm:text-5xl">
                Back-office teams that know your industry.
              </h2>
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {industries.map((industry, index) => {
                const Icon = industryIcons[index]
                return <li className="min-w-0" key={industry.slug}>
                  <Link href={`/industries/${industry.slug}`} className="group flex h-full min-h-28 items-start gap-3 rounded-xl border border-[var(--jr-border)] bg-[var(--jr-white)] p-4 motion-safe:transition-colors hover:border-[var(--jr-blue)] focus-visible:border-[var(--jr-blue)]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--jr-paper)] text-[var(--jr-blue)]" aria-hidden="true"><Icon size={18} /></span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm leading-snug font-extrabold text-[var(--jr-black)] group-hover:text-[var(--jr-blue)]">{industry.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--jr-muted)]">{industryTaglines[index]}</p>
                    </div>
                    <ArrowUpRight size={15} className="mt-0.5 shrink-0 text-[var(--jr-blue)]" aria-hidden="true" />
                  </Link>
                </li>
              })}
            </ul>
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
