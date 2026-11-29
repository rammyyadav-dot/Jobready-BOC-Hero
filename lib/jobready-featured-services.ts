export const featuredServices = [
  {
    slug: "back-office-outsourcing-india",
    title: "Back-Office Outsourcing Services in India",
    description: "Build a dedicated India-based back-office team for recurring admin, CRM updates, reporting and workflow support.",
    audience: "Operations leaders and growing service businesses",
    outcome: "Give recurring work a clear owner.",
    deliverables: [
      ["Administration queues", "Process agreed records, organise documents and track pending actions in a shared queue."],
      ["CRM and data upkeep", "Update approved fields, flag duplicates for review and log changes in your existing systems."],
      ["Operations reporting", "Summarise completed work, ageing items and exceptions for your process owner."],
    ],
    handoff: "Share one recurring queue and a sample of completed work. Agree the checklist, access and escalation rules, then review a pilot batch before expanding.",
    question: "Can we start with one workflow?",
    answer: "Yes. Start with a defined queue, a named reviewer and an agreed turnaround. Use the pilot results to decide whether to add more work.",
  },
  {
    slug: "travel-bpo-services-india",
    title: "Travel BPO Services in India",
    description: "Back-office support for travel agencies, tour operators and DMCs, including supplier confirmations, vouchers, amendments and scoped GDS workflows.",
    audience: "Travel agencies, tour operators and DMCs",
    outcome: "Keep bookings moving from confirmation to departure.",
    deliverables: [
      ["Supplier confirmations", "Chase outstanding confirmations and record booking references, room details and deadlines."],
      ["Vouchers and purchase orders", "Prepare vouchers and LPOs from confirmed details and route mismatches to your team."],
      ["Amendments and GDS support", "Log changes and cancellation deadlines. Handle GDS steps only within approved access and workflows."],
    ],
    handoff: "Share a sample booking file, supplier escalation rules and the systems involved. Walk through a confirmation, a voucher and an amendment before opening the live queue.",
    question: "Who authorises refunds and booking changes?",
    answer: "Your team defines approval limits. JobReady can prepare the request, record the supplier response and escalate cases that require authorisation.",
  },
  {
    slug: "hospitality-back-office-services",
    title: "Hospitality Back-Office Outsourcing",
    description: "Hotel back-office support for OTA and bedbank extranet updates, reservation administration and documented escalations.",
    audience: "Hotels, resorts and accommodation operators",
    outcome: "Keep listings and reservations aligned with hotel instructions.",
    deliverables: [
      ["Extranet maintenance", "Apply approved room descriptions, policies and content across assigned OTA and bedbank extranets."],
      ["Reservation checks", "Compare incoming reservations with the property’s records and flag booking or guest-detail mismatches."],
      ["Rate and inventory exceptions", "Log approved updates and escalate rate discrepancies, stop-sales and inventory conflicts to the hotel owner."],
    ],
    handoff: "Start with a property list, assigned channels and an approval matrix. Validate sample changes with the hotel’s revenue or reservations team.",
    question: "Does JobReady set room rates?",
    answer: "The hotel retains commercial and inventory decisions. JobReady can apply authorised updates and record exceptions for the responsible team.",
  },
  {
    slug: "staffing-back-office-outsourcing-india",
    title: "Staffing Back-Office Outsourcing in India",
    description: "Support for staffing agencies that need timesheet checks, placement administration and billing preparation.",
    audience: "Staffing agencies and contingent workforce teams",
    outcome: "Move approved hours from submission to billing.",
    deliverables: [
      ["Placement administration", "Maintain placement records, start dates and onboarding checklists in your approved tools."],
      ["Timesheet checks", "Reconcile submitted hours against authorised timesheets and flag late approvals or rate mismatches."],
      ["Billing preparation", "Compile approved hours and billing inputs for invoice review, with an exception log for disputed items."],
    ],
    handoff: "Provide a sample placement, rate sheet and weekly cut-off. Agree who approves timesheets and who clears billing exceptions.",
    question: "Can we use our current staffing software?",
    answer: "The scope can be designed around your current systems. Confirm role-based access, the hand-off format and which records your team must approve.",
  },
  {
    slug: "payroll-administration-outsourcing-india",
    title: "Payroll Administration Outsourcing in India",
    description: "India-based payroll administration support for input checks, reconciliation and documented approval handoffs.",
    audience: "Finance, HR and payroll operations teams",
    outcome: "Give your payroll approver a clean, traceable input file.",
    deliverables: [
      ["Payroll input preparation", "Assemble agreed attendance, joiner, leaver and adjustment inputs against the payroll calendar."],
      ["Pre-run reconciliation", "Flag missing approvals, unexpected changes and mismatches against the agreed source records."],
      ["Approval and reporting handoffs", "Deliver a review file and exception log to your authorised payroll owner or provider."],
    ],
    handoff: "Agree the payroll calendar, data access, reconciliation checklist and sign-off owner. Test the handoff against a sample cycle.",
    question: "Who signs off payroll and handles statutory filings?",
    answer: "Your organisation or its appointed payroll provider retains approval, disbursement and statutory responsibilities. JobReady’s administrative scope is agreed in writing.",
  },
]

export function getFeaturedService(slug: string) {
  return featuredServices.find((service) => service.slug === slug)
}
