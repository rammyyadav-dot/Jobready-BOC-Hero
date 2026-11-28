export type Industry = {
  slug: string
  number: string
  name: string
  eyebrow: string
  title: string
  description: string
  needs: string[]
  buyer: string
  guardrail: string
  keywords: string[]
}

export const industries: Industry[] = [
  {
    slug: "technology-startups-gcc-outsourcing",
    number: "01",
    name: "Technology, startups & GCCs",
    eyebrow: "TECHNOLOGY & GLOBAL DELIVERY",
    title: "Scale technology operations with a delivery partner built for the details.",
    description: "Flexible business process, customer operations and technology support for startups, software companies and Global Capability Centre teams. Begin with a defined workflow; scale only when the operating model is proven.",
    needs: ["Business process outsourcing (BPO) and BPM", "IT service desk and application support", "Software testing, implementation support and documentation", "GCC launch, transition and managed operations planning", "Cybersecurity coordination and process support, within an agreed scope"],
    buyer: "Technology founders, COOs, CIOs, GCC leaders and transformation teams",
    guardrail: "Technology and security work is scoped to agreed capabilities, access controls and client policies. No certification, security outcome or service level is implied without written validation.",
    keywords: ["IT outsourcing services", "business process outsourcing company", "BPM services provider", "GCC setup and operations support", "IT help desk outsourcing", "software testing outsourcing", "application support services", "cybersecurity operations support", "outsourcing for startups", "managed technology services"],
  },
  {
    slug: "banking-financial-services-outsourcing",
    number: "02",
    name: "Banking & financial services",
    eyebrow: "BANKING, FINANCE & FINTECH",
    title: "Reliable operations support for financial services teams.",
    description: "Process-led administrative and customer operations support for commercial banking, insurance, capital markets, wealth management and fintech businesses—designed around your controls, approvals and risk requirements.",
    needs: ["Customer service and account administration", "Document handling and data quality workflows", "Insurance servicing and policy support", "Fintech customer operations and back office", "Reconciliation and reporting assistance under client controls"],
    buyer: "Banking operations, insurance servicing, fintech and financial operations leaders",
    guardrail: "Financial activity is limited to non-advisory, authorised operational support defined by contract. JobReady does not represent itself as a bank, insurer, broker, investment adviser or regulated financial institution.",
    keywords: ["banking process outsourcing", "financial services BPO", "insurance back office outsourcing", "fintech customer support outsourcing", "capital markets operations support", "wealth management back office support", "bank customer service outsourcing", "insurance claims processing support", "KYC document processing outsourcing", "financial data processing services"],
  },
  {
    slug: "retail-ecommerce-outsourcing",
    number: "03",
    name: "Trade, retail & e-commerce",
    eyebrow: "COMMERCE & CUSTOMER OPERATIONS",
    title: "Keep commerce moving from first question to post-purchase care.",
    description: "Customer experience, order administration and marketplace operations for wholesale and retail distributors, repair services and online marketplaces—coordinated around your catalogue, fulfilment partners and brand voice.",
    needs: ["Order, returns and refund workflow support", "Marketplace catalogue and listing administration", "Customer service across voice, email and chat", "Wholesale account and distributor support", "Repair booking, status updates and service coordination"],
    buyer: "E-commerce, retail, marketplace, wholesale and service operations leaders",
    guardrail: "Payment handling, refunds, consumer obligations and marketplace access remain subject to the merchant's controls, platform policies and written scope.",
    keywords: ["ecommerce customer service outsourcing", "retail BPO services", "order management outsourcing", "marketplace operations support", "ecommerce back office outsourcing", "returns and refund processing support", "wholesale distribution support services", "retail customer support outsourcing", "product catalogue management services", "online marketplace customer service"],
  },
  {
    slug: "healthcare-outsourcing-services",
    number: "04",
    name: "Healthcare & medical services",
    eyebrow: "HEALTHCARE OPERATIONS",
    title: "Patient-first administrative support for healthcare teams.",
    description: "Non-clinical contact centre and administrative workflows for hospitals, clinics, diagnostics, outpatient care and medical tourism—built around privacy, escalation and patient communication requirements.",
    needs: ["Appointment scheduling and patient contact centre support", "Diagnostic booking and non-clinical coordination", "Medical tourism enquiries and travel logistics support", "Referral, records and administrative workflow assistance", "Patient feedback, follow-up and service desk operations"],
    buyer: "Hospital, clinic, diagnostics, outpatient and medical travel operations teams",
    guardrail: "JobReady does not provide clinical care, diagnosis or medical advice. Any handling of health information, billing or patient records requires appropriate client authorisation, safeguards and jurisdiction-specific review.",
    keywords: ["healthcare BPO services", "hospital customer service outsourcing", "patient appointment scheduling outsourcing", "medical billing support services", "diagnostic centre back office support", "healthcare contact center outsourcing", "medical tourism operations support", "clinic administrative outsourcing", "patient support services outsourcing", "outpatient operations support"],
  },
  {
    slug: "tourism-hospitality-outsourcing",
    number: "05",
    name: "Tourism & hospitality",
    eyebrow: "TRAVEL, TOURISM & HOSPITALITY",
    title: "Travel-trained operations for every moment around the journey.",
    description: "Reservations, GDS/CRS support, guest communications, destination representation and back-office processes for hotels, travel agencies, airlines, tour operators and cultural or medical tourism brands.",
    needs: ["Reservations, ticketing and itinerary support", "Amadeus, Sabre, Galileo and CRS workflow assistance", "Hotel guest communications and rate administration", "Destination marketing, travel trade and representation", "Billing, refund and booking-data operations"],
    buyer: "Hotels, airlines, OTAs, travel agencies, tour operators, DMCs and tourism boards",
    guardrail: "Platform access, ticketing authority, travel documentation and regulated activities are validated with the client before delivery. Service availability and GDS credentials are confirmed for each engagement.",
    keywords: ["travel BPO services", "hospitality outsourcing company", "hotel reservations outsourcing", "airline customer support outsourcing", "tour operator back office services", "GDS ticketing support", "travel agency outsourcing", "destination marketing agency India", "medical tourism operations support", "hotel customer service outsourcing"],
  },
  {
    slug: "transport-logistics-outsourcing",
    number: "06",
    name: "Transport, logistics & warehousing",
    eyebrow: "LOGISTICS & SUPPLY CHAIN",
    title: "Operational visibility for the teams that keep goods moving.",
    description: "Customer service, shipment administration and documentation support for rail, road, aviation, freight, cold storage and supply chain operators—integrated with the tools and escalation paths your team already uses.",
    needs: ["Shipment status and customer enquiry handling", "Transport bookings and exception coordination", "Freight documentation and data-entry workflows", "Warehouse and inventory administration", "Cold-chain event escalation and service desk support"],
    buyer: "Carriers, freight forwarders, 3PLs, warehouses and supply chain operations teams",
    guardrail: "Operational support does not replace licensed transport, customs, safety or cold-chain responsibilities. System access, data handling and escalation responsibilities are agreed before launch.",
    keywords: ["logistics BPO services", "supply chain outsourcing", "freight customer service outsourcing", "transport back office outsourcing", "warehouse administration outsourcing", "shipment tracking support services", "3PL customer support outsourcing", "freight documentation processing", "aviation operations support services", "cold chain logistics support"],
  },
  {
    slug: "telecommunications-media-outsourcing",
    number: "07",
    name: "Telecommunications & media",
    eyebrow: "CONNECTIVITY & CONTENT",
    title: "Responsive support for always-on networks and media brands.",
    description: "Customer care, service desk and content operations for mobile and broadband networks, broadcasters, digital media platforms and content production teams.",
    needs: ["Subscriber and broadband customer support", "Service requests, billing enquiries and retention workflows", "Technical help desk and incident triage", "Content operations, metadata and moderation queues", "Campaign and production coordination support"],
    buyer: "Telecom operators, ISPs, broadcasters, digital publishers and production teams",
    guardrail: "Network control, regulated telecom activity, content rights and moderation policy remain with the authorised operator or publisher. Scope, controls and escalation are agreed in writing.",
    keywords: ["telecom BPO services", "telecom customer support outsourcing", "broadband technical support outsourcing", "mobile network customer service outsourcing", "media process outsourcing", "content operations outsourcing", "broadcast operations support", "subscriber care outsourcing", "telecom help desk services", "digital media back office support"],
  },
  {
    slug: "education-professional-services-outsourcing",
    number: "08",
    name: "Education & professional services",
    eyebrow: "EDUCATION & PROFESSIONAL OPERATIONS",
    title: "Thoughtful administrative support for learning and expertise-led teams.",
    description: "Admissions, learner support and business administration for schools, universities, coaching and tutoring providers, consultancies, legal practices and accounting firms.",
    needs: ["Admissions enquiries and student service desk", "Course, class and tutoring administration", "Consulting proposal and client coordination support", "Document, scheduling and accounting operations assistance", "Training content and hospitality programme coordination"],
    buyer: "Education administrators, consulting partners and professional practice leaders",
    guardrail: "JobReady provides administrative and operational support, not legal, accounting, educational accreditation or professional advice. Client review and applicable privacy safeguards remain essential.",
    keywords: ["education BPO services", "student support outsourcing", "school administration outsourcing", "university admissions support services", "coaching institute back office outsourcing", "professional services outsourcing", "consulting operations support", "legal administrative support outsourcing", "accounting back office outsourcing", "online tutoring customer support"],
  },
]

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug)
}
