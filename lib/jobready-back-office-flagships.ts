export const flagshipContent: Record<number, { headline: string; sections: { title: string; items: [string, string][] }[]; faq: [string, string] }> = {
  1: {
    headline: "Outsourced back-office staffing in India for US startups",
    sections: [
      { title: "Build coverage around your US operating day", items: [
        ["Compare the full cost", "List the salary, payroll charges, benefits, equipment and management hours for a US hire. Compare those inputs with an India delivery quote at the same workload and coverage."],
        ["Agree overlap and handoffs", "Choose a window in your US time zone for approvals. Agree which issues go to Slack, which belong in the ticket queue and who responds outside overlap."],
      ] },
      { title: "Delegate one queue before adding another", items: [
        ["SaaS billing and receivables", "Reconcile subscription invoices with payouts, flag failed payments and route disputes or credits to your finance approver."],
        ["CRM and onboarding", "Apply your duplicate-handling and field-update rules. Maintain a customer onboarding checklist with assigned owners and next actions."],
        ["Executive operations", "Coordinate meeting materials and action logs using approved access, and reserve commitments and sensitive decisions for leadership."],
      ] },
      { title: "Choose a delivery model and access boundary", items: [
        ["Dedicated staffing or managed team", "Use dedicated staffing when your managers assign work directly. Scope a managed team when you want a documented queue, quality review and reporting cadence."],
        ["Security and intellectual property", "Scope tool access, audit trails, file sharing and offboarding in writing. Ask for evidence for any assurance or certification your procurement process requires."],
      ] },
    ],
    faq: ["How can we compare savings?", "Use equivalent coverage and workload on both sides. Include software, equipment, supervision and transition costs in your comparison, then confirm the result against a written quote."],
  },
  2: {
    headline: "Finance and accounting outsourcing in India for UK SMEs",
    sections: [
      { title: "Build a finance handoff around your UK close", items: [
        ["Set up the bookkeeping queue", "Use an approved workflow in your accounting system, such as Xero, QuickBooks or Sage. Define bank-feed review, document naming, exception handling and sign-off."],
        ["Prepare VAT and payroll inputs", "Gather supporting records for your authorised UK adviser. Agree who checks VAT evidence and who approves any MTD, CIS or PAYE submissions."],
      ] },
      { title: "Define monthly accounting deliverables", items: [
        ["Bank and currency reconciliation", "Match GBP and foreign-currency statements to the approved ledger and flag transfers or rate differences for review."],
        ["Accounts payable and supplier matching", "Match supplier statements to invoices, credits and payments. Send discrepancies and payment approvals to your finance owner."],
        ["Management accounts", "Prepare reconciled inputs for the P&L, balance sheet and cash-flow report. Agree the format and what qualifies as a material variance."],
      ] },
      { title: "Review the first close together", items: [["Preparer and reviewer responsibilities", "Test a prior month using redacted records, document review notes and agree the evidence needed before a close pack is accepted."]] },
    ],
    faq: ["Who approves statutory returns?", "Your UK business or appointed adviser retains statutory decisions and sign-off. JobReady’s scope covers agreed preparation, reconciliation and reporting inputs."],
  },
  3: {
    headline: "Back-office BPO services in India for Australian businesses",
    sections: [
      { title: "Design coverage around Australian business hours", items: [["Sydney and Melbourne handoffs", "Define deadlines in Sydney or Melbourne local time and account for daylight-saving changes when scheduling India coverage."], ["Measure turnaround from a clear cut-off", "Agree when the clock starts, how incomplete records are handled and which priority cases need immediate local review."]] },
      { title: "Scope high-volume operations", items: [["Orders and logistics", "Validate orders against approved data, match shipping records and route fulfilment exceptions to the carrier or warehouse owner."], ["Accounts administration", "Prepare reconciliations in the agreed accounting system and gather evidence for your BAS reviewer."], ["Ticketing and claims support", "Index documents and route cases using your policies. Keep claim decisions with authorised staff."]] },
      { title: "Agree performance and privacy controls", items: [["Measure quality in the pilot", "Agree a sample size and error definition. Define role-based access, retention and approved handling with your authorised privacy owner."]] },
    ],
    faq: ["How do we set service levels?", "Start with measured pilot volumes and exceptions, then agree target turnaround and accuracy in writing. Document any dependencies on local approvals."],
  },
  4: {
    headline: "Remote staffing from India for UAE companies",
    sections: [
      { title: "Define the UAE workday and staffing scope", items: [["Scope role and coverage together", "Specify local operating hours, weekly working days, approval windows and the handoff for urgent supplier or customer cases."], ["Compare models and responsibilities", "Review the delivery agreement with your local adviser and clarify which party owns employment, payroll, client approvals and system access."]] },
      { title: "Select the first role to staff", items: [["Finance support", "Give a candidate an anonymised reconciliation or invoice-matching task for the tools in your workflow, such as Zoho Books or Tally."], ["Business, hospitality and property operations", "Define supplier follow-up, extranet checks or listing records, with permission boundaries for price and booking changes."], ["Recruitment and data operations", "Set stages for sourcing, records maintenance and review. Agree who makes selection decisions and what data can be shared."]] },
      { title: "Test readiness before onboarding", items: [["Use a role-specific work sample", "Score the sample, confirm permissions and agree daily supervision before the first live handoff."]] },
    ],
    faq: ["Can a team cover Dubai and Abu Dhabi hours?", "Share your local working days, shift times and handoff cut-offs. Coverage and onboarding dates are confirmed in the written scope."],
  },
  5: {
    headline: "White-label accounting outsourcing in India for US CPA firms",
    sections: [
      { title: "Extend capacity within your firm’s review process", items: [["Define representation and communications", "Agree firm branding, approved email access and who may contact clients. Record confidentiality and client-contact commitments in the engagement."], ["Plan recurring work and seasonal capacity", "Separate monthly clients from tax-season surges, then agree due dates and reviewer bandwidth before assigning more ledgers."]] },
      { title: "Specify white-label deliverables", items: [["QuickBooks write-up", "Prepare monthly bookkeeping inputs using your approved configuration and route unmatched transactions to the assigned reviewer."], ["Cleanup and catch-up", "Start with the oldest unresolved period, tie closing to opening balances and record any items requiring an approved adjustment."], ["Tax workpaper organisation", "Index supplied documents, build trial-balance support and log missing evidence for your US practitioner."]] },
      { title: "Scope access and sign-off", items: [["Work in approved systems", "Agree the use of your controlled workspace or approved remote access, limit permissions per client and document revocation at the end of the engagement."]] },
    ],
    faq: ["Can JobReady communicate directly with our clients?", "Your firm decides who communicates externally. Agree permitted contact, branding and review steps as part of the scope."],
  },
}
