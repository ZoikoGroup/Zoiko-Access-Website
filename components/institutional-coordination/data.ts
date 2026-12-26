export interface ServeCard {
  title: string;
  description: string;
  cta: string;
  href: string;
  image: string;
  imageAlt: string;
  icon: string;
}

export interface WorkflowCard {
  title: string;
  description: string;
  owner: string;
  linkLabel: string;
  href: string;
  icon: string;
}

export interface StatusItem {
  label: string;
  labelColor: string;
  pillBg: string;
  pillBorder: string;
  dotColor: string;
  description: string;
  owner: string;
}

export const SERVE_CARDS: ServeCard[] = [
  {
    title: "Hospital & clinic networks",
    description:
      "Understand how multiple sites could coordinate authorized service information and handoffs while retaining local control.",
    cta: "Review workflows",
    href: "#coordination-workflows",
    image: "/institutional-coordination/serve-hospitals.webp",
    imageAlt: "Hospital and clinic network buildings",
    icon: "/institutional-coordination/icons/serve-1.svg",
  },
  {
    title: "Operations & care coordination teams",
    description:
      "See how requests, acknowledgment, decisions and next actions differ.",
    cta: "Review handoff model",
    href: "#handoff-model",
    image: "/institutional-coordination/serve-teams.webp",
    imageAlt: "Operations and care coordination teams collaborating",
    icon: "/institutional-coordination/icons/serve-2.svg",
  },
  {
    title: "Technology, privacy & governance teams",
    description:
      "Review the role of source systems, permissions, evidence and approval.",
    cta: "Review interoperability",
    href: "#interoperability",
    image: "/institutional-coordination/serve-partners.webp",
    imageAlt: "Technology, privacy and governance teams",
    icon: "/institutional-coordination/icons/serve-3.svg",
  },
];

export const WORKFLOW_CARDS: WorkflowCard[] = [
  {
    title: "Scheduling & patient access",
    description:
      "A request can identify a proposed next step. Availability and confirmation must come from the responsible scheduling service; a requested visit is not booked.",
    owner: "Facility / scheduler",
    linkLabel: "Read status example",
    href: "#status-and-exceptions",
    icon: "/institutional-coordination/icons/wf-1.svg",
  },
  {
    title: "Referral intake & routing",
    description:
      "A referral may be prepared and transferred through an authorized channel. A receiving team must acknowledge, review and decide separately.",
    owner: "Receiving qualified team",
    linkLabel: "Review the two-lane handoff",
    href: "#handoff-model",
    icon: "/institutional-coordination/icons/wf-2.svg",
  },
  {
    title: "Discharge & transition support",
    description:
      "A sending team can communicate an authorized next-step handoff. Receiving review and the next-action owner must be explicit; unresolved transfers are exceptions.",
    owner: "Responsible clinical, sending and receiving teams",
    linkLabel: "Review exception handling",
    href: "#status-and-exceptions",
    icon: "/institutional-coordination/icons/wf-3.svg",
  },
];

export const STATUS_ITEMS: StatusItem[] = [
  {
    label: "Not started",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description: "No authorized handoff has been initiated.",
    owner: "Originating team; follow local process",
  },
  {
    label: "Prepared",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description:
      "A source team has prepared a handoff; it has not been sent.",
    owner: "Sending team; verify local authorization",
  },
  {
    label: "Transmission pending",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "A transfer outcome has not been verified.",
    owner: "Transport owner; reconcile approved channel",
  },
  {
    label: "Transmitted",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description: "Transport recorded as sent; acceptance not known.",
    owner: "Sending/transport; await receiving evidence",
  },
  {
    label: "Acknowledged",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description: "Receiving service has recorded receipt.",
    owner: "Receiver; review status only if source says so",
  },
  {
    label: "Review pending",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "A receiving team has not recorded a decision.",
    owner: "Receiver; use authorized process",
  },
  {
    label: "Accepted",
    labelColor: "#4267D5",
    pillBg: "#E8EEFC",
    pillBorder: "#C8D3F2",
    dotColor: "#4267D5",
    description: "Receiving team has recorded acceptance.",
    owner: "Receiver; record next owner separately",
  },
  {
    label: "Declined",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description: "Receiving team has recorded a decline.",
    owner: "Sending/receiving team; follow own procedure",
  },
  {
    label: "Needs clarification",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description:
      "Source reports more information or clarification required.",
    owner: "Named source team; no public data entry",
  },
  {
    label: "Failed",
    labelColor: "#C2413B",
    pillBg: "#FDECEC",
    pillBorder: "#F5C6C4",
    dotColor: "#C2413B",
    description: "Transport error evidenced; no acceptance inferred.",
    owner: "Transport owner; authorized reconciliation",
  },
  {
    label: "Unknown / stale",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "Current evidence is missing or no longer fresh.",
    owner: "Display uncertainty; do not promote status",
  },
  {
    label: "Conflicting",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description:
      "Sources disagree; the authoritative outcome is not established.",
    owner: "Authorized domain owner reconciles",
  },
  {
    label: "Next owner assigned",
    labelColor: "#4267D5",
    pillBg: "#E8EEFC",
    pillBorder: "#C8D3F2",
    dotColor: "#4267D5",
    description: "A source identifies who owns the next action.",
    owner: "Named team; no inferred completion",
  },
  {
    label: "Closed / completed",
    labelColor: "#4267D5",
    pillBg: "#E8EEFC",
    pillBorder: "#C8D3F2",
    dotColor: "#4267D5",
    description:
      "An approved source confirms closure for the defined task.",
    owner: "Source owner; not proof of clinical outcome",
  },
];

export const RESPONSIBILITY_ROWS = [
  {
    actor: "Patients / caregivers",
    owns: "Agency, choices, authorized representation.",
    doesNotImply: "Automatic proxy or institution access.",
  },
  {
    actor: "Treating professionals",
    owns: "Clinical judgment, treatment, clinical review and appropriate next steps.",
    doesNotImply: "Delegation to Zoiko Access.",
  },
  {
    actor: "Healthcare institutions",
    owns: "Source records, service delivery, scheduling, local decisions.",
    doesNotImply: "A universal shared record or all-market participation.",
  },
  {
    actor: "Zoiko Access",
    owns: "Proposed coordination / navigation layer under approved scope.",
    doesNotImply: "Care provision, clinical decisions, blanket access.",
  },
  {
    actor: "Institutional team",
    owns: "Business evaluation and approved technical discussions.",
    doesNotImply: "Patient intake, referral acceptance, clinical triage.",
  },
];

export const EVIDENCE_ITEMS = [
  {
    title: "Institution / market",
    description:
      "Approved legal entity, territory, institutional authorization and care context.",
    icon: "/institutional-coordination/icons/ev-1.svg",
  },
  {
    title: "Clinical safety",
    description:
      "Named accountable clinical and operational review; permitted workflow, handoff and exception ownership.",
    icon: "/institutional-coordination/icons/ev-2.svg",
  },
  {
    title: "Privacy",
    description:
      "Approved purposes, data roles, permitted access, retention and regional data handling.",
    icon: "/institutional-coordination/icons/ev-3.svg",
  },
  {
    title: "Security",
    description:
      "Scoped interface, identity/authorization, incident and audit controls reviewed.",
    icon: "/institutional-coordination/icons/ev-4.svg",
  },
  {
    title: "Technical",
    description:
      "Partner-specific interface contract, validation, source events, test and rollback evidence.",
    icon: "/institutional-coordination/icons/ev-5.svg",
  },
  {
    title: "Commercial / support",
    description:
      "Approved intake, accountable staffing, privacy notice and recovery route.",
    icon: "/institutional-coordination/icons/ev-6.svg",
  },
];

export const EVALUATION_QUESTIONS = [
  {
    question: "What care setting and service geography are in scope?",
    reviewWith: "Review with: Institution and legal/market owner",
  },
  {
    question:
      "Which workflow and next-action responsibility need clarification?",
    reviewWith: "Review with: Operations and clinical owner",
  },
  {
    question: "Which system owns each decision, record and event?",
    reviewWith: "Review with: IT and domain owner",
  },
  {
    question: "What information is needed, with which authorized purpose?",
    reviewWith: "Review with: Privacy, clinical safety and security",
  },
  {
    question:
      "Which local approvals, integration checks and support processes apply?",
    reviewWith: "Review with: Legal, technical and operational owners",
  },
  {
    question:
      "What is the commercial evaluation and contracting decision path?",
    reviewWith: "Review with: Partnerships and procurement",
  },
];

export const FAQ_ITEMS = [
  {
    q: "What is institutional coordination in healthcare?",
    a: "It is the organization of authorized handoffs and next actions between healthcare teams. Zoiko Access is designed to help make the pathway clearer where approved, while responsible organizations keep their decisions and source records.",
  },
  {
    q: "Does Zoiko Access replace our EHR or scheduling system?",
    a: "No. The proposed model connects approved workflows without replacing the source systems that own clinical records and schedules.",
  },
  {
    q: "Does a transmitted referral mean it is accepted?",
    a: "No. Transmission concerns message delivery. The receiving organization must separately acknowledge, review and record its decision under its authorized process.",
  },
  {
    q: "Who confirms an appointment?",
    a: "The responsible facility or scheduling service confirms it using its own rules and verified availability. A request is not confirmation.",
  },
  {
    q: "Who decides discharge or follow-up care?",
    a: "The appropriately authorized healthcare professionals and responsible organizations decide. A coordination layer does not provide discharge advice or clinical judgment.",
  },
  {
    q: "Are integrations available in every country?",
    a: "No. Connections require a separately approved market, institutional participation, interface, permissions and verified release. Selecting a location does not enable them.",
  },
  {
    q: "Can I send a patient record or referral on this page?",
    a: "No. This is an informational institutional page. Do not enter health information, records, patient identifiers or clinical requests here.",
  },
  {
    q: "How can my organization evaluate participation?",
    a: "Review the evaluation checklist and institutional inquiry guidance. A verified inquiry channel may be available separately where approved; an inquiry is not a partnership.",
  },
  {
    q: "What if a handoff is not confirmed?",
    a: "The responsible teams should follow their approved exception process. A missing, stale or conflicting source event is not evidence of acceptance.",
  },
  {
    q: "Can I use this page for urgent patient care?",
    a: "No. This page does not offer care, triage or emergency response. Use the appropriate local healthcare or emergency services.",
  },
];

export const RELATED_GUIDANCE = [
  {
    title: "How Zoiko Access works",
    description: "Understand the overall navigation and coordination model.",
    href: "/how-it-works",
    icon: "/institutional-coordination/icons/related-1.svg",
  },
  {
    title: "Locations & availability",
    description: "Review the informational status of care locations.",
    href: "/locations-availability",
    icon: "/institutional-coordination/icons/related-2.svg",
  },
  {
    title: "Clinical responsibility",
    description: "How clinical authority stays with qualified teams.",
    href: "/clinical-responsibility",
    icon: "/institutional-coordination/icons/related-3.svg",
  },
  {
    title: "EHR interoperability",
    description: "How source systems retain their records and authority.",
    href: "/ehr-interoperability",
    icon: "/institutional-coordination/icons/related-4.svg",
  },
];
