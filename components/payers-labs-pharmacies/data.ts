export interface HeroArchCard {
  id: string;
  href: string;
  image: string;
  imageAlt: string;
  icon: string;
  title: string;
  subtitle: string;
  gradient: string;
  heightClass: string;
}

export interface TopicStripItem {
  href: string;
  icon: string;
  iconBg: string;
  title: string;
  description: string;
}

export interface TopicTimelineEntry {
  code: string;
  title: string;
  description: string;
  isFinal?: boolean;
}

export interface TopicSectionConfig {
  id: string;
  eyebrow: string;
  title: string;
  headerIcon: string;
  accentColor: string;
  lineColor: string;
  sidebarPosition: "left" | "right";
  entries: TopicTimelineEntry[];
  sidebar: {
    image: string;
    imageAlt: string;
    imageHeightClass: string;
    imageGradient: string;
    showIllustrativeBadge: boolean;
    whoDecides: string;
    nextStep: string;
    noteIcon: string;
    noteText: string;
  };
}

export interface AccountabilityRow {
  icon: string;
  actor: string;
  responsibleFor: string;
  notInferred: string;
  highlighted?: boolean;
}

export interface OutcomeStep {
  title: string;
  description: string;
  dark?: boolean;
}

export interface AvailabilityStateItem {
  id: string;
  label: string;
  isCurrent?: boolean;
  dotColor: string;
  quote: string;
  summary: string;
  guidanceText: string;
}

export interface PermissionCallout {
  icon: string;
  text: string;
  variant: "default" | "alert";
}

export interface FaqQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface FaqCategoryColumn {
  category: string;
  items: FaqQuestion[];
}

export interface ExploreTopicRow {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
  statusLabel?: string;
}

export const HERO_ARCH_CARDS: HeroArchCard[] = [
  {
    id: "payers",
    href: "#eligibility-limits",
    image: "/payers-labs-pharmacies/hero-payers.webp",
    imageAlt: "Plan billing records and financial calculator representing payers",
    icon: "/payers-labs-pharmacies/icon-hero-payers.svg",
    title: "Payers",
    subtitle: "Eligibility limits",
    gradient:
      "linear-gradient(161.27deg, rgb(66, 103, 213) 6.17%, rgb(22, 36, 90) 93.83%)",
    heightClass: "lg:h-[436.8px]",
  },
  {
    id: "laboratories",
    href: "#diagnostic-results",
    image: "/payers-labs-pharmacies/hero-labs.webp",
    imageAlt: "Diagnostic laboratory specialist working at lab equipment",
    icon: "/payers-labs-pharmacies/icon-hero-labs.svg",
    title: "Laboratories",
    subtitle: "Diagnostic results",
    gradient:
      "linear-gradient(156.51deg, rgb(118, 87, 232) 6.17%, rgb(22, 36, 90) 93.83%)",
    heightClass: "lg:h-[560px]",
  },
  {
    id: "pharmacies",
    href: "#licensed-dispensing",
    image: "/payers-labs-pharmacies/hero-pharmacies.webp",
    imageAlt: "Prescription capsules representing licensed dispensing pharmacies",
    icon: "/payers-labs-pharmacies/icon-hero-pharmacies.svg",
    title: "Pharmacies",
    subtitle: "Licensed dispensing",
    gradient:
      "linear-gradient(159.5deg, rgb(36, 59, 115) 6.17%, rgb(22, 36, 90) 93.83%)",
    heightClass: "lg:h-[481.6px]",
  },
];

export const CHOOSE_TOPIC_ITEMS: TopicStripItem[] = [
  {
    href: "#eligibility-limits",
    icon: "/payers-labs-pharmacies/icon-topic-eligibility.svg",
    iconBg: "#4267d5",
    title: "Eligibility limits",
    description: "Learn who determines benefits and coverage.",
  },
  {
    href: "#diagnostic-results",
    icon: "/payers-labs-pharmacies/icon-topic-diagnostic.svg",
    iconBg: "#7657e8",
    title: "Diagnostic results",
    description: "Understand how authorized results are released.",
  },
  {
    href: "#licensed-dispensing",
    icon: "/payers-labs-pharmacies/icon-topic-dispensing.svg",
    iconBg: "#243b73",
    title: "Licensed dispensing",
    description: "Understand pharmacy responsibility and approved routes.",
  },
];

export const TOPIC_SECTIONS: TopicSectionConfig[] = [
  {
    id: "eligibility-limits",
    eyebrow: "Topic 01 · Payers and plan administrators",
    title: "Eligibility limits",
    headerIcon: "/payers-labs-pharmacies/icon-eligibility-header.svg",
    accentColor: "#4267d5",
    lineColor: "#c6d1f2",
    sidebarPosition: "right",
    entries: [
      {
        code: "PLP-01",
        title: "Who is the payer?",
        description:
          "A payer is the organization responsible for a benefit or payment decision under its applicable arrangements. Your payer or plan administrator can explain what applies to your situation.",
      },
      {
        code: "PLP-02",
        title: "What eligibility means",
        description:
          "Eligibility means meeting applicable criteria. It is not, by itself, proof that a particular service will be covered or paid. Ask the responsible payer what evidence and rules apply.",
      },
      {
        code: "PLP-03",
        title: "How coverage is decided",
        description:
          "Coverage depends on the applicable plan or arrangement and the responsible organization’s decision. Review the official plan information or approved contact route.",
      },
      {
        code: "PLP-04",
        title: "Authorization requests",
        description:
          "A request for authorization is not an approval. The responsible organization must confirm its decision through its approved process.",
      },
      {
        code: "PLP-05",
        title: "Your next step",
        description:
          "For questions about an individual benefit, use your payer’s official channel. Do not enter policy, membership or clinical details here.",
        isFinal: true,
      },
    ],
    sidebar: {
      image: "/payers-labs-pharmacies/sidebar-eligibility.webp",
      imageAlt: "Plan documentation and benefit worksheet",
      imageHeightClass: "h-[220px]",
      imageGradient:
        "linear-gradient(166.86deg, rgb(66, 103, 213) 7.74%, rgb(22, 36, 90) 92.27%)",
      showIllustrativeBadge: true,
      whoDecides:
        "Payer or plan administrator determines the applicable decision; your provider manages care.",
      nextStep:
        "Use your payer’s official channel for individual benefit questions.",
      noteIcon: "/payers-labs-pharmacies/icon-eligibility-note.svg",
      noteText: "No verified payer-specific action is available here.",
    },
  },
  {
    id: "diagnostic-results",
    eyebrow: "Topic 02 · Laboratories and releasing services",
    title: "Diagnostic results",
    headerIcon: "/payers-labs-pharmacies/icon-diagnostic-header.svg",
    accentColor: "#7657e8",
    lineColor: "#d6cdf8",
    sidebarPosition: "left",
    entries: [
      {
        code: "PLP-06",
        title: "Who manages results?",
        description:
          "A diagnostic laboratory produces or manages results within its authorized service. The responsible provider or laboratory can explain how results are released.",
      },
      {
        code: "PLP-07",
        title: "When results are released",
        description:
          "A test request or sample collection does not mean a result is ready. Follow the responsible service’s approved result-release process.",
      },
      {
        code: "PLP-08",
        title: "Release is not interpretation",
        description:
          "A released result is not an explanation of what it means for your health. Ask an appropriately authorized healthcare professional to interpret it.",
      },
      {
        code: "PLP-09",
        title: "If something looks wrong",
        description:
          "If you believe a result or its details are incorrect, contact the responsible service through its verified correction process.",
      },
      {
        code: "PLP-10",
        title: "Your next step",
        description:
          "Use the provider or laboratory’s official result channel when authorized. This Help Center page cannot display, download or interpret results.",
        isFinal: true,
      },
    ],
    sidebar: {
      image: "/payers-labs-pharmacies/sidebar-diagnostic.webp",
      imageAlt: "Laboratory technician reviewing diagnostic equipment",
      imageHeightClass: "h-[220px]",
      imageGradient:
        "linear-gradient(166.86deg, rgb(118, 87, 232) 7.74%, rgb(22, 36, 90) 92.27%)",
      showIllustrativeBadge: true,
      whoDecides:
        "The laboratory or releasing service manages results; a clinician interprets clinical significance.",
      nextStep:
        "Use the provider or laboratory’s official result channel when authorized.",
      noteIcon: "/payers-labs-pharmacies/icon-diagnostic-note.svg",
      noteText: "Results cannot be accessed from this public help page.",
    },
  },
  {
    id: "licensed-dispensing",
    eyebrow: "Topic 03 · Pharmacies and authorized dispensers",
    title: "Licensed dispensing",
    headerIcon: "/payers-labs-pharmacies/icon-dispensing-header.svg",
    accentColor: "#243b73",
    lineColor: "#bdc4d5",
    sidebarPosition: "right",
    entries: [
      {
        code: "PLP-11",
        title: "Who dispenses medicines?",
        description:
          "A pharmacy or authorized dispensing service is responsible for dispensing medicines within the rules and scope that apply to it.",
      },
      {
        code: "PLP-12",
        title: "Prescriptions",
        description:
          "Where a prescription is required, follow the responsible prescriber’s and pharmacy’s approved process. A prescription request is not a dispensing confirmation.",
      },
      {
        code: "PLP-13",
        title: "Availability and fulfillment",
        description:
          "Medicine availability and fulfillment are determined through the responsible pharmacy’s approved service. This page does not show stock or delivery availability.",
      },
      {
        code: "PLP-14",
        title: "Questions about a medicine",
        description:
          "For questions about a medicine, its use, a prescription or a dispensing decision, consult the responsible licensed professional.",
      },
      {
        code: "PLP-15",
        title: "Your next step",
        description:
          "Use the pharmacy’s official channel where authorized. Do not upload prescriptions, payment details or health information to this page.",
        isFinal: true,
      },
    ],
    sidebar: {
      image: "/payers-labs-pharmacies/sidebar-dispensing.webp",
      imageAlt: "Medication capsules illustrating licensed pharmacy dispensing",
      imageHeightClass: "h-[309px]",
      imageGradient:
        "linear-gradient(161.85deg, rgb(36, 59, 115) 7.74%, rgb(22, 36, 90) 92.27%)",
      showIllustrativeBadge: false,
      whoDecides:
        "An authorized pharmacy or dispenser decides within its scope; the prescriber keeps prescribing responsibility.",
      nextStep: "Use the pharmacy’s official channel where authorized.",
      noteIcon: "/payers-labs-pharmacies/icon-dispensing-note.svg",
      noteText:
        "Prescription and dispensing transactions are not available on this public page.",
    },
  },
];

export const ACCOUNTABILITY_ROWS: AccountabilityRow[] = [
  {
    icon: "/payers-labs-pharmacies/icon-actor-payer.svg",
    actor: "Payer / plan administrator",
    responsibleFor:
      "Applicable benefit or payment decisions through official process.",
    notInferred: "Coverage, approval, access to clinical records.",
  },
  {
    icon: "/payers-labs-pharmacies/icon-actor-lab.svg",
    actor: "Laboratory / releasing service",
    responsibleFor:
      "Result production, release and corrections within approved service.",
    notInferred:
      "Result availability, accuracy of interpretation, record existence.",
  },
  {
    icon: "/payers-labs-pharmacies/icon-actor-clinician.svg",
    actor: "Authorized healthcare professional",
    responsibleFor: "Clinical interpretation and treatment decisions.",
    notInferred: "Authorization from viewing public help.",
  },
  {
    icon: "/payers-labs-pharmacies/icon-actor-pharmacy.svg",
    actor: "Authorized pharmacy / dispenser",
    responsibleFor: "Dispensing decisions within applicable scope.",
    notInferred: "Stock, price, prescription validity, delivery.",
  },
  {
    icon: "/payers-labs-pharmacies/icon-actor-patient.svg",
    actor: "Patient / representative",
    responsibleFor: "Follow responsible organization’s authorized route.",
    notInferred: "Automatic representation or permission.",
  },
  {
    icon: "/payers-labs-pharmacies/icon-actor-zoiko.svg",
    actor: "Zoiko Access public Help Center",
    responsibleFor: "Reviewed role education and verified resource navigation.",
    notInferred:
      "Insurance determination, diagnosis, dispensing or transactions.",
    highlighted: true,
  },
];

export const OUTCOME_STEPS: OutcomeStep[] = [
  {
    title: "Understand the responsible organization",
    description: "Identify the organization that can answer your question.",
  },
  {
    title: "Use its authorized process",
    description:
      "Follow the official route if it applies to you. Permission and service availability are separate requirements.",
  },
  {
    title: "Wait for confirmed information",
    description:
      "A request alone is not a decision, released result or dispensing confirmation. Use confirmation from the responsible source.",
    dark: true,
  },
];

export const AVAILABILITY_STATES: AvailabilityStateItem[] = [
  {
    id: "informational",
    label: "Informational",
    isCurrent: true,
    dotColor: "#94a3b8",
    quote:
      "“Read general guidance. Individual benefit, result and dispensing actions are not available on this page.”",
    summary: "Static education and approved general help links.",
    guidanceText:
      "Read general guidance. Individual benefit, result and dispensing actions are not available on this page.",
  },
  {
    id: "approved-discovery",
    label: "Approved discovery",
    dotColor: "#16a34a",
    quote: "“Reviewed information is available for the indicated scope.”",
    summary: "Only a verified public resource, labeled with organization and scope.",
    guidanceText:
      "Reviewed information is available for the indicated scope through its verified public resource.",
  },
  {
    id: "authorized-elsewhere",
    label: "Authorized service elsewhere",
    dotColor: "#4267d5",
    quote:
      "“An authorized service may be available through a separate route.”",
    summary:
      "No transaction here. Linked only after independent release and safe handoff approval.",
    guidanceText:
      "An authorized service may be available through a separate verified organization route.",
  },
  {
    id: "temporarily-unavailable",
    label: "Temporarily unavailable",
    dotColor: "#e0a800",
    quote:
      "“This resource is temporarily unavailable. You can still read the guidance or return to the Help Center.”",
    summary: "Affected link removed; fallback remains.",
    guidanceText:
      "This resource is temporarily unavailable. You can still read the guidance or return to the Help Center.",
  },
  {
    id: "unknown-unverified",
    label: "Unknown / unverified",
    dotColor: "#94a3b8",
    quote: "“No verified service information is available for this scope.”",
    summary: "Fail closed. Availability is never inferred from location.",
    guidanceText:
      "No verified service information is available for this scope on this public page.",
  },
  {
    id: "expired-withdrawn",
    label: "Expired / withdrawn",
    dotColor: "#e0a800",
    quote: "“This resource is no longer available here.”",
    summary: "Approved replacement or Help Center; no stale link.",
    guidanceText:
      "This resource is no longer available here. Use the Help Center or approved guidance.",
  },
  {
    id: "market-restricted",
    label: "Market restricted",
    dotColor: "#4267d5",
    quote:
      "“Availability depends on the service and location. Check with the responsible organization.”",
    summary: "No claim of eligibility or person-specific status.",
    guidanceText:
      "Availability depends on the service and location. Check with the responsible organization.",
  },
];

export const PERMISSION_CALLOUTS: PermissionCallout[] = [
  {
    icon: "/payers-labs-pharmacies/icon-banner-lock.svg",
    text: "Do not enter membership identifiers, test results, prescriptions or other personal health information.",
    variant: "default",
  },
  {
    icon: "/payers-labs-pharmacies/icon-banner-people.svg",
    text: "Acting for someone else requires authority and permission through the responsible service.",
    variant: "default",
  },
  {
    icon: "/payers-labs-pharmacies/icon-banner-warning.svg",
    text: "This page is not medical advice or an emergency service. For an emergency, contact local emergency services.",
    variant: "alert",
  },
];

export const FAQ_CATEGORIES: FaqCategoryColumn[] = [
  {
    category: "Payers",
    items: [
      {
        id: "payer-eligibility",
        question: "Can Zoiko Access check my eligibility?",
        answer:
          "Not on this public help page. The responsible payer or plan administrator determines eligibility through its official process.",
      },
      {
        id: "payer-covered",
        question: "Does eligibility mean my care is covered?",
        answer:
          "Not necessarily. Coverage or payment depends on applicable arrangements and the responsible organization’s decision.",
      },
    ],
  },
  {
    category: "Labs",
    items: [
      {
        id: "lab-view",
        question: "Can I view my test results here?",
        answer:
          "No. Use the responsible provider or laboratory’s authorized result-release process.",
      },
      {
        id: "lab-explain",
        question: "Can Zoiko Access explain my results?",
        answer:
          "This page does not interpret results. An appropriately authorized healthcare professional can explain their clinical meaning.",
      },
    ],
  },
  {
    category: "Pharmacies",
    items: [
      {
        id: "pharmacy-order",
        question: "Can I order medicine from this page?",
        answer:
          "No. Follow the responsible pharmacy’s approved process for dispensing questions.",
      },
    ],
  },
  {
    category: "Using this page",
    items: [
      {
        id: "page-behalf",
        question: "Can I act on behalf of another person?",
        answer:
          "Public guidance can be read by anyone. Individual actions require appropriate authority and permission through the responsible service.",
      },
      {
        id: "page-signin",
        question: "Do I need to sign in?",
        answer:
          "No sign-in is required for public guidance. Separate services may require authorization.",
      },
      {
        id: "page-available",
        question: "How do I know if a resource is available?",
        answer:
          "Only reviewed resources with current scope and availability evidence should appear. An available resource does not establish individual eligibility.",
      },
      {
        id: "page-support",
        question: "Can I contact support here?",
        answer:
          "Use the Help Center or a verified authorized support route if available. No chat or ticket form is offered by this page.",
      },
    ],
  },
];

export const EXPLORE_MORE_TOPICS: ExploreTopicRow[] = [
  {
    title: "Help Center",
    description: "Public help topics and reviewed answers.",
    href: "/help-center",
    ctaLabel: "Open Help Center",
  },
  {
    title: "Privacy and permissions",
    description: "How permissions and personal information are handled.",
    statusLabel: "Not yet published",
  },
  {
    title: "Help topics",
    description: "Browse help organized by subject.",
    statusLabel: "Not yet published",
  },
  {
    title: "Help FAQ",
    description: "Short answers about using public help.",
    statusLabel: "Not yet published",
  },
  {
    title: "Accessibility and support",
    description: "Accessible alternatives and support status.",
    statusLabel: "Not yet published",
  },
];
