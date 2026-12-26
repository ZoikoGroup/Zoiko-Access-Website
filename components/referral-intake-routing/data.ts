export const JUMP_NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Who owns what", href: "#who-owns-what" },
  { label: "Journey", href: "#journey" },
  { label: "Information", href: "#information" },
  { label: "Routing", href: "#routing" },
  { label: "Evidence", href: "#evidence" },
  { label: "Decisions", href: "#decisions" },
  { label: "Exceptions", href: "#exceptions" },
  { label: "Messages", href: "#messages" },
  { label: "Systems", href: "#systems" },
  { label: "Controls", href: "#controls" },
  { label: "Readiness", href: "#readiness" },
  { label: "Location", href: "#location" },
  { label: "FAQ", href: "#faq" },
  { label: "Related", href: "#related" },
];

export const ACCOUNTABILITY_PARTIES = [
  {
    num: 1,
    side: "Sending",
    title: "Source clinician",
    description:
      "Clinical referral initiation, intended service and source content.",
    notEstablish: "Acceptance by another clinician or provider.",
    highlight: false,
  },
  {
    num: 2,
    side: "Sending",
    title: "Sending administration",
    description:
      "Allowed preparation, identity/destination validation and dispatch under approved procedure.",
    notEstablish: "Medical appropriateness or recipient decision.",
    highlight: false,
  },
  {
    num: 3,
    side: "Transport",
    title: "Transport / adapter",
    description: "Permitted delivery, transport evidence and declared scope.",
    notEstablish: "Operational intake, clinical review or clinical duty.",
    highlight: false,
  },
  {
    num: 4,
    side: "Receiving",
    title: "Receiving administration",
    description:
      "Intake recognition, operational logging and permitted assignment to the correct reviewer.",
    notEstablish: "Clinical suitability, acceptance or a booked appointment.",
    highlight: true,
  },
  {
    num: 5,
    side: "Receiving",
    title: "Authorized receiving reviewer",
    description:
      "Review and recorded decision within authority and service scope.",
    notEstablish:
      "Automatic transfer of unrelated responsibility or scheduling.",
    highlight: true,
  },
  {
    num: 6,
    side: "Receiving",
    title: "Follow-up owner",
    description:
      "Explicitly assigned next step according to approved local process.",
    notEstablish:
      "Completion of follow-up or clinical outcome by assignment alone.",
    highlight: true,
  },
];

export const LIFECYCLE_STAGES = [
  {
    title: "Prepared",
    description: "Authorized sending team prepares the record; no dispatch yet.",
    chips: ["Validate or revise", "Withdraw if permitted"],
  },
  {
    title: "Submitted",
    description: "Sending service records transmission attempt or release.",
    chips: ["Transport acknowledgment", "Failure", "Unknown"],
  },
  {
    title: "Transport acknowledged",
    description: "Transport reports the defined technical destination event.",
    chips: ["Operational receipt may follow — not guaranteed"],
  },
  {
    title: "Operationally received",
    description: "Receiver records intake recognition for that referral.",
    chips: ["Administrative review", "Permitted assignment", "Exception"],
  },
  {
    title: "Under clinical review",
    description: "Authorized receiving reviewer reports review has started.",
    chips: ["Accept", "Decline", "Request information", "Remain unknown"],
  },
  {
    title: "Decision recorded",
    description: "Authorized receiver explicitly records disposition and scope.",
    chips: ["Accepted", "Declined", "Information required", "Correction possible"],
  },
  {
    title: "Follow-up assigned",
    description:
      "Named responsible owner and scope recorded by the authoritative service.",
    chips: ["Follow-through", "Later updates", "Escalation — not completed yet"],
  },
];

export const BRANCH_SEMANTICS = [
  {
    title: "Information required",
    description:
      "No acceptance. Return to the permitted sender process; new evidence may resume review.",
  },
  {
    title: "Clinical decline",
    description:
      "Receiver decision within scope; responsible team handles approved next steps.",
  },
  {
    title: "Withdrawal / expiry",
    description:
      "Only the source records it; no inferred cancellation of any appointment.",
  },
  {
    title: "Unknown / conflict",
    description:
      "Show last verified concept and unresolved condition separately.",
  },
  {
    title: "Accepted → follow-up",
    description:
      "Only explicit assignment establishes the follow-up owner; appointment evidence is separate.",
  },
];

export const INFO_CATEGORIES = [
  {
    title: "Destination",
    description: "Intended verified facility or service identity.",
    note: "Approved directory; no public lookup of recipients.",
    icon: "/referral-intake-routing/icons/info-1.svg",
  },
  {
    title: "Reason / category",
    description: "Purpose described by the referring professional.",
    note: "Sender clinical authority; no free text field.",
    icon: "/referral-intake-routing/icons/info-2.svg",
  },
  {
    title: "Initiating authority",
    description: "Responsible sender and scoped permission.",
    note: "Verified in authorized service; no identity proof here.",
    icon: "/referral-intake-routing/icons/info-3.svg",
  },
  {
    title: "Lawful basis / permissions",
    description:
      "Appropriate purpose and applicable legal basis under approved process.",
    note: "No checkbox grants access.",
    icon: "/referral-intake-routing/icons/info-4.svg",
  },
  {
    title: "Relevant clinical context",
    description: "Only material needed for the purpose, under approved rules.",
    note: "No public symptoms or record text.",
    icon: "/referral-intake-routing/icons/info-5.svg",
  },
  {
    title: "Source reference",
    description: "Reference used in authorized systems for traceability.",
    note: "Source-owned; no identifiers shown.",
    icon: "/referral-intake-routing/icons/info-6.svg",
  },
  {
    title: "Attachments where necessary",
    description:
      "Permitted supplemental material required by the receiving process.",
    note: "Private channel; no file picker or uploads.",
    icon: "/referral-intake-routing/icons/info-7.svg",
  },
  {
    title: "No public data entry",
    description:
      "Do not enter any information on this page. These are explanations, not a form.",
    note: "",
    icon: "/referral-intake-routing/icons/info-8.svg",
    warn: true,
  },
];

export const ROUTING_STEPS = [
  {
    title: "Intended service",
    description: "Use the sender's documented, authorized intent.",
    tag: "Unresolved intent returns to sender",
    tagColor: "#B93A34",
    icon: "/referral-intake-routing/icons/route-1.svg",
  },
  {
    title: "Verified destination",
    description:
      "Match intended service and exact verified endpoint in the approved registry.",
    tag: "Mismatch blocks release",
    tagColor: "#B93A34",
    icon: "/referral-intake-routing/icons/route-2.svg",
  },
  {
    title: "Purpose and permission",
    description:
      "Check local authorization and required scope before transfer.",
    tag: "Missing authority blocks dispatch",
    tagColor: "#B93A34",
    icon: "/referral-intake-routing/icons/route-3.svg",
  },
  {
    title: "Completeness",
    description:
      "Check required fields or attachment presence under approved contract.",
    tag: "Incomplete request returns",
    tagColor: "#B93A34",
    icon: "/referral-intake-routing/icons/route-4.svg",
  },
  {
    title: "Dispatch and transport",
    description:
      "Route under approved rules and record the defined technical result.",
    tag: "No unknown-to-delivered promotion",
    tagColor: "#B93A34",
    icon: "/referral-intake-routing/icons/route-5.svg",
  },
  {
    title: "Receiving intake",
    description:
      "Record operational receipt and assign to an authorized reviewer.",
    tag: "No automatic clinical acceptance",
    tagColor: "#B93A34",
    icon: "/referral-intake-routing/icons/route-6.svg",
  },
  {
    title: "Clinical suitability",
    description:
      "Receiver decides within actual authority, separately from route checks.",
    tag: "Professional decision — no automated priority",
    tagColor: "#7657E8",
    icon: "/referral-intake-routing/icons/route-7.svg",
  },
];

export const EVIDENCE_GLOSSARY = [
  {
    title: "Prepared",
    source: "Sending source record",
    proves: "Prepared for permitted dispatch.",
    doesNotProve: "Sent.",
  },
  {
    title: "Submitted / sent",
    source: "Sending source release event",
    proves: "Left or initiated the outbound process.",
    doesNotProve: "Delivered or recognized.",
  },
  {
    title: "Transport acknowledged",
    source: "Transport contract and event",
    proves: "Reached technical endpoint / acknowledgment scope.",
    doesNotProve: "Intake record or clinician review.",
  },
  {
    title: "Operationally received",
    source: "Destination intake record",
    proves: "Receiving organization recognized it.",
    doesNotProve: "Review or acceptance.",
  },
  {
    title: "Review started",
    source: "Authorized review event",
    proves: "Responsible review has begun.",
    doesNotProve: "Decision or appointment.",
  },
  {
    title: "Accepted",
    source: "Explicit authorized decision",
    proves: "Receiving service accepted within scope.",
    doesNotProve: "Follow-up assigned, completed care or booking.",
  },
  {
    title: "Declined",
    source: "Explicit recipient decision",
    proves: "Recipient declined within scope.",
    doesNotProve: "New referral automatically sent.",
  },
  {
    title: "Needs information",
    source: "Receiver request event",
    proves: "Further information requested via permitted channel.",
    doesNotProve: "Acceptance or guaranteed outcome.",
  },
  {
    title: "Follow-up assigned",
    source: "Service assignment evidence",
    proves: "Named owner for defined next step.",
    doesNotProve: "Completed.",
  },
  {
    title: "Appointment confirmed",
    source: "Separate scheduling source",
    proves: "Source scheduler confirms booking.",
    doesNotProve: "Other care decisions or completed care.",
  },
  {
    title: "Unknown / stale / conflict",
    source: "Absent or inconsistent evidence",
    proves: "Current state cannot be established.",
    doesNotProve: "Automatically failed, canceled or successful.",
  },
];

export const EXCEPTION_ROWS = [
  {
    name: "Missing information",
    meaning: "Required information not established.",
    owner:
      "Receiving service identifies deficiency; sender responds through approved process.",
  },
  {
    name: "Invalid destination",
    meaning: "Endpoint or intended service mismatch.",
    owner:
      "Sender admin re-verifies; authorized sender reconfirms intent before any new transfer.",
  },
  {
    name: "Recipient unavailable",
    meaning: "Destination or receiving service not verified/reachable.",
    owner: "Approved contingency; no promised reroute.",
  },
  {
    name: "Duplicate",
    meaning: "Repeat message may reference same referral.",
    owner: "Source and integration team reconcile; no new referral assumed.",
  },
  {
    name: "Administrative rejection",
    meaning: "Validation or permitted transport fails.",
    owner: "Source administration resolves; not clinical decline.",
  },
  {
    name: "Clinical decline",
    meaning: "Receiver explicitly declines.",
    owner: "Authorized receiving clinician; origin handles next steps.",
  },
  {
    name: "Expired / stale",
    meaning: "Evidence age or authority no longer sufficient.",
    owner: "Source verifies status; do not assume decision.",
  },
  {
    name: "Source unavailable",
    meaning: "Authoritative evidence cannot be retrieved.",
    owner: "Source operations investigates; no invented status.",
  },
  {
    name: "Disputed / contradictory",
    meaning: "Sources disagree or event version conflicts.",
    owner: "Responsible owner reconciles with documented authority.",
  },
  {
    name: "Late / replayed event",
    meaning: "Older or duplicated record arrives later.",
    owner: "Integration owner checks scope, version, idempotency.",
  },
  {
    name: "Identity mismatch",
    meaning: "Entity linkage not verified.",
    owner: "Authorized identity process; no automatic merge.",
  },
];

export const HYPOTHETICAL_MESSAGES = [
  {
    title: "Referral sent",
    description: "Dispatch recorded by sending organization.",
    note: "Sent only — not receipt or acceptance",
  },
  {
    title: "Referral received",
    description: "Receiver recorded operational recognition.",
    note: "No reviewer decision implied",
  },
  {
    title: "Review underway",
    description: "Authorized reviewer recorded review start.",
    note: "No promised decision or appointment",
  },
  {
    title: "Decision recorded",
    description: "Receiving source recorded a disposition.",
    note: "Private authorized service only",
  },
  {
    title: "Follow-up assigned",
    description: "Named assignment recorded.",
    note: "No care outcome implied",
  },
  {
    title: "Appointment confirmed",
    description: "Separate scheduler confirmed under source rule.",
    note: "No clinical suitability claim",
  },
];

export const PRIVACY_ROLE_ROWS = [
  {
    role: "Patient",
    detail:
      "Education only; no referral status lookup, identity details or record view.",
  },
  {
    role: "Caregiver / guardian",
    detail:
      "No status access because of relationship alone; verified delegation or separate authority in an approved service.",
  },
  {
    role: "Sender & receiver",
    detail: "No record dispatch or clinical decision control here.",
  },
  {
    role: "Institutional evaluator",
    detail: "Generic checklist and published links only.",
  },
  {
    role: "All readers",
    detail:
      "No names, referral identifiers, reasons, dates, medical details, attachments or clinical chat.",
  },
];

export const SYSTEM_EVENTS = [
  {
    code: "sender.submitted",
    desc: "Source-reported dispatch; transport not inferred.",
  },
  {
    code: "transport.acknowledged",
    desc: "Contract-specific technical acknowledgment; intake not inferred.",
  },
  {
    code: "receiver.intake_recorded",
    desc: "Operational recognition explicitly recorded by receiving service.",
  },
  {
    code: "receiver.review_started",
    desc: "Review explicitly recorded by authorized receiving reviewer.",
  },
  {
    code: "receiver.decision_recorded",
    desc: "Authorized source and scope specify accept, decline or information request.",
  },
  {
    code: "followup.assigned",
    desc: "Separate owner assignment and scope evidence.",
  },
  {
    code: "scheduler.confirmed",
    desc: "Separate scheduling source evidence; no actual booking created here.",
  },
  {
    code: "evidence.corrected / disputed",
    desc: "Authoritative version and recorded correction; conflict unresolved until verified.",
  },
];

export const RISK_CONTROLS = [
  {
    title: "Verified recipient",
    description:
      "Current destination, purpose, role authority and service scope.",
    notClaimed: "No automatic matching claimed",
    banner: "/referral-intake-routing/icons/ctrl-1.svg",
  },
  {
    title: "Least privilege",
    description:
      "Identity and permission rules appropriate to role and purpose.",
    notClaimed: "No sign-in or access grant",
    banner: "/referral-intake-routing/icons/ctrl-2.svg",
  },
  {
    title: "Event integrity",
    description:
      "Authenticated positive evidence, source binding and version reconciliation.",
    notClaimed: "No live statuses",
    banner: "/referral-intake-routing/icons/ctrl-3.svg",
  },
  {
    title: "Retry & duplicates",
    description:
      "Idempotency, bounded retries, failure owner and reconciliation.",
    notClaimed: "No resend controls",
    banner: "/referral-intake-routing/icons/ctrl-4.svg",
  },
  {
    title: "Audit & oversight",
    description:
      "Traceable decisions and access, retention and correction under governance.",
    notClaimed: "No audit logs exposed",
    banner: "/referral-intake-routing/icons/ctrl-5.svg",
  },
  {
    title: "Incident response",
    description:
      "Owner, escalation and approved containment and notification process.",
    notClaimed: "No certification or SLA claim",
    banner: "/referral-intake-routing/icons/ctrl-6.svg",
  },
];

export const STAKEHOLDER_VALUE = [
  {
    title: "Referral operations",
    description:
      "Where administrative checks, receiver intake and exception ownership fit.",
    dark: true,
  },
  {
    title: "Clinical team",
    description:
      "How decision authority and assignment stay distinguishable.",
    dark: false,
  },
  {
    title: "IT / governance",
    description:
      "Evidence, scoped exchange, source responsibility and incident readiness.",
    dark: false,
  },
  {
    title: "Patients / caregivers",
    description:
      "Why a sent referral may not yet mean a review, acceptance or visit.",
    dark: false,
  },
  {
    title: "Executive buyer",
    description:
      "Assess requirements before any commercial or technical commitment.",
    dark: false,
  },
];

export const EVALUATION_CHECKLIST = [
  {
    q: "Which participating organizations and services are in scope?",
    with: "Review with: Product, institution and Legal",
  },
  {
    q: "Who authorizes initiation and dispatch?",
    with: "Review with: Sending service",
  },
  {
    q: "Who acknowledges operational receipt?",
    with: "Review with: Receiving service",
  },
  {
    q: "Who reviews and decides suitability?",
    with: "Review with: Clinical Safety / receiving organization",
  },
  {
    q: "How are information requests, decline and withdrawal handled?",
    with: "Review with: Clinical and administration leads",
  },
  {
    q: "Can source evidence be reconciled?",
    with: "Review with: IT / security",
  },
  {
    q: "How are patients and caregivers notified?",
    with: "Review with: Privacy and care owners",
  },
  {
    q: "What are the incident and rollback procedures?",
    with: "Review with: Security, QA and operations",
  },
  {
    q: "Is institutional business contact verified?",
    with: "Review with: Partnerships",
  },
];

export const READONLY_ROLES = [
  {
    role: "Patient / caregiver",
    description:
      "May read only; no referral status, identity inference or appointment controls.",
  },
  {
    role: "Sender · receiver · reviewer · admin",
    description:
      "Role descriptions only; no permissions, queue or administration controls.",
  },
  {
    role: "Evaluator / anonymous",
    description: "Public content, approved related links and education.",
  },
  {
    role: "Stale or invalid context",
    description: "Local service status could not be verified. Continue exploring.",
  },
  {
    role: "Verified contact",
    description:
      "Inquiry guidance appears only when an approved staffed route is current.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "What is referral intake and routing?",
    a: "Intake is a receiving service's handling of an authorized referral. Routing helps it reach the intended verified destination. Neither substitutes for the receiving professional's decision.",
  },
  {
    q: "Does delivery mean acceptance?",
    a: "No. Technical delivery shows only the event defined by transport. Operational receipt and clinical acceptance require separate evidence from the receiving side.",
  },
  {
    q: "Who reviews referral suitability?",
    a: "The appropriately authorized receiving professional or service, within its approved responsibilities.",
  },
  {
    q: "Can I submit or track my referral here?",
    a: "No. This public page is informational. Use your responsible care provider's approved channel for a specific referral.",
  },
  {
    q: "Does an accepted referral guarantee an appointment?",
    a: "No. Only the responsible scheduling source can confirm a booking. Acceptance and scheduling are separate.",
  },
  {
    q: "Does Zoiko Access decide urgency?",
    a: "This page does not assess urgency or prioritize patient care. Clinical judgment belongs to the responsible professionals.",
  },
  {
    q: "What if more information is needed?",
    a: "The authorized receiver requests clarification through its approved process. A request for more information is not acceptance.",
  },
  {
    q: "Who handles an invalid destination?",
    a: "The responsible sending team verifies the destination and follows its approved process. Routing does not select a different clinical service by itself.",
  },
  {
    q: "Can a caregiver see status?",
    a: "Only where a separate authorized service verifies identity, delegation or other valid authority and permissions. Not on this public page.",
  },
  {
    q: "What happens if status is missing or disputed?",
    a: "The responsible organization reconciles the source evidence. Missing or inconsistent status does not prove success, decline or cancellation.",
  },
  {
    q: "Is the referral service active in my area?",
    a: "This page does not establish local operational availability. Capabilities depend on verified participating services and approvals.",
  },
  {
    q: "How can an institution explore participation?",
    a: "Review the institutional evaluation questions and related overview. Use separate business inquiry guidance only when a verified route is published.",
  },
];

export const RELATED_ITEMS = [
  {
    title: "Hospitals & Clinics",
    description: "The parent overview for institutional pathways.",
    href: "/hospitals-clinics",
    icon: "/referral-intake-routing/icons/rel-1.svg",
    verify: false,
  },
  {
    title: "Scheduling & patient access",
    description: "Why acceptance and booking are separate.",
    href: "/scheduling-patient-access",
    icon: "/referral-intake-routing/icons/rel-2.svg",
    verify: true,
  },
  {
    title: "Institutional coordination",
    description: "Handoffs between organizations.",
    href: "/institutional-coordination",
    icon: "/referral-intake-routing/icons/rel-3.svg",
    verify: true,
  },
  {
    title: "EHR interoperability",
    description: "How source systems keep their authority.",
    href: "/ehr-interoperability",
    icon: "/referral-intake-routing/icons/rel-4.svg",
    verify: true,
  },
];
