"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ArrowUpRight, ChevronDown, Globe2, Menu } from "lucide-react"
import { featuredServices } from "@/lib/jobready-featured-services"
import styles from "./site-header.module.css"

type NavItem = { label: string; href: string; description?: string }
type NavGroup = { title: string; links: NavItem[] }

const menus: { label: string; groups: NavGroup[] }[] = [
  { label: "Solutions", groups: [
    { title: "Outsource operations", links: featuredServices.slice(0, 3).map(({ slug, title, outcome }) => ({ label: title, href: `/${slug}`, description: outcome })) },
    { title: "Support your workforce", links: featuredServices.slice(3).map(({ slug, title, outcome }) => ({ label: title, href: `/${slug}`, description: outcome })) },
    { title: "Find a service", links: [
      { label: "Service directory", href: "/#service-directory", description: "Explore all JobReady capabilities." },
      { label: "India market entry", href: "/india-tourism-representation-office", description: "Local support for travel and tourism brands." },
    ] },
  ] },
  { label: "Industries", groups: [
    { title: "By industry vertical", links: [
      { label: "Hospitality & Hotels", href: "/hospitality-back-office-services" },
      { label: "DMCs & Tour Operators", href: "/travel-bpo-services-india" },
      { label: "UAE & GCC Enterprises", href: "/#global-coverage" },
      { label: "Real Estate & Facility Management", href: enquiry("Real estate and facility management") },
      { label: "Startups & SaaS", href: "/industries/technology-startups-gcc-outsourcing" },
      { label: "E-Commerce & Logistics", href: "/industries/retail-ecommerce-outsourcing" },
    ] },
    { title: "By business stage & region", links: [
      { label: "Launching an India team", href: "/#india-workforce" },
      { label: "Scaling operations", href: "/back-office-outsourcing-india" },
      { label: "Enterprise workforce operations", href: "/enterprise-global-payroll" },
      { label: "Explore all industries", href: "/#industries" },
      { label: "Explore our markets", href: "/#global-coverage" },
    ] },
  ] },
  { label: "Global Coverage", groups: [] },
  { label: "Resources", groups: [
    { title: "Explore", links: [
      { label: "Browse services", href: "/#service-directory" },
      { label: "Explore industries", href: "/#industries" },
    ] },
    { title: "Connect", links: [
      { label: "Email JobReady", href: "mailto:Hello@jobreadybpo.com" },
      { label: "Chat on WhatsApp", href: "https://wa.me/919172712982" },
    ] },
  ] },
]

const markets = [
  { slug: "global", name: "Global", region: "EN", currency: "USD", scope: "Cross-border operations", detail: "Coordinate recruitment, workforce administration and back-office workflows with an India-based delivery team." },
  { slug: "uae", name: "UAE", region: "Dubai", currency: "AED", scope: "UAE FTA workflow support", detail: "Scope finance administration, reporting inputs and approvals with your appointed UAE advisers." },
  { slug: "india", name: "India", region: "Patna", currency: "INR", scope: "India delivery & payroll coordination", detail: "Plan hiring, onboarding and payroll handoffs with delivery teams in Bangalore, Delhi, Patna, India." },
  { slug: "saudi-arabia", name: "Saudi Arabia", region: "KSA", currency: "SAR", scope: "ZATCA workflow support", detail: "Scope invoicing-data preparation and handoffs to your Saudi finance or tax team." },
  { slug: "uk-europe", name: "UK & Europe", region: "", currency: "GBP", scope: "UK & European client operations", detail: "Agree delivery hours, data handling and escalation paths with your local operations team." },
  { slug: "usa", name: "USA", region: "", currency: "USD", scope: "US client operations", detail: "Define time-zone coverage, approval ownership and the back-office workflows to hand over." },
  { slug: "singapore", name: "Singapore", region: "", currency: "SGD", scope: "Singapore client operations", detail: "Plan regional reporting and operational handoffs with your Singapore team." },
] as const

type Market = (typeof markets)[number]

function enquiry(subject: string) {
  return `mailto:Hello@jobreadybpo.com?subject=${encodeURIComponent(subject)}`
}

function useMarket(): Market {
  const segments = usePathname().split("/")
  const slug = segments[1] === "markets" ? segments[2] : segments[1]
  const region = slug === "en-in" ? "india" : slug === "en-gb" ? "uk-europe" : slug
  return markets.find((market) => market.slug === region) ?? markets[0]
}

function marketLabel(market: Market) {
  return market.region ? `${market.name} (${market.region} / ${market.currency})` : `${market.name} (${market.currency})`
}

function MarketSelect({ market, onNavigate }: { market: Market; onNavigate: () => void }) {
  const router = useRouter()
  return <label className={styles.marketSelect}>
    <Globe2 size={17} aria-hidden="true" />
    <span className="sr-only">Country and pricing currency</span>
    <select value={market.name} onChange={(event) => {
      const selected = markets.find(({ name }) => name === event.target.value)
      if (selected) {
        onNavigate()
        router.push(`/${selected.slug}`)
      }
    }}>
      {markets.map((option) => <option key={option.name} value={option.name}>{marketLabel(option)}</option>)}
    </select>
  </label>
}

function Coverage({ market, onNavigate }: { market: Market; onNavigate?: () => void }) {
  return <>
    <nav className={styles.marketChoices} aria-label="Coverage markets">
      {markets.map((option) => <Link key={option.slug} href={`/${option.slug}`} aria-current={market === option ? "page" : undefined} onClick={onNavigate}>{option.name}</Link>)}
    </nav>
    <div className={styles.coverageDetails} aria-live="polite">
      <span className={styles.badge}>{market.scope}</span>
      <span className={styles.badge}>Quote currency: {market.currency}</span>
      <p>{market.detail}</p>
      <p><strong>India delivery centres:</strong> Bangalore, Delhi, Patna, India</p>
      <small>Local filing and sign-off responsibilities are agreed with your authorised advisers.</small>
      <ul className={styles.marketChoices} aria-label="Market pages">
        <li><Link href="/markets/uae/accounting" onClick={onNavigate}>UAE accounting services <ArrowUpRight size={14} aria-hidden="true" /></Link></li>

      </ul>
    </div>
  </>
}

export function GlobalMarketSection() {
  const market = useMarket()
  return <section className="section" id="global-coverage" aria-labelledby="coverage-title">
    <div className="wrap">
      <div className={styles.marketSection}>
        <h2 id="coverage-title">Global coverage, delivered from India</h2>
        <Coverage market={market} />
        <div className={styles.priceBlock} id="pricing">
          <h3>Pricing in {market.currency}</h3>
          <p>Request a quote based on the roles, hours and workflows you need.</p>
          <a className={styles.demo} href={enquiry(`JobReady pricing enquiry — ${market.name} / ${market.currency}`)}>Request a {market.currency} quote <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>
}

export function SiteHeader() {
  const market = useMarket()
  const header = useRef<HTMLElement>(null)

  function closeMenus() {
    header.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((menu) => {
      if (!menu.classList.contains(styles.drawer) || !window.matchMedia("(min-width: 1181px)").matches) menu.open = false
    })
  }

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenus()
    }
    const desktop = window.matchMedia("(min-width: 1181px)")
    function syncDrawer() {
      const drawer = header.current?.querySelector("details")
      closeMenus()
      if (drawer) drawer.open = desktop.matches
    }
    syncDrawer()
    desktop.addEventListener("change", syncDrawer)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      desktop.removeEventListener("change", syncDrawer)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [])

  return (
    <header ref={header} className={styles.header} onKeyDown={(event) => {
      if (event.key !== "Escape") return
      const target = event.target as HTMLElement
      const openMenu = target.closest("details[open]") ?? header.current?.querySelector("details[open] details[open], details[open]")
      if (openMenu instanceof HTMLDetailsElement && !(openMenu.classList.contains(styles.drawer) && window.matchMedia("(min-width: 961px)").matches)) {
        openMenu.open = false
        openMenu.querySelector("summary")?.focus()
        event.preventDefault()
      }
    }}>
      <div className={styles.bar}>
        <Link className={styles.brand} href="/" aria-label="JobReady home" onClick={closeMenus}>JOB<span>READY</span></Link>
        <details className={styles.drawer} open>
          <summary className={styles.mobileToggle}><Menu size={21} aria-hidden="true" /> Menu</summary>
          <nav className={styles.nav} aria-label="Main navigation">
            {menus.map(({ label, groups }) => (
              <details key={label} name="jobready-nav-section" className={styles.disclosure}>
                <summary className={styles.trigger}>
                  {label}<ChevronDown className={styles.chevron} size={16} aria-hidden="true" />
                </summary>
                <div className={styles.panel}>
                  <div className={styles.panelIntro}>
                    <strong>{label}</strong>
                    <Link href="/#service-directory" onClick={closeMenus}>Browse services <ArrowUpRight size={15} aria-hidden="true" /></Link>
                  </div>
                  <div className={styles.groups}>
                    {label === "Global Coverage" && <div><Coverage market={market} onNavigate={closeMenus} /><Link className={styles.trigger} href="/#global-coverage" onClick={closeMenus}>Explore coverage <ArrowUpRight size={16} aria-hidden="true" /></Link></div>}
                    {groups.map(({ title, links }) => (
                      <section className={styles.group} key={title}>
                        <h2>{title}</h2>
                        <ul>{links.map(({ label: linkLabel, href, description }) => (
                          <li key={href}><Link href={href} onClick={closeMenus}>
                            <strong>{linkLabel}</strong>
                            {description && <span>{description}</span>}
                          </Link></li>
                        ))}</ul>
                      </section>
                    ))}
                  </div>
                </div>
              </details>
            ))}
            <Link className={styles.trigger} href={market.slug === "global" ? "/global#pricing" : `/${market.slug}#regional-quote`} onClick={closeMenus}>Pricing</Link>
          </nav>
        </details>
        <div className={styles.actions}>
          <MarketSelect market={market} onNavigate={closeMenus} />
          <details className={styles.account}>
            <summary className={styles.login}>Log in</summary>
            <div className={styles.accountPanel}><p>Need access to your JobReady account?</p><a href={enquiry("JobReady client portal access")}>Request access <ArrowUpRight size={14} aria-hidden="true" /></a></div>
          </details>
          <a className={styles.demo} href={enquiry(`JobReady demo — ${market.name}`)} onClick={closeMenus}>Book a demo <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </header>
  )
}
