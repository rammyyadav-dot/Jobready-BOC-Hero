import Link from "next/link"
import { ArrowUpRight, ChevronDown, MoveUpRight } from "lucide-react"
import { industries } from "@/lib/jobready-industries"

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Link className="brand-lockup" href="/" aria-label="JobReady Business Outsourcing home">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="brand-copy"><strong>jobready</strong><small>BUSINESS OUTSOURCING</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/#services">Services</Link>
          <Link href="/#industries">Industries</Link>
          <Link href="/india-tourism-representation-office">India market entry</Link>
          <Link href="/seo-keywords">SEO keyword plan</Link>
        </nav>
        <a className="header-cta" href="mailto:Hello@jobreadybpo.com?subject=JobReady%20service%20enquiry">
          Talk to our team <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><span /><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            <Link href="/#services">Services</Link>
            <Link href="/#industries">Industries</Link>
            <Link href="/india-tourism-representation-office">India market entry</Link>
            <Link href="/seo-keywords">SEO keyword plan</Link>
            {industries.map((industry) => <Link key={industry.slug} href={`/industries/${industry.slug}`}>{industry.name}</Link>)}
          </nav>
        </details>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Link className="brand-lockup brand-lockup-light" href="/">
            <span className="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="brand-copy"><strong>jobready</strong><small>BUSINESS OUTSOURCING</small></span>
          </Link>
          <p>The back-office of the future: agile, global and precise.</p>
        </div>
        <div className="footer-col"><span className="footer-label">Explore</span><Link href="/#services">Services</Link><Link href="/#industries">Industries</Link><Link href="/seo-keywords">Keyword plan</Link></div>
        <div className="footer-col"><span className="footer-label">Markets</span><Link href="/markets/en-in/global-payroll-services">India · EN-IN</Link><Link href="/markets/en-gb/global-payroll-services">United Kingdom · EN-GB</Link><Link href="/india-tourism-representation-office">India market entry</Link></div>
        <div className="footer-contact"><span className="footer-label">Start a conversation</span><a href="mailto:Hello@jobreadybpo.com">Hello@jobreadybpo.com <MoveUpRight size={14} aria-hidden="true" /></a><a href="tel:+919172712982">+91 91727 12982</a><a href="https://wa.me/919172712982" target="_blank" rel="noopener noreferrer">WhatsApp JobReady <MoveUpRight size={14} aria-hidden="true" /></a><span>Patna, Bihar · India</span></div>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} JobReady Business Outsourcing (OPC) Private Limited</span><span>Service scope, jurisdiction and delivery terms are confirmed for each engagement.</span></div>
    </footer>
  )
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>
}
