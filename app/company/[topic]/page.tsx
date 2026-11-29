import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteShell } from "@/components/jobready/site-chrome"

const topics = {
  about: {
    title: "Why JobReady",
    sections: [
      ["Back-office support built around your workflow", "JobReady supports travel, hospitality and other service businesses with dedicated operations, staffing administration and payroll coordination. Work is delivered from Bangalore, Delhi, Patna, India."],
      ["Know who owns each step", "Begin with a defined queue and a sample of the expected output. Agree which decisions stay with your team, how exceptions are escalated and what the pilot will measure."],
    ],
  },
  leadership: {
    title: "Leadership & Team",
    sections: [["Speak to JobReady leadership", "For an executive introduction or to identify the delivery lead for your engagement, contact JobReady. Include your market and the workflow you want to discuss."]],
  },
  careers: {
    title: "Careers",
    sections: [["Introduce yourself", "Interested in travel operations, customer support, finance administration or back-office delivery? Email your area of interest, relevant experience and preferred work location. Ask the team about current openings."]],
  },
  media: {
    title: "Press & Media",
    sections: [["Media enquiries", "For interview requests, company information or approved brand assets, email JobReady with your publication, deadline and topic."]],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["Website and enquiries", "This site is operated by JobReady Business Outsourcing (OPC) Private Limited. When you contact us, we use the information you choose to provide to review and respond to the enquiry. Please share only the contact and business information needed at this stage."],
      ["External services", "Links to WhatsApp and social profiles open services operated by their respective providers. The Cookie Policy explains the analytics integration configured by this site."],
      ["Privacy requests", "Email JobReady at Hello@jobreadybpo.com to ask about information you shared or request an update or removal. Include enough context to help us locate your message."],
    ],
  },
  terms: {
    title: "Terms of Service",
    sections: [
      ["Website information and enquiries", "Service descriptions explain the work you can discuss with JobReady. A website enquiry starts a conversation about availability, scope and pricing."],
      ["Engagement terms", "The written engagement agreement confirms deliverables, fees, service hours, approval ownership, confidentiality and other terms for your project. Contact us for the terms that apply to your scope."],
    ],
  },
  cookies: {
    title: "Cookie Policy",
    sections: [
      ["Analytics", "This website includes Vercel Web Analytics in production to understand site usage. Browser storage and analytics practices on external services are covered by those providers’ own policies."],
      ["Browser controls", "Use your browser settings to review, remove or restrict cookies and site storage. Contact JobReady for questions about this website."],
    ],
  },
  security: {
    title: "Security & Compliance",
    sections: [
      ["Agree controls before launch", "Discuss role-based access, approval ownership, confidentiality, handling of sensitive records and incident escalation before granting a delivery team access."],
      ["Procurement and due diligence", "Share any requirements for SOC 2 reports, ISO certification, GDPR-related contract terms or other evidence. JobReady can confirm the documentation available for the proposed engagement."],
    ],
  },
} as const

type Topic = keyof typeof topics
type Props = { params: Promise<{ topic: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(topics).map((topic) => ({ topic }))
}

async function getTopic(params: Props["params"]) {
  const { topic } = await params
  if (!Object.hasOwn(topics, topic)) notFound()
  return { slug: topic, ...topics[topic as Topic] }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, slug, sections } = await getTopic(params)
  return { title, alternates: { canonical: `/company/${slug}` }, description: sections[0][1] }
}

export default async function CompanyPage({ params }: Props) {
  const { title, sections } = await getTopic(params)
  return <SiteShell><main>
    <section className="page-hero"><div className="wrap page-hero-inner">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-current="page">{title}</span></nav>
      <h1>{title}</h1>
    </div></section>
    <section className="page-content"><div className="wrap content-main">
      {sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
      <a className="button-primary" href={`mailto:Hello@jobreadybpo.com?subject=${encodeURIComponent(`JobReady: ${title}`)}`}>Contact JobReady</a>
    </div></section>
  </main></SiteShell>
}
