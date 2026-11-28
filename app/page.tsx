import Link from "next/link"
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Building2, Cpu, GraduationCap, HeartPulse, Hotel, Landmark, MonitorCog, Plane, Radio, ShoppingBag, Truck, Users, Workflow } from "lucide-react"
import { ServiceDirectory } from "@/components/jobready/service-directory"
import { SiteShell } from "@/components/jobready/site-chrome"
import { industries } from "@/lib/jobready-industries"

const servicePillars = [
  { title: "Business process outsourcing", text: "Flexible front- and back-office support, built around your workflows, quality checks and customer promises.", href: "/omnichannel-customer-support-bpo", icon: Workflow },
  { title: "Travel & hospitality operations", text: "Reservations, GDS/CRS workflows, guest communications and travel finance support.", href: "/travel-bpo-services-india", icon: Plane },
  { title: "Global payroll & workforce", text: "Explore payroll, onboarding and workforce operations by market and engagement scope.", href: "/global-payroll-services", icon: Users },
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
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow">THE OPERATIONS PARTNER FOR WHAT&apos;S NEXT</span>
              <h1>The work behind your growth. <em>Handled.</em></h1>
              <p className="hero-copy">JobReady Business Outsourcing brings people, process and practical technology together—so ambitious teams can deliver better service, strengthen their operations and grow with intention.</p>
              <div className="hero-actions">
                <a className="button-primary" href="mailto:Hello@jobreadybpo.com?subject=Discuss%20a%20JobReady%20engagement">Plan your next move <ArrowRight size={16} aria-hidden="true" /></a>
                <a className="button-secondary" href="tel:+919172712982">Speak with our team <ArrowUpRight size={15} aria-hidden="true" /></a><a className="button-secondary" href="https://wa.me/919172712982" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
              <p className="hero-note">B2B outsourcing · India-based delivery · International partnerships</p>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="art-halo">
                <div className="art-center"><span className="brand-mark"><i /><i /><i /><i /></span></div>
                <div className="art-node art-node-one"><span>01 / People</span>Ready teams, purposeful work</div>
                <div className="art-node art-node-two"><span>02 / Process</span>Clear workflows, careful handoffs</div>
                <div className="art-node art-node-three"><span>03 / Progress</span>Measured against your goals</div>
              </div>
            </div>
          </div>
        </section>

        <section className="proof-strip" aria-label="How JobReady works">
          <div className="wrap proof-inner">
            <span className="proof-intro">Designed around your operation</span>
            <span className="proof-item"><i className="proof-dot" /> Dedicated onboarding</span>
            <span className="proof-item"><i className="proof-dot" /> Clear service boundaries</span>
            <span className="proof-item"><i className="proof-dot" /> Flexible delivery models</span>
            <span className="proof-item"><i className="proof-dot" /> Human-led, tech-enabled</span>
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
