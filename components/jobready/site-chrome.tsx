import Link from "next/link"
import { MoveUpRight } from "lucide-react"
import { SiteHeader } from "@/components/jobready/site-header"

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand">
          <Link className="footer-brand-name" href="/" aria-label="JobReady home">JOB<span>READY</span></Link>
          <p>Dedicated teams for finance and back-office operations.</p>
        </div>
        <div className="footer-col"><span className="footer-label">Explore</span><Link href="/#services">Services</Link><Link href="/#industries">Industries</Link><Link href="/services">Service directory</Link></div>
        <div className="footer-col"><span className="footer-label">Markets</span><Link href="/india">India</Link><Link href="/uk-europe">UK &amp; Europe</Link><Link href="/uae">UAE</Link></div>
        <div className="footer-contact"><span className="footer-label">Start a conversation</span><a href="mailto:Hello@jobreadybpo.com">Hello@jobreadybpo.com <MoveUpRight size={14} aria-hidden="true" /></a><a href="tel:+919172712982">+91 91727 12982</a><a href="https://wa.me/919172712982" target="_blank" rel="noopener noreferrer">WhatsApp JobReady <MoveUpRight size={14} aria-hidden="true" /></a><span>Bangalore, Delhi, Patna, India</span></div>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} JobReady Business Outsourcing (OPC) Private Limited</span><span>Service scope, jurisdiction and delivery terms are confirmed for each engagement.</span></div>
    </footer>
  )
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>
}
