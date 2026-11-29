import Link from "next/link"
import { MoveUpRight, ShieldCheck } from "lucide-react"
import { MarketSelect, SiteHeader } from "@/components/jobready/site-header"
import { FooterNewsletter } from "@/components/jobready/footer-newsletter"

const linkGroups = [
  { title: "Explore", links: [
    ["Services", "/#services"], ["Industries", "/#industries"], ["Service Directory", "/#service-directory"],
    ["Global Back-Office Solutions", "/global/back-office"],
  ] },
  { title: "Markets", links: [
    ["Global", "/global"], ["UAE", "/uae"], ["India", "/india"], ["UK & Europe", "/uk-europe"],
    ["India Market Entry", "/india-tourism-representation-office"],
  ] },
  { title: "Company", links: [
    ["Why JobReady", "/company/about"], ["Leadership & Team", "/company/leadership"], ["Careers", "/company/careers"], ["Press & Media", "/company/media"],
  ] },
  { title: "Resources & Legal", links: [
    ["Privacy Policy", "/company/privacy"], ["Terms of Service", "/company/terms"], ["Cookie Policy", "/company/cookies"], ["Security & Compliance", "/company/security"],
  ] },
]

const socialLinks = [
  { name: "LinkedIn", url: "https://www.linkedin.com/company/jobreadybpo/", icon: "M3 8h4v13H3zM5 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm5 6h4v2c.8-1.4 2-2.3 4-2.3 3.1 0 4 1.8 4 5V21h-4v-7c0-1.7-.5-2.5-1.8-2.5S14 12.5 14 14v7h-4z" },
  { name: "X", url: process.env.JOBREADY_SOCIAL_X, icon: "M3 3h5l5 7 6-7h2l-7 8 7 10h-5l-5-7-6 7H3l7-8zm3 2 11 14h1L7 5z" },
  { name: "YouTube", url: process.env.JOBREADY_SOCIAL_YOUTUBE, icon: "M21.6 8c-.2-1.4-.8-2.2-2.2-2.4C17.8 5.3 14.5 5 12 5s-5.8.3-7.4.6C3.2 5.8 2.6 6.6 2.4 8c-.3 2.3-.3 5.7 0 8 .2 1.4.8 2.2 2.2 2.4 1.6.3 4.9.6 7.4.6s5.8-.3 7.4-.6c1.4-.2 2-1 2.2-2.4.3-2.3.3-5.7 0-8zM10 9l6 3-6 3z" },
  { name: "Instagram", url: process.env.JOBREADY_SOCIAL_INSTAGRAM, icon: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm6-3a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" },
]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-overview">
        <div className="footer-brand">
          <Link className="footer-wordmark" href="/" aria-label="JobReady home">JOB<span>READY</span></Link>
          <p>Dedicated teams for global back-office operations.</p>
          <div className="footer-social" aria-label="Follow JobReady">
            {socialLinks.filter(({ url }) => url?.startsWith("https://")).map(({ name, url, icon }) => (
              <a key={name} href={url} aria-label={name} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d={icon} /></svg>
              </a>
            ))}
          </div>
        </div>
        <div className="footer-contact">
          <h2 className="footer-label">Start a conversation</h2>
          <a href="mailto:Hello@jobreadybpo.com">Hello@jobreadybpo.com <MoveUpRight size={14} aria-hidden="true" /></a>
          <a href="tel:+919172712982">+91 91727 12982</a>
          <a href="https://wa.me/919172712982" target="_blank" rel="noopener noreferrer">WhatsApp JobReady <MoveUpRight size={14} aria-hidden="true" /></a>
          <span>Bangalore, Delhi, Patna, India</span>
        </div>
        <FooterNewsletter />
      </div>
      <div className="wrap footer-main">
        {linkGroups.map(({ title, links }) => <nav className="footer-col" aria-label={title} key={title}>
          <h2 className="footer-label">{title}</h2>
          {links.map(([label, href]) => <Link key={href} href={href}>{label}{href === "/company/careers" && process.env.JOBREADY_HIRING === "true" && <span className="footer-hiring">We&apos;re hiring!</span>}</Link>)}
        </nav>)}
      </div>
      <div className="wrap footer-utilities">
        <MarketSelect label="Footer region and currency" />
        <Link className="footer-security" href="/company/security"><ShieldCheck size={17} aria-hidden="true" /> Security &amp; Compliance</Link>
        <span>Service scope, jurisdiction and delivery terms are confirmed for each engagement.</span>
      </div>
      <div className="wrap footer-bottom">
        <div className="footer-registration" tabIndex={0} role="region" aria-label="Company registration details">
          © {new Date().getFullYear()} JobReady Business Outsourcing (OPC) Private Limited · CIN: U52291BR2025OPC076523 · GSTIN: 10AAGCJ9169A1ZU
        </div>
      </div>
    </footer>
  )
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>
}
