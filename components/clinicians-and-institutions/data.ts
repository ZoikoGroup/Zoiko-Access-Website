export interface TopicNavCard {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface TopicConceptCard {
  code: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface TopicNoticePill {
  icon: string;
  text: string;
  tone: "lavender" | "neutral";
}

export interface TopicSectionConfig {
  id: string;
  topicLabel: string;
  title: string;
  subtitle: string;
  bannerImage: string;
  bannerAlt: string;
  surface: "white" | "tinted";
  cards: TopicConceptCard[];
  notices: TopicNoticePill[];
  diagram?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    variant: "light" | "dark";
  };
}

export interface AccountabilityRow {
  role: string;
  icon: string;
  responsibility: string;
  notInferred: string;
  highlighted?: boolean;
}

export interface AccessStateCard {
  title: string;
  quote: string;
  dotColor: string;
  isCurrent?: boolean;
}

export interface FaqItem {
  code: string;
  question: string;
  answer: string;
}

export interface ExploreTopicCard {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
  statusLabel?: string;
}

export const CHOOSE_TOPICS: TopicNavCard[] = [
  {
    number: "01",
    title: "Roles and referrals",
    description: "Understand responsibility and confirmation.",
    href: "#roles-and-referrals",
    icon: "/clinicians-and-institutions/icon-topic-referrals.svg",
  },
  {
    number: "02",
    title: "Care coordination",
    description: "Understand how authorized teams manage handoffs.",
    href: "#care-coordination",
    icon: "/clinicians-and-institutions/icon-topic-coordination.svg",
  },
  {
    number: "03",
    title: "Bounded integrations",
    description: "Learn why connections require approval and defined scope.",
    href: "#bounded-integrations",
    icon: "/clinicians-and-institutions/icon-topic-integrations.svg",
  },
];

export const TOPIC_SECTIONS: TopicSectionConfig[] = [
  {
    id: "roles-and-referrals",
    topicLabel: "Topic 01",
    title: "Roles and referrals",
    subtitle:
      "Who decides what, and why a referral request is not the same as a confirmed outcome.",
    bannerImage: "/clinicians-and-institutions/topic-referrals-banner.webp",
    bannerAlt: "Clinician working at a laptop on referral documentation",
    surface: "white",
    cards: [
      {
        code: "CI-01",
        title: "Clinician",
        description:
          "Clinicians are responsible for clinical decisions within their authorized role. The responsible healthcare team can explain its referral processes and requirements.",
      },
      {
        code: "CI-02",
        title: "Institution",
        description:
          "An institution manages its approved organizational processes, such as receiving and coordinating referrals where supported. Acceptance remains with the responsible service.",
      },
      {
        code: "CI-03",
        title: "Referral request",
        description:
          "A referral request communicates a proposed next step through an authorized process. It does not mean the receiving team has accepted it or confirmed an appointment.",
      },
      {
        code: "CI-04",
        title: "Confirmation",
        description:
          "A confirmed outcome comes from the responsible team through its approved process. If you need an individual update, follow that team’s official channel.",
      },
      {
        code: "CI-05",
        title: "Representation",
        description:
          "A clinician, staff member or caregiver role does not by itself establish access to someone’s information. Appropriate authorization and scope must be established separately.",
      },
      {
        code: "CI-06",
        title: "Next step",
        description:
          "Read the appropriate reviewed guidance or use the responsible organization’s official process when authorized. Do not enter patient or referral details here.",
        highlighted: true,
      },
    ],
    notices: [
      {
        icon: "/clinicians-and-institutions/icon-notice-shield.svg",
        text: "A request is not a confirmed outcome.",
        tone: "lavender",
      },
      {
        icon: "/clinicians-and-institutions/icon-notice-info.svg",
        text: "This public page cannot create or track referrals.",
        tone: "neutral",
      },
    ],
  },
  {
    id: "care-coordination",
    topicLabel: "Topic 02",
    title: "Care coordination",
    subtitle:
      "How authorized teams hand off responsibility, and why coordination never grants access by itself.",
    bannerImage: "/clinicians-and-institutions/topic-coordination-banner.webp",
    bannerAlt: "Healthcare professional in clinical mask during care coordination",
    surface: "tinted",
    cards: [
      {
        code: "CI-07",
        title: "Coordination",
        description:
          "Care coordination means authorized teams organize responsibilities and communicate through approved processes. It does not itself grant access to patient information.",
      },
      {
        code: "CI-08",
        title: "Handoff",
        description:
          "A handoff identifies the responsible team and the information or action needed through an authorized route. The receiving team confirms its own response.",
      },
      {
        code: "CI-09",
        title: "Follow-up",
        description:
          "The responsible service communicates confirmed updates through its approved process. A public help page cannot establish whether a case exists or an update is ready.",
      },
      {
        code: "CI-10",
        title: "Change or correction",
        description:
          "If a referral or coordination detail appears incorrect, contact the responsible organization through its official correction process.",
      },
      {
        code: "CI-11",
        title: "Cross-organization access",
        description:
          "Working with another organization does not automatically authorize access to its records. Appropriate purpose, role and permissions must be established through the approved service.",
      },
      {
        code: "CI-12",
        title: "Next step",
        description:
          "Use the responsible team’s official channel for an individual matter. This page cannot transmit patient information, assign tasks or monitor a care plan.",
        highlighted: true,
      },
    ],
    notices: [
      {
        icon: "/clinicians-and-institutions/icon-notice-shield.svg",
        text: "Coordination does not grant access to patient information.",
        tone: "lavender",
      },
      {
        icon: "/clinicians-and-institutions/icon-notice-info.svg",
        text: "No case-specific coordination action is available on this page.",
        tone: "neutral",
      },
    ],
    diagram: {
      src: "/clinicians-and-institutions/diagram-care-coordination.svg",
      alt: "Conceptual handoff diagram showing Name the responsible team, Authorized handoff, and Accountable response",
      width: 1312,
      height: 257,
      variant: "light",
    },
  },
  {
    id: "bounded-integrations",
    topicLabel: "Topic 03",
    title: "Bounded integrations",
    subtitle:
      "What an approved, scoped connection means — and why public information never activates one.",
    bannerImage: "/clinicians-and-institutions/topic-integrations-banner.webp",
    bannerAlt: "Server infrastructure representing bounded institutional integrations",
    surface: "white",
    cards: [
      {
        code: "CI-13",
        title: "Definition",
        description:
          "A bounded integration is a connection approved for a defined purpose, scope and responsible organization. Access and data exchange are limited to what the approved service permits.",
      },
      {
        code: "CI-14",
        title: "Data boundaries",
        description:
          "An integration must not be treated as unrestricted access to clinical records. The specific authorized purpose, roles and permitted information require independent approval.",
      },
      {
        code: "CI-15",
        title: "Approval",
        description:
          "An organization’s interest or presence in public information does not establish a live connection. Technical, organizational and applicable market approvals are separate.",
      },
      {
        code: "CI-16",
        title: "Documentation",
        description:
          "Use current, reviewed technical guidance to understand supported capabilities and requirements. Public help does not supply credentials or create a connection.",
      },
      {
        code: "CI-17",
        title: "Unsupported state",
        description:
          "If an integration is not verified for the stated scope, do not assume it is active. Contact the responsible organization through an approved route if one exists.",
      },
      {
        code: "CI-18",
        title: "Next step",
        description:
          "Explore verified institutional or technical resources where published. Do not enter credentials, endpoint secrets or patient information here.",
        highlighted: true,
      },
    ],
    notices: [
      {
        icon: "/clinicians-and-institutions/icon-notice-shield.svg",
        text: "An integration is never unrestricted access to clinical records.",
        tone: "lavender",
      },
      {
        icon: "/clinicians-and-institutions/icon-notice-info.svg",
        text: "No verified integration resource is available for this scope.",
        tone: "neutral",
      },
    ],
    diagram: {
      src: "/clinicians-and-institutions/diagram-bounded-integrations.svg",
      alt: "Approved scope diagram showing Organization A and Organization B bounded by Defined purpose, Approved roles, and Permitted information",
      width: 1312,
      height: 287,
      variant: "dark",
    },
  },
];

export const ACCOUNTABILITY_ROWS: AccountabilityRow[] = [
  {
    role: "Clinician",
    icon: "/clinicians-and-institutions/icon-role-clinician.svg",
    responsibility:
      "Clinical decision within authorized role; communicate through approved process.",
    notInferred: "Case access or referral acceptance.",
  },
  {
    role: "Referring organization",
    icon: "/clinicians-and-institutions/icon-role-referring-org.svg",
    responsibility:
      "Initiate authorized referral or handoff where applicable.",
    notInferred: "Acceptance, slot or outcome.",
  },
  {
    role: "Receiving institution",
    icon: "/clinicians-and-institutions/icon-role-receiving-inst.svg",
    responsibility:
      "Review and confirm its own response through authorized service.",
    notInferred: "Guaranteed scheduling or outcome.",
  },
  {
    role: "Care coordinator",
    icon: "/clinicians-and-institutions/icon-role-coordinator.svg",
    responsibility: "Coordinate authorized tasks and follow-up within role.",
    notInferred: "Independent clinical decision or unrestricted records.",
  },
  {
    role: "Patient / representative",
    icon: "/clinicians-and-institutions/icon-role-patient.svg",
    responsibility:
      "Use appropriate authorized route; representation where valid.",
    notInferred: "Automatic access based on relationship.",
  },
  {
    role: "Integration owner",
    icon: "/clinicians-and-institutions/icon-role-integration-owner.svg",
    responsibility:
      "Approve scoped connection and technical operation where applicable.",
    notInferred: "Live connection, data availability or certification.",
  },
  {
    role: "Zoiko Access public help",
    icon: "/clinicians-and-institutions/icon-role-zoiko-help.svg",
    responsibility: "Reviewed guidance and verified navigation.",
    notInferred: "Clinical decision, assignment, scheduling or data exchange.",
    highlighted: true,
  },
];

export const HANDOFF_STEPS: string[] = [
  "Understand the responsible role",
  "Use the authorized referral or handoff process, where supported",
  "The responsible receiving team reviews and decides",
  "Confirmed update from the accountable source",
];

export const ACCESS_STATES: AccessStateCard[] = [
  {
    title: "Informational",
    quote:
      "“Read general guidance. This page cannot submit referrals, display case status or connect systems.”",
    dotColor: "#94a3b8",
    isCurrent: true,
  },
  {
    title: "Approved discovery",
    quote: "“Reviewed information is available for the indicated scope.”",
    dotColor: "#16a34a",
  },
  {
    title: "Authorized service elsewhere",
    quote:
      "“A separate authorized service may be available for the indicated role and scope.”",
    dotColor: "#4267d5",
  },
  {
    title: "Temporarily unavailable",
    quote:
      "“This resource is temporarily unavailable. You can continue reading or return to the Help Center.”",
    dotColor: "#e0a800",
  },
  {
    title: "Unknown / unverified",
    quote: "“No verified service information is available for this scope.”",
    dotColor: "#94a3b8",
  },
  {
    title: "Expired / withdrawn",
    quote: "“This resource is no longer available here.”",
    dotColor: "#e0a800",
  },
  {
    title: "Role restricted",
    quote:
      "“This action requires separate authorization through the responsible service.”",
    dotColor: "#4267d5",
  },
  {
    title: "Market restricted",
    quote: "“Availability depends on the service and location.”",
    dotColor: "#4267d5",
  },
];

export const SEPARATE_CONDITIONS: string[] = [
  "Role",
  "Permission",
  "Purpose",
  "Market scope",
  "Operational state",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    code: "CI-19",
    question: "Can I submit a referral here?",
    answer:
      "No. This public help page explains referral roles. Use the responsible service’s authorized process if available.",
  },
  {
    code: "CI-20",
    question: "Does a referral request mean an appointment is confirmed?",
    answer:
      "No. A request alone does not establish acceptance or booking. Confirmation comes from the responsible team.",
  },
  {
    code: "CI-21",
    question: "Who can give me a case update?",
    answer:
      "The responsible team can communicate through its authorized process. This page does not reveal whether a case exists.",
  },
  {
    code: "CI-22",
    question: "Does working at a hospital grant access?",
    answer:
      "No. Individual access depends on appropriate authorization and scope through the responsible service.",
  },
  {
    code: "CI-23",
    question: "Can I view patient records here?",
    answer:
      "No. This public help page does not provide records or patient account access.",
  },
  {
    code: "CI-24",
    question: "Can our organization connect its systems here?",
    answer:
      "No. Integration approval and technical provisioning are separate processes.",
  },
  {
    code: "CI-25",
    question: "Where can I see integration requirements?",
    answer:
      "Use reviewed technical documentation where independently released and verified for the relevant scope.",
  },
  {
    code: "CI-26",
    question: "Is this page medical advice or urgent support?",
    answer:
      "No. Clinical decisions remain with authorized professionals. For an emergency, contact local emergency services.",
  },
  {
    code: "CI-27",
    question: "Do I need to sign in to read this help?",
    answer:
      "No. Separate authorized services may have their own access requirements.",
  },
];

export const EXPLORE_MORE_TOPICS: ExploreTopicCard[] = [
  {
    title: "Help Center",
    description: "Public help topics and reviewed answers.",
    href: "/help-center",
    ctaLabel: "Back to Help Center",
  },
  {
    title: "Explore care",
    description: "How care discovery works.",
    statusLabel: "Not yet published",
  },
  {
    title: "Partners and developers",
    description: "Integration principles for partners.",
    statusLabel: "Not yet published",
  },
  {
    title: "Developer docs",
    description: "Reviewed technical documentation.",
    statusLabel: "Not yet published",
  },
  {
    title: "Accessibility and support",
    description: "Alternatives and support status.",
    statusLabel: "Not yet published",
  },
  {
    title: "Payers, labs and pharmacies",
    description: "Benefits, results and dispensing roles.",
    statusLabel: "Not yet published",
  },
];
