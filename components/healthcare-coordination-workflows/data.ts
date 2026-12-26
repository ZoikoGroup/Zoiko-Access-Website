export interface WorkflowCard {
  id: string;
  anchor: string;
  title: string;
  description: string;
  ownerFocus: string;
  image: string;
  imageAlt: string;
  icon: string;
  detailIcon: string;
}

export interface WorkflowStep {
  title: string;
  description: string;
  tag: string;
}

export interface SyntheticRow {
  label: string;
  value: string;
}

export interface WorkflowDetail {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  icon: string;
  steps: WorkflowStep[];
  boundary: string;
  cardTitle: string;
  rows: SyntheticRow[];
  extraLink?: { label: string; href: string };
}

export interface ExceptionItem {
  label: string;
  labelColor: string;
  pillBg: string;
  pillBorder: string;
  dotColor: string;
  description: string;
  owner: string;
}

export const WORKFLOW_CARDS: WorkflowCard[] = [
  {
    id: "scheduling",
    anchor: "#scheduling-patient-access",
    title: "Scheduling & patient access",
    description:
      "See why a request or proposed time differs from a booking confirmed by the responsible facility.",
    ownerFocus: "Facility / scheduler",
    image: "/healthcare-coordination-workflows/workflow-scheduling.webp",
    imageAlt: "Scheduling and patient access coordination",
    icon: "/healthcare-coordination-workflows/icons/wf-card-1.svg",
    detailIcon: "/healthcare-coordination-workflows/icons/detail-scheduling.svg",
  },
  {
    id: "referral",
    anchor: "#referral-intake-routing",
    title: "Referral intake & routing",
    description:
      "Follow the distinction between sending a referral and receiving a decision.",
    ownerFocus: "Receiving organization",
    image: "/healthcare-coordination-workflows/workflow-referral.webp",
    imageAlt: "Referral intake and routing handoff",
    icon: "/healthcare-coordination-workflows/icons/wf-card-2.svg",
    detailIcon: "/healthcare-coordination-workflows/icons/detail-referral.svg",
  },
  {
    id: "discharge",
    anchor: "#discharge-transition-support",
    title: "Discharge & transition support",
    description:
      "Understand the next-action owner and unresolved transfers between responsible teams.",
    ownerFocus: "Sending / receiving teams",
    image: "/healthcare-coordination-workflows/workflow-discharge.webp",
    imageAlt: "Discharge and transition support coordination",
    icon: "/healthcare-coordination-workflows/icons/wf-card-3.svg",
    detailIcon: "/healthcare-coordination-workflows/icons/detail-discharge.svg",
  },
  {
    id: "tasks",
    anchor: "#tasks-worklists",
    title: "Tasks & worklists",
    description:
      "See how a task may be proposed, assigned, acknowledged and closed under local authority.",
    ownerFocus: "Assigned authorized team",
    image: "/healthcare-coordination-workflows/workflow-tasks.webp",
    imageAlt: "Tasks and worklists organization",
    icon: "/healthcare-coordination-workflows/icons/wf-card-4.svg",
    detailIcon: "/healthcare-coordination-workflows/icons/detail-tasks.svg",
  },
  {
    id: "results",
    anchor: "#results-review-handoffs",
    title: "Results & review handoffs",
    description:
      "Distinguish source publication, authorized receipt and qualified clinical review.",
    ownerFocus: "Result source / reviewing clinician",
    image: "/healthcare-coordination-workflows/workflow-results.webp",
    imageAlt: "Results and review handoffs",
    icon: "/healthcare-coordination-workflows/icons/wf-card-5.svg",
    detailIcon: "/healthcare-coordination-workflows/icons/detail-results.svg",
  },
  {
    id: "communication",
    anchor: "#professional-communication",
    title: "Professional communication",
    description:
      "Understand how delivery and acknowledgment differ from review and clinical action.",
    ownerFocus: "Approved sender / recipient",
    image: "/healthcare-coordination-workflows/workflow-communication.webp",
    imageAlt: "Professional healthcare communication",
    icon: "/healthcare-coordination-workflows/icons/wf-card-6.svg",
    detailIcon: "/healthcare-coordination-workflows/icons/detail-comm.svg",
  },
];

export const WORKFLOW_DETAILS: WorkflowDetail[] = [
  {
    id: "scheduling-patient-access",
    title: "Scheduling and patient access",
    subtitle:
      "Understand how an authorized request may reach the appropriate facility. A requested slot or service is not a confirmed appointment. The responsible facility determines its availability and confirms any action under its own rules.",
    image: "/healthcare-coordination-workflows/workflow-scheduling.webp",
    imageAlt: "Scheduling and patient access workflow",
    icon: "/healthcare-coordination-workflows/icons/detail-scheduling.svg",
    steps: [
      {
        title: "Requested",
        description:
          "A proposed visit or service request exists in the authorized source.",
        tag: "Originating request source; no guarantee",
      },
      {
        title: "Routed",
        description:
          "Request is directed through an approved channel when such a channel exists.",
        tag: "Transport/routing source; no confirmed slot",
      },
      {
        title: "Acknowledged",
        description: "The facility or authorized service reports receipt.",
        tag: "Facility receiving source",
      },
      {
        title: "Availability checked",
        description:
          "Facility verifies availability under its own rules when relevant.",
        tag: "Scheduling system / authorized facility",
      },
      {
        title: "Confirmed / declined / unresolved",
        description:
          "Only a recorded facility decision determines the outcome; unresolved stays unknown.",
        tag: "Facility / scheduler; decision evidence",
      },
      {
        title: "Next step communicated",
        description:
          "Responsible source states what the next action is, if evidenced.",
        tag: "Facility / authorized team",
      },
    ],
    boundary:
      "No public appointment lookup, slot picker, patient form, emergency request, pricing or place in queue.",
    cardTitle: "Requested visit · no real personal data",
    rows: [
      { label: "Request state", value: "Request recorded (illustrative)" },
      { label: "Receiving state", value: "Receipt example supplied" },
      { label: "Facility decision", value: "Not established" },
      {
        label: "Next owner",
        value: "Responsible facility / scheduling team; follow its approved process",
      },
      { label: "Meaning", value: "Request is not a confirmed appointment" },
    ],
  },
  {
    id: "referral-intake-routing",
    title: "Referral intake and routing",
    subtitle:
      "A referral may be prepared and transmitted through an authorized pathway. The receiving organization separately acknowledges it, reviews it under its procedures, and records its decision. Sending is not acceptance.",
    image: "/healthcare-coordination-workflows/workflow-referral.webp",
    imageAlt: "Referral intake and routing workflow",
    icon: "/healthcare-coordination-workflows/icons/detail-referral.svg",
    steps: [
      {
        title: "Prepared",
        description: "Sending team records a proposed authorized referral.",
        tag: "Originating clinical/administrative source",
      },
      {
        title: "Transmitted",
        description: "Approved transport records a successful send event.",
        tag: "Transport layer; not receiving decision",
      },
      {
        title: "Acknowledged",
        description: "Receiving organization records receipt.",
        tag: "Receiving authorized service",
      },
      {
        title: "Review status",
        description:
          "Qualified receiving staff records review according to its procedures.",
        tag: "Clinical review only if evidenced",
      },
      {
        title: "Accepted / declined",
        description:
          "Receiving decision is recorded; no inference from transport.",
        tag: "Receiving authorized decision-maker",
      },
      {
        title: "Next owner",
        description:
          "Responsible source names the next owner, or unresolved state remains.",
        tag: "Sending/receiving owner under policy",
      },
    ],
    boundary:
      "Do not imply clinical priority, eligibility, self-referral or guaranteed acceptance.",
    cardTitle: "Illustrative authorized referral handoff",
    rows: [
      { label: "Transport state", value: "Transmitted" },
      { label: "Receiving receipt", value: "Not evidenced" },
      { label: "Decision", value: "Not established" },
      {
        label: "Next owner",
        value: "Sending coordination team follows approved exception process",
      },
      { label: "Meaning", value: "No acceptance or appointment confirmation" },
    ],
    extraLink: {
      label: "Review shared exceptions",
      href: "#shared-exceptions",
    },
  },
  {
    id: "discharge-transition-support",
    title: "Discharge and transition support",
    subtitle:
      "A planned handoff may help the teams responsible for a transition understand their respective next actions. Discharge decisions remain with authorized professionals and organizations. An unresolved transfer is not completed.",
    image: "/healthcare-coordination-workflows/workflow-discharge.webp",
    imageAlt: "Discharge and transition support workflow",
    icon: "/healthcare-coordination-workflows/icons/detail-discharge.svg",
    steps: [
      {
        title: "Handoff proposed",
        description:
          "Sending team prepares a transition-related handoff under policy.",
        tag: "Sending team; no discharge authorization",
      },
      {
        title: "Transferred",
        description:
          "An approved channel reports that information was sent.",
        tag: "Transfer does not establish acceptance",
      },
      {
        title: "Receipt recorded",
        description:
          "Receiving service acknowledges the handoff if authorized.",
        tag: "Receiving service",
      },
      {
        title: "Reviewed / decision recorded",
        description:
          "Receiving service records applicable review and decision.",
        tag: "Responsible qualified receiving staff",
      },
      {
        title: "Next owner assigned",
        description:
          "Responsible source identifies the team responsible for follow-through.",
        tag: "Explicit ownership, not presumed",
      },
      {
        title: "Closure or exception",
        description:
          "A source establishes closure of the defined task or an unresolved state.",
        tag: "No clinical outcome inferred",
      },
    ],
    boundary:
      "No discharge advice, medical recommendation, home-care eligibility, bed allocation or emergency escalation action.",
    cardTitle: "Illustrative transition handoff",
    rows: [
      { label: "Sending state", value: "Prepared and transmitted" },
      { label: "Receiving state", value: "Needs clarification (synthetic)" },
      {
        label: "Next owner",
        value: "Sending team responsible for resolving the approved handoff",
      },
      { label: "Closure", value: "Not established" },
      {
        label: "Meaning",
        value: "A transfer is not completed simply because information is sent",
      },
    ],
  },
  {
    id: "tasks-worklists",
    title: "Tasks and worklists",
    subtitle:
      "An authorized care or operations team may use defined tasks to organize follow-up. A task label is not a clinical instruction, evidence of execution, or automatic grant of permission.",
    image: "/healthcare-coordination-workflows/workflow-tasks.webp",
    imageAlt: "Tasks and worklists workflow",
    icon: "/healthcare-coordination-workflows/icons/detail-tasks.svg",
    steps: [
      {
        title: "Proposed",
        description:
          "A workflow step has been identified, with a responsible source.",
        tag: "Not a task assignment",
      },
      {
        title: "Assigned",
        description:
          "A permitted source records an assigned team or person in the appropriate domain.",
        tag: "Task source / responsible supervisor",
      },
      {
        title: "Acknowledged",
        description:
          "The assigned role records acknowledgment, where the process requires it.",
        tag: "Not execution",
      },
      {
        title: "Action recorded",
        description:
          "Responsible team reports the permitted action under process policy.",
        tag: "Evidence required",
      },
      {
        title: "Closed / unresolved",
        description:
          "Source records closure or identifies an exception or outstanding need.",
        tag: "Not clinical outcome",
      },
      {
        title: "Next owner",
        description:
          "If responsibility changes, the source records it explicitly.",
        tag: "Source authority under approved policy",
      },
    ],
    boundary:
      "No staff assignment UI, task queue, to-do controls, prioritization rule, personnel directory or case-specific task list.",
    cardTitle: "Illustrative administrative follow-up task",
    rows: [
      { label: "Assignment", value: "Assigned to responsible coordination team" },
      { label: "Acknowledgment", value: "Example acknowledged" },
      { label: "Completion", value: "Not recorded" },
      { label: "Next owner", value: "Assigned authorized team" },
      {
        label: "Meaning",
        value: "Acknowledgment does not establish completion",
      },
    ],
  },
  {
    id: "results-review-handoffs",
    title: "Results and review handoffs",
    subtitle:
      "A laboratory or other responsible source may publish a result within its authorized system. Release, receipt, qualified interpretation and the resulting next action are different events. Zoiko Access does not interpret results on this page.",
    image: "/healthcare-coordination-workflows/workflow-results.webp",
    imageAlt: "Results and review handoffs workflow",
    icon: "/healthcare-coordination-workflows/icons/detail-results.svg",
    steps: [
      {
        title: "Recorded / released",
        description:
          "The responsible source records publication or release under its own process.",
        tag: "Authoritative result source",
      },
      {
        title: "Transfer recorded",
        description:
          "Approved transport records the result notification or data exchange.",
        tag: "Not professional receipt/review",
      },
      {
        title: "Receipt evidenced",
        description:
          "Authorized receiving system/team records receipt if applicable.",
        tag: "No interpretation",
      },
      {
        title: "Review recorded",
        description:
          "Qualified professional records review according to authorized process.",
        tag: "Authorized reviewing professional",
      },
      {
        title: "Next action established",
        description:
          "Responsible clinical source records applicable decision or action.",
        tag: "Not automated here",
      },
      {
        title: "Exception / closure",
        description:
          "Missing, stale or conflicting evidence stays unresolved until appropriate review.",
        tag: "Responsible result and receiving sources",
      },
    ],
    boundary:
      "No test value, abnormal-result cue, clinical interpretation, diagnosis, notification guarantee or result delivery.",
    cardTitle: "Result-notification handoff · no result value",
    rows: [
      { label: "Source publication", value: "Recorded in example" },
      { label: "Receiver acknowledgment", value: "Recorded in example" },
      { label: "Clinical review", value: "Not established" },
      { label: "Next owner", value: "Authorized receiving team" },
      {
        label: "Meaning",
        value: "Published result does not establish clinical interpretation",
      },
    ],
  },
  {
    id: "professional-communication",
    title: "Professional communication",
    subtitle:
      "Approved messaging can help authorized participants coordinate information for a defined purpose. Sending or receiving a message does not establish clinical review, action or a change in responsibility.",
    image: "/healthcare-coordination-workflows/workflow-communication.webp",
    imageAlt: "Professional communication workflow",
    icon: "/healthcare-coordination-workflows/icons/detail-comm.svg",
    steps: [
      {
        title: "Prepared",
        description:
          "Approved sender prepares a communication under purpose and access rules.",
        tag: "Not a medical instruction",
      },
      {
        title: "Sent",
        description: "The permitted channel reports sending.",
        tag: "Sending/transport source",
      },
      {
        title: "Delivered",
        description:
          "Transport reports delivery where the contract supports this state.",
        tag: "Not human acknowledgment",
      },
      {
        title: "Acknowledged",
        description:
          "Receiving source explicitly records acknowledgment if supported.",
        tag: "Authorized recipient",
      },
      {
        title: "Review / response",
        description:
          "Recipient records review or response under its own rules.",
        tag: "No inference from read receipt",
      },
      {
        title: "Action / exception",
        description:
          "Responsible team records actual action or a failure/unknown state.",
        tag: "Separate decision and evidence",
      },
    ],
    boundary:
      "No chat, file attachments, message composer, notification service or claim of specific encryption, certification or response time.",
    cardTitle: "Coordination message · no message body",
    rows: [
      { label: "Transport", value: "Delivered" },
      { label: "Recipient acknowledgment", value: "Not evidenced" },
      { label: "Clinical review", value: "Not established" },
      {
        label: "Next owner",
        value: "Authorized sender / communication owner follows approved process",
      },
      { label: "Meaning", value: "Delivery is not review or clinical action" },
    ],
  },
];

export const EXCEPTION_ITEMS: ExceptionItem[] = [
  {
    label: "Not initiated",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description: "No authorized start established.",
    owner: "Originating team follows its process",
  },
  {
    label: "Pending / awaiting evidence",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "An expected source event is absent.",
    owner: "Named source owner verifies",
  },
  {
    label: "Transmission failed",
    labelColor: "#C2413B",
    pillBg: "#FDECEC",
    pillBorder: "#F5C6C4",
    dotColor: "#C2413B",
    description: "Transport reports a failed send.",
    owner: "Transport owner reconciles the permitted channel",
  },
  {
    label: "Receipt unknown",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "No receiving evidence established.",
    owner: "Sending/receiving owners use approved exception path",
  },
  {
    label: "Needs clarification",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "Source requests approved clarification.",
    owner: "Authorized source team, no public input",
  },
  {
    label: "Review pending",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "Review is not recorded.",
    owner: "Responsible reviewer, no timing promise",
  },
  {
    label: "Declined / rejected",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description: "Source records a defined negative decision.",
    owner: "Domain owner; follow authorized procedure",
  },
  {
    label: "Canceled / withdrawn",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description: "Source records valid cancellation or withdrawal.",
    owner: "Authorized originating or decision owner",
  },
  {
    label: "Conflict",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "Source events disagree or scope differs.",
    owner: "Authorized owners reconcile; no UI inference",
  },
  {
    label: "Stale",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "Evidence no longer current according to approved policy.",
    owner: "Source owner revalidates; show uncertainty",
  },
  {
    label: "Duplicate / late event",
    labelColor: "#243B73",
    pillBg: "#EEF2F7",
    pillBorder: "#D9E1EC",
    dotColor: "#5B6678",
    description: "No new decision is established by repeat or delay.",
    owner: "Domain contract deduplicates and reconciles",
  },
  {
    label: "Ownership unknown",
    labelColor: "#B7791F",
    pillBg: "#FFF6E5",
    pillBorder: "#F3DDB0",
    dotColor: "#B7791F",
    description: "Next action does not have an evidenced owner.",
    owner: "Accountable process owner; unresolved",
  },
  {
    label: "Closed",
    labelColor: "#4267D5",
    pillBg: "#E8EEFC",
    pillBorder: "#C8D3F2",
    dotColor: "#4267D5",
    description: "Defined coordination task is source-confirmed closed.",
    owner: "Authoritative source; no health outcome inferred",
  },
];

export const RESPONSIBILITY_ROWS = [
  {
    actor: "Patient / caregiver",
    authority: "Choices, permissions, approved representation.",
    doesNotImply: "Proxy rights or unrestricted access.",
  },
  {
    actor: "Originating organization",
    authority: "Prepare an authorized request/transfer and source evidence.",
    doesNotImply: "Receiver acceptance or confirmed action.",
  },
  {
    actor: "Receiving organization",
    authority: "Record receipt, review and authorized decision.",
    doesNotImply: "All workflows or all-market participation.",
  },
  {
    actor: "Qualified clinician",
    authority:
      "Clinical interpretation and decisions under professional authority.",
    doesNotImply: "Automated decision by the public website.",
  },
  {
    actor: "Source system",
    authority: "Authoritative record for its defined domain.",
    doesNotImply: "One universal or shared record.",
  },
  {
    actor: "Zoiko Access",
    authority: "Proposed governed coordination approach.",
    doesNotImply: "Diagnosis, treatment, patient-facing task operation.",
  },
];

export const INTEROP_PILLARS = [
  {
    title: "Authority & records",
    description: "Approved clinical/domain ownership and source authority matrix.",
    icon: "/healthcare-coordination-workflows/icons/interop-item-1.svg",
  },
  {
    title: "Integration & purpose",
    description: "Specific interface, authorized purpose, participants and roles.",
    icon: "/healthcare-coordination-workflows/icons/interop-item-2.svg",
  },
  {
    title: "Evidence & safety",
    description:
      "Validated event semantics, error recovery, access and local clinical safety review.",
    icon: "/healthcare-coordination-workflows/icons/interop-item-3.svg",
  },
  {
    title: "Availability / privacy",
    description:
      "Fresh market scope, permissions, privacy and release approvals.",
    icon: "/healthcare-coordination-workflows/icons/interop-item-4.svg",
  },
];

export const READINESS_QUESTIONS = [
  {
    question: "Which workflow, service setting and market are in scope?",
    reviewWith: "Review with: Product / institution / legal",
  },
  {
    question:
      "Who owns request, receipt, review, decision and closure?",
    reviewWith: "Review with: Operations / Clinical Safety",
  },
  {
    question: "What approved information and event evidence are needed?",
    reviewWith: "Review with: IT / Privacy / Domain",
  },
  {
    question:
      "What happens if an exchange fails or ownership is unknown?",
    reviewWith: "Review with: Operations / security",
  },
  {
    question:
      "What local permissions, partner participation and support need validation?",
    reviewWith: "Review with: Legal / Partnerships / Product",
  },
];

export const FAQ_ITEMS = [
  {
    q: "What are healthcare coordination workflows?",
    a: "They are defined steps and responsibilities for coordinating authorized requests, handoffs, reviews and next actions between teams and systems.",
  },
  {
    q: "Can I start a healthcare workflow here?",
    a: "No. This page is educational; actual workflows require separately approved services, participant permissions and local authorization.",
  },
  {
    q: "Does a sent referral mean accepted?",
    a: "No. Transport and receiving decisions are separate. Only an authorized receiving source can establish acceptance.",
  },
  {
    q: "Is a requested time a confirmed appointment?",
    a: "No. Confirmation comes from the responsible facility or scheduling service.",
  },
  {
    q: "Does a discharge handoff prove the transfer is complete?",
    a: "No. Receiving responsibility and closure require their own source evidence and authorized local processes.",
  },
  {
    q: "Does a task acknowledgment mean completion?",
    a: "No. An assigned role may acknowledge a task, but closure requires separate evidence from the responsible task source.",
  },
  {
    q: "Does a published result mean clinical review has occurred?",
    a: "No. Source publication is separate from authorized receipt, interpretation and clinical review.",
  },
  {
    q: "Does a delivered message mean the recipient acted?",
    a: "No. Transport delivery does not prove review, response or clinical action.",
  },
  {
    q: "What happens when evidence is missing or conflicts?",
    a: "The outcome remains unresolved or unknown. Responsible teams use their approved reconciliation process.",
  },
  {
    q: "Can I share patient information here?",
    a: "No. Do not submit clinical records, identifiers, messages, referrals or health details on this informational page.",
  },
  {
    q: "Are the workflows available everywhere?",
    a: "No. Every workflow needs separately verified market scope, organizational authorization, permissions and release readiness.",
  },
  {
    q: "How can my organization evaluate participation?",
    a: "Review the readiness questions and verified institutional guidance. An inquiry, where supported, is not approval or contracting.",
  },
];

export const RELATED_GUIDANCE = [
  {
    title: "For Clinicians",
    description: "How clinical roles relate to coordination.",
    href: "/for-clinicians",
    icon: "/healthcare-coordination-workflows/icons/related-1.svg",
  },
  {
    title: "Secure Communication",
    description: "Informational guidance on professional messaging.",
    href: "/secure-communication",
    icon: "/healthcare-coordination-workflows/icons/related-2.svg",
  },
  {
    title: "EHR Interoperability",
    description: "How source systems keep their authority.",
    href: "/ehr-interoperability",
    icon: "/healthcare-coordination-workflows/icons/related-3.svg",
  },
  {
    title: "SDKs, Webhooks & Events",
    description: "Informational partner reference; no active tooling claimed.",
    href: "/partners-sdks-webhooks-events",
    icon: "/healthcare-coordination-workflows/icons/related-4.svg",
  },
];
