import type { Metadata } from "next"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import Link from "next/link"
import { SiteShell } from "@/components/jobready/site-chrome"
import { keywords, siteUrl } from "@/lib/jobready-data"
import { industries } from "@/lib/jobready-industries"

export const metadata: Metadata = {
  title: "B2B SEO Keyword Plan",
  description: "Explore JobReady's 100 supplied high-intent keyword estimates alongside additional sector keyword targets for technology, finance, retail, healthcare, logistics, telecom and education.",
  robots: { index: false, follow: true },
  alternates: { canonical: `${siteUrl}/seo-keywords` },
}

const groups = [
  { name: "Global payroll, EOR & international workforce", range: [1, 25] },
  { name: "Business process outsourcing and customer operations", range: [26, 50] },
  { name: "Destination marketing, exhibitions & representation", range: [51, 75] },
  { name: "Recruitment, training, technology & workspace", range: [76, 100] },
]

export default function KeywordPlanningPage() {
  return <SiteShell><main>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><ChevronRight size={13} aria-hidden="true" /><span>SEO keyword plan</span></nav>
      <span className="eyebrow">SEARCH DEMAND & CONTENT PLANNING</span><h1>Build visibility where your buyers are searching.</h1>
      <p className="lead">A practical keyword map for JobReady Business Outsourcing: the 100 search themes supplied in the reference brief, plus additional industry targets for the sectors you want to reach.</p>
      <div className="hero-actions"><a className="button-primary" href="mailto:Hello@jobreadybpo.com?subject=SEO%20keyword%20planning">Plan a keyword review <ArrowUpRight size={15} aria-hidden="true" /></a></div>
    </div></section>
    <section className="page-content"><div className="wrap">
      <div className="disclaimer"><strong>Data note:</strong> The search volumes, difficulty and CPC below are reproduced from the supplied planning brief; they have not been verified against a live Google Keyword Planner account. Treat them as directional estimates, not an official Google export or guaranteed demand. Difficulty is not a Google Keyword Planner metric. The additional industry terms below are keyword targets only and have no volume estimate.</div>
      <div className="keyword-stats"><article><span>100</span><p>supplied keyword estimates</p></article><article><span>{industries.length}</span><p>industry keyword clusters</p></article><article><span>2</span><p>localized markets available</p></article></div>
      <h2 className="keyword-section-title">Supplied high-intent keyword shortlist</h2><p className="keyword-intro">The source brief groups these phrases into four service clusters and reports monthly search volume, intent, difficulty and estimated cost per click in USD.</p>
      {groups.map((group) => <section className="keyword-group" key={group.name}><h3>{group.name}</h3><div className="keyword-table-wrap"><table className="keyword-table"><caption className="sr-only">{group.name} keyword planning estimates</caption><thead><tr><th scope="col">#</th><th scope="col">Keyword</th><th scope="col">Monthly searches*</th><th scope="col">Intent</th><th scope="col">KD†</th><th scope="col">CPC estimate</th></tr></thead><tbody>{keywords.filter((item) => item.number >= group.range[0] && item.number <= group.range[1]).map((item) => <tr key={item.number}><td>{item.number}</td><td>{item.keyword}</td><td>{item.monthlySearches.toLocaleString("en-US")}</td><td><span className="intent-badge">{item.intent}</span></td><td>{item.difficulty}/100</td><td>${item.cpcUsd.toFixed(2)}</td></tr>)}</tbody></table></div></section>)}
      <h2 className="keyword-section-title">New industry keyword targets</h2><p className="keyword-intro">These commercial-intent themes extend the reference keyword map to the requested startup, GCC, technology and service-industry audiences. Prioritise them by customer interviews, Search Console data and current Keyword Planner results before assigning production targets.</p>
      <div className="sector-keyword-grid">{industries.map((industry) => <article className="sector-keyword-card" key={industry.slug}><span className="industry-number">{industry.number} / {industry.eyebrow}</span><h3><Link href={`/industries/${industry.slug}`}>{industry.name}</Link></h3><ul>{industry.keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}</ul><p>Search volume: not supplied. Validate by target country and language.</p></article>)}</div>
      <p className="keyword-footnote">*Reported monthly volume in the source brief; not live-verified. †Difficulty values are source estimates and not provided by Google Keyword Planner. CPC values are reported estimates, not a current bid forecast. Search demand varies by location, language, date range, match type and account configuration.</p>
    </div></section>
  </main></SiteShell>
}
