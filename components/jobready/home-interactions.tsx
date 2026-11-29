"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Search } from "lucide-react"

export function Discovery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState(["", "", ""])
  const questions = [
    { label: "Company size", options: ["1–10 people", "11–50 people", "51–200 people", "201+ people"] },
    { label: "Region", options: ["UAE", "India", "Saudi Arabia", "UK & Europe", "USA", "Singapore", "Other"] },
    { label: "Core function", options: ["Accounting & tax support", "Travel & hospitality operations", "Recruitment", "Workspace & technology", "Other back-office work"] },
  ]
  const question = questions[step]
  const message = `Hi JobReady, I'd like a 15-minute discovery call. Company size: ${answers[0]}. Region: ${answers[1]}. Core function: ${answers[2]}.`
  return <>
    <button ref={trigger} type="button" className="button-primary" onClick={() => { setStep(0); dialog.current?.showModal() }}>Book a 15-Min Discovery Call <ArrowRight size={17} aria-hidden="true" /></button>
    <dialog ref={dialog} className="jr-discovery" aria-labelledby="discovery-title" onClose={() => trigger.current?.focus()}>
      <button type="button" className="button-secondary" onClick={() => dialog.current?.close()}>Close</button>
      <h2 id="discovery-title">Plan your discovery call</h2>
      <p aria-live="polite">Step {step + 1} of 3</p>
      <form onSubmit={(event) => { event.preventDefault(); if (step < 2 && answers[step]) setStep(step + 1) }}>
        <label key={question.label}>{question.label}
          <select autoFocus value={answers[step]} onChange={(event) => setAnswers(answers.map((value, index) => index === step ? event.target.value : value))}>
            <option value="">Select an option</option>
            {question.options.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <div className="hero-actions">
          {step > 0 && <button className="button-secondary" type="button" onClick={() => setStep(step - 1)}>Back</button>}
          {step < 2 ? <button className="button-primary" type="submit" disabled={!answers[step]}>Continue</button> : answers.every(Boolean) && <a className="button-primary" href={`https://wa.me/919172712982?text=${encodeURIComponent(message)}`}>Continue to WhatsApp</a>}
        </div>
      </form>
    </dialog>
  </>
}

const verticals = [
  { name: "Accounting & Tax", title: "Give finance a close it can review.", body: "Hand over reconciliations, bookkeeping and document preparation. Your finance owner or appointed adviser keeps authority over filings and sign-off.", items: ["Month-end close and exception reporting", "VAT and corporate tax evidence preparation", "Payroll inputs and reconciliations"], href: "/markets/uae/accounting" },
  { name: "Travel & Hospitality Ops", title: "Keep bookings moving from confirmation to departure.", body: "Give hotel, agency and DMC teams a dedicated queue for time-sensitive booking and distribution work.", items: ["Supplier confirmations and voucher preparation", "Booking amendments and escalations", "Hotel extranet and reservation checks"], href: "/travel-bpo-services-india" },
  { name: "Global Recruitment", title: "Move from role brief to an organised first week.", body: "Plan the records, owners and handoffs involved in hiring and supporting your team.", items: ["Role scoping and recruitment coordination", "Placement records and onboarding", "Timesheets and billing inputs"], href: "/staffing-back-office-outsourcing-india" },
  { name: "Co-Working & Tech", title: "Set up the tools and workspace your team needs.", body: "Coordinate workspace, access and technology workflows for an India-based delivery team.", items: ["Patna coworking enquiries", "Platform administration and managed support", "Role-based access and equipment planning"], href: "/jobready-tech-travel-platform-support" },
]

export function Verticals() {
  const [active, setActive] = useState(0)
  const current = verticals[active]
  return <>
    <div className="filter-row" role="tablist" aria-label="Service verticals" onKeyDown={(event) => {
      const next = event.key === "ArrowRight" ? (active + 1) % verticals.length : event.key === "ArrowLeft" ? (active + verticals.length - 1) % verticals.length : event.key === "Home" ? 0 : event.key === "End" ? verticals.length - 1 : null
      if (next === null) return
      event.preventDefault()
      setActive(next)
      document.getElementById(`jr-vertical-${next}`)?.focus()
    }}>
      {verticals.map(({ name }, index) => <button type="button" key={name} id={`jr-vertical-${index}`} role="tab" aria-controls="jr-vertical-panel" aria-selected={index === active} tabIndex={index === active ? 0 : -1} className={`filter-chip ${index === active ? "is-active" : ""}`} onClick={() => setActive(index)}>{name}</button>)}
    </div>
    <div className="jr-feature-panel" id="jr-vertical-panel" role="tabpanel" aria-labelledby={`jr-vertical-${active}`} tabIndex={0}>
      <div><h3>{current.title}</h3><p>{current.body}</p><Link className="text-link" href={current.href}>Explore {current.name} <ArrowRight size={16} aria-hidden="true" /></Link></div>
      <ul>{current.items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>
  </>
}

const costs = [
  ["Monthly salary per person", "salary"], ["Annual visa cost per person", "visa"],
  ["Annual insurance per person", "insurance"], ["Annual gratuity allowance per person", "gratuity"],
  ["Monthly JobReady fee per person", "pod"],
] as const
const initialCosts = { salary: "", visa: "", insurance: "", gratuity: "", pod: "" }

export function RoiCalculator() {
  const [currency, setCurrency] = useState("AED")
  const [size, setSize] = useState(1)
  const [market, setMarket] = useState("Dubai")
  const [values, setValues] = useState(initialCosts)
  const ready = values.salary !== "" && values.pod !== ""
  const inHouse = size * (12 * Number(values.salary) + Number(values.visa) + Number(values.insurance) + Number(values.gratuity))
  const pod = size * 12 * Number(values.pod)
  const difference = inHouse - pod
  const format = new Intl.NumberFormat("en", { style: "currency", currency, maximumFractionDigits: 0 })
  return <div className="jr-feature-panel">
    <div className="jr-inputs">
      <label>Comparison market<select value={market} onChange={(event) => {
        const next = event.target.value
        setMarket(next)
        setCurrency(next === "Dubai" ? "AED" : next === "London" ? "GBP" : next === "New York" ? "USD" : "INR")
        setValues(initialCosts)
      }}><option>Dubai</option><option>London</option><option>New York</option><option>India</option></select></label>
      <label>Currency<select value={currency} onChange={(event) => { setCurrency(event.target.value); setValues(initialCosts) }}>{["AED", "USD", "GBP", "INR"].map((code) => <option key={code}>{code}</option>)}</select></label>
      <label className="jr-wide">Team size <output>{size}</output><input type="range" min="1" max="10" value={size} onChange={(event) => setSize(Number(event.target.value))} /></label>
      {costs.map(([label, key]) => <label key={key}>{label}<input type="number" min="0" max="1000000000" step="any" inputMode="decimal" value={values[key]} onChange={(event) => {
        const input = event.target.value
        if (input === "" || (Number(input) >= 0 && Number(input) <= 1000000000)) setValues({ ...values, [key]: input })
      }} /></label>)}
    </div>
    <div className="jr-estimate" aria-live="polite">
      <h3>Annual estimate · {market}</h3>
      {ready ? <dl>{[
        ["In-house total", inHouse], ["JobReady total", pod],
        [difference >= 0 ? "Estimated savings" : "Additional JobReady cost", Math.abs(difference)],
      ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{format.format(Number(value))}</dd></div>)}</dl> : <p>Enter your salary and JobReady quote to compare annual costs.</p>}
      <p>Use your own costs in the selected currency. Optional overhead left blank counts as zero. This estimate uses no exchange-rate conversion.</p>
    </div>
  </div>
}

export type DirectoryEntry = { href: string; title: string; description: string; category: string }

export function CuratedDirectory({ entries }: { entries: DirectoryEntry[] }) {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [page, setPage] = useState(0)
  const categories = ["All", "UAE Tax & Audit", "Bookkeeping & Payroll", "Fractional CFO", "Industry Specific"]
  const filtered = entries.filter((entry) => (category === "All" || category === entry.category) && `${entry.title} ${entry.description}`.toLowerCase().includes(search.trim().toLowerCase()))
  const total = Math.ceil(filtered.length / 9)
  return <>
    <label className="search-box"><Search size={18} aria-hidden="true" /><span className="sr-only">Search services</span><input type="search" value={search} placeholder="Search services" onChange={(event) => { setSearch(event.target.value); setPage(0) }} /></label>
    <div className="filter-row" role="group" aria-label="Service categories">
      {categories.map((label) => <button className={`filter-chip ${category === label ? "is-active" : ""}`} key={label} type="button" aria-pressed={category === label} onClick={() => { setCategory(label); setPage(0) }}>{label}</button>)}
    </div>
    <p className="result-count" aria-live="polite">{filtered.length ? `Showing ${page * 9 + 1}–${Math.min((page + 1) * 9, filtered.length)} of ${filtered.length}` : "No services match your search."}</p>
    <div className="service-grid jr-curated-grid">{filtered.slice(page * 9, (page + 1) * 9).map(({ href, title, description }) => <Link className="service-card" href={href} key={href}><h3>{title}</h3><p>{description}</p></Link>)}</div>
    <div className="hero-actions">
      {total > 1 && <><button type="button" className="button-secondary" disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button><button type="button" className="button-secondary" disabled={page + 1 >= total} onClick={() => setPage(page + 1)}>Next</button></>}
      <Link className="button-primary" href="/services">View All 100+ Services <ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </>
}
