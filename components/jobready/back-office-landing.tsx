import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SiteShell } from "@/components/jobready/site-chrome"
import { flagshipContent } from "@/lib/jobready-back-office-flagships"
import { backOfficeDirectory, backOfficePages, backOfficePath, type BackOfficePage } from "@/lib/jobready-global-back-office"
import { siteUrl } from "@/lib/jobready-data"

const currencies: Record<string, string> = {
  "United States": "USD", "United Kingdom": "GBP", Australia: "AUD",
  "United Arab Emirates": "AED", Europe: "EUR", Canada: "CAD", Germany: "EUR",
  France: "EUR", Japan: "JPY", Singapore: "SGD", Switzerland: "CHF",
  Netherlands: "EUR", Sweden: "SEK", Ireland: "EUR", Italy: "EUR",
  Spain: "EUR", Austria: "EUR", Denmark: "DKK", Belgium: "EUR",
}

function describe(page: BackOfficePage) {
  return `Scope India-based support for ${page.audience.toLowerCase()}: ${page.workflow.toLowerCase()}.`
}

export function backOfficeMetadata(page: BackOfficePage): Metadata {
  const url = backOfficePath(page)
  const description = describe(page)
  return {
    title: { absolute: page.title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: page.title, description },
    twitter: { card: "summary", title: page.title, description },
  }
}

export function BackOfficeLanding({ page }: { page: BackOfficePage }) {
  const content = flagshipContent[page.id]
  const currency = currencies[page.area] ?? "USD"
  const url = siteUrl + backOfficePath(page)
  const subject = encodeURIComponent(`JobReady enquiry: ${page.title} (${currency})`)
  const faq = [
    content?.faq ?? ["What can we expect from the initial handoff?", `Start with a redacted example of the work. Agree how JobReady will prepare the following deliverable and how your reviewer will accept it: ${page.deliverable}.`],
    ["What information should we include in a quote request?", `Share your queue volume, software, working hours, approval owner and preferred start date. We can use these inputs to discuss a scoped quote in ${currency}.`],
  ]
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": url + "#service", name: page.title, url, description: describe(page), serviceType: page.group, areaServed: page.area, provider: { "@type": "Organization", name: "JobReady Business Outsourcing", url: siteUrl } },
      { "@type": "FAQPage", "@id": url + "#faq", mainEntity: faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
    ],
  }
  const related = backOfficePages.filter((item) => item.id !== page.id && item.group === page.group).slice(0, 4)
  return <SiteShell><main>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/global">Global</Link><Link href={backOfficeDirectory}>Back-Office Solutions</Link><span aria-current="page">{page.title}</span></nav>
      <p className="eyebrow">{page.area} · {page.group}</p>
      <h1>{content?.headline ?? page.title}</h1>
      <p className="lead">{describe(page)}</p>
      <div className="hero-actions">
        <a className="button-primary" href={`mailto:Hello@jobreadybpo.com?subject=${subject}`}>Request a {currency} quote <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="button-secondary" href={`https://wa.me/919172712982?text=${encodeURIComponent(`Hi JobReady, I’d like to discuss ${page.title}.`)}`}>Discuss on WhatsApp</a>
      </div>
    </div></section>
    <section className="page-content"><div className="wrap page-content-grid">
      <article className="content-main">
        {content?.sections.map(({ title, items }) => <section key={title}><h2>{title}</h2>{items.map(([label, body]) => <div key={label}><h3>{label}</h3><p>{body}</p></div>)}</section>)}
        <h2>Workflow and deliverable</h2>
        <h3>Work to scope</h3><p>{page.workflow}.</p>
        <h3>What your reviewer receives</h3><p>{page.deliverable}.</p>
        <h2>Plan the pilot</h2>
        <p>{page.pilot}</p>
        <ol className="capability-list">
          <li>Share a redacted sample and identify the system of record and business deadline.</li>
          <li>Agree who prepares, reviews and approves the work. Document any access and data-handling requirements.</li>
          <li>Review the sample output, unresolved items and turnaround. Use the pilot results to define ongoing coverage.</li>
        </ol>
        <h2>Frequently asked questions</h2>
        <div className="faq-list">{faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </article>
      <aside className="sidebar-card" aria-label="Related back-office solutions">
        <h2>Delivery from India</h2><p>Bangalore, Delhi, Patna, India</p>
        <h2>Related solutions</h2>
        <ul className="faq-list">{related.map((item) => <li key={item.slug}><Link href={backOfficePath(item)}>{item.title}</Link></li>)}</ul>
        <Link className="text-link" href={backOfficeDirectory}>Browse all back-office solutions</Link>
      </aside>
    </div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
  </main></SiteShell>
}
