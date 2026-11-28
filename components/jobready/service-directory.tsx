"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, Search } from "lucide-react"
import { getPillar, pages } from "@/lib/jobready-data"

const pillars = ["All services", "Global payroll & workforce", "Travel & hospitality operations", "Destination marketing & exhibitions", "Talent, training & technology"]

export function ServiceDirectory() {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState("All services")
  const matchingPages = useMemo(() => pages.filter((page) => {
    const matchesText = `${page.title} ${page.h1} ${page.tagline}`.toLowerCase().includes(query.trim().toLowerCase())
    const matchesPillar = selected === "All services" || getPillar(page.number) === selected
    return matchesText && matchesPillar
  }), [query, selected])

  return (
    <div className="directory">
      <div className="directory-tools">
        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Search service pages</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a capability, platform or outcome" />
          <kbd>FILTER</kbd>
        </label>
        <span className="result-count" aria-live="polite">{matchingPages.length} of {pages.length} services</span>
      </div>
      <div className="filter-row" role="group" aria-label="Filter services by category">
        {pillars.map((pillar) => <button key={pillar} className={`filter-chip${selected === pillar ? " is-active" : ""}`} type="button" aria-pressed={selected === pillar} onClick={() => setSelected(pillar)}>{pillar}</button>)}
      </div>
      {matchingPages.length ? <div className="service-grid">
        {matchingPages.map((page) => <article className="service-card" key={page.slug}>
          <div className="service-card-top"><span className="service-number">{String(page.number).padStart(2, "0")}</span><span className="service-category">{getPillar(page.number)}</span></div>
          <h3><Link href={`/${page.slug}`}>{page.h1}</Link></h3>
          <p>{page.tagline}</p>
          <Link className="text-link" href={`/${page.slug}`}>Explore service <ArrowRight size={15} aria-hidden="true" /></Link>
        </article>)}
      </div> : <p className="empty-results">No services match that search. Try a broader term or choose another category.</p>}
    </div>
  )
}
