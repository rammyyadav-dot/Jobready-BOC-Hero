"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowUpRight, ChevronDown, Globe2, Menu } from "lucide-react"
import { featuredServices } from "@/lib/jobready-featured-services"
import { industries } from "@/lib/jobready-industries"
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
  { label: "Use cases", groups: [
    { title: "Travel and hospitality", links: [
      { label: "Support a DMC back office", href: "/dmc-back-office-outsourcing" },
      { label: "Support Sabre GDS operations", href: "/sabre-gds-back-office-support" },
      { label: "Maintain hotel extranets", href: "/hospitality-back-office-services" },
    ] },
    { title: "Business operations", links: [
      { label: "Outsource customer support", href: "/omnichannel-customer-support-bpo" },
      { label: "Prepare staffing timesheets and billing", href: "/staffing-back-office-outsourcing-india" },
      { label: "Reconcile payroll inputs", href: "/payroll-administration-outsourcing-india" },
    ] },
  ] },
  { label: "Who we serve", groups: [
    { title: "By industry", links: industries.map(({ name, slug }) => ({ label: name, href: `/industries/${slug}` })) },
    { title: "By team", links: [
      { label: "Operations teams", href: "/back-office-outsourcing-india" },
      { label: "HR and finance teams", href: "/payroll-administration-outsourcing-india" },
      { label: "Recruitment agencies", href: "/staffing-back-office-outsourcing-india" },
    ] },
  ] },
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
  { label: "Markets", groups: [
    { title: "Regional service information", links: [
      { label: "India", href: "/markets/en-in/global-payroll-services" },
      { label: "United Kingdom", href: "/markets/en-gb/global-payroll-services" },
    ] },
  ] },
]

const demoLink = "mailto:Hello@jobreadybpo.com?subject=JobReady%20demo%20request"

export function SiteHeader() {
  const header = useRef<HTMLElement>(null)

  function closeMenus() {
    header.current?.querySelectorAll<HTMLDetailsElement>(window.matchMedia("(min-width: 961px)").matches ? "details[open] details[open]" : "details[open]").forEach((menu) => { menu.open = false })
  }

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) closeMenus()
    }
    const desktop = window.matchMedia("(min-width: 961px)")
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
        <Link className={styles.brand} href="/" aria-label="JobReady home" onClick={closeMenus}>jobready<span>.</span></Link>
        <details className={styles.drawer} open>
          <summary className={styles.mobileToggle}><Menu size={21} aria-hidden="true" /> Menu</summary>
          <nav className={styles.nav} aria-label="Main navigation">
            {menus.map(({ label, groups }) => (
              <details key={label} name="jobready-nav-section" className={styles.disclosure}>
                <summary className={styles.trigger}>
                  {label === "Markets" && <Globe2 size={17} aria-hidden="true" />}
                  {label}<ChevronDown className={styles.chevron} size={16} aria-hidden="true" />
                </summary>
                <div className={styles.panel}>
                  <div className={styles.panelIntro}>
                    <strong>{label}</strong>
                    <Link href="/#service-directory" onClick={closeMenus}>Browse services <ArrowUpRight size={15} aria-hidden="true" /></Link>
                  </div>
                  <div className={styles.groups}>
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
            <a className={styles.trigger} href="mailto:Hello@jobreadybpo.com?subject=JobReady%20pricing%20enquiry" onClick={closeMenus}>Request pricing</a>
          </nav>
        </details>
        <a className={styles.demo} href={demoLink} onClick={closeMenus}>Book a demo <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </header>
  )
}
