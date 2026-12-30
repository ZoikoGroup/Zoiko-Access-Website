export interface HeroFeature {
  icon: string;
  label: string;
}

export interface HeroOverlayBadge {
  icon: string;
  title: string;
  subtitle: string;
  positionClass: string;
}

export interface HeroCardTopic {
  icon: string;
  label: string;
  href: string;
}

export interface TopicStepCard {
  icon: string;
  title: string;
  description: string;
  href: string;
}

export interface AlternativeGuideline {
  code: string;
  icon: string;
  title: string;
  description: string;
}

export interface AssistiveTechCard {
  code: string;
  image: string;
  imageAlt: string;
  icon: string;
  title: string;
  description: string;
}

export interface CompatibilityMetric {
  label: string;
  value: string;
}

export interface PlannedEnvironment {
  icon: string;
  title: string;
  description: string;
  status: string;
}

export interface SupportStatusRule {
  id: string;
  label: string;
  dotColor: string;
  message: string;
  when: string;
}

export interface PrivacySafetyCard {
  icon: string;
  title: string;
  description: string;
  variant: "default" | "alert";
}

export interface SupportFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RelatedHelpCard {
  icon: string;
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
  statusLabel?: string;
}

export const HERO_FEATURES: HeroFeature[] = [
  {
    icon: "/accessibility-and-support/icon-hero-disclosure.svg",
    label: "No disclosure needed",
  },
  {
    icon: "/accessibility-and-support/icon-hero-keyboard.svg",
    label: "Keyboard-operable design",
  },
  {
    icon: "/accessibility-and-support/icon-hero-zoom.svg",
    label: "Text and zoom friendly",
  },
  {
    icon: "/accessibility-and-support/icon-hero-verified.svg",
    label: "Verified support only",
  },
];

export const HERO_OVERLAY_BADGES: HeroOverlayBadge[] = [
  {
    icon: "/accessibility-and-support/icon-badge-keyboard.svg",
    title: "Keyboard",
    subtitle: "Tab, Enter, Space",
    positionClass: "lg:left-0 lg:top-[120px]",
  },
  {
    icon: "/accessibility-and-support/icon-badge-screen-reader.svg",
    title: "Screen readers",
    subtitle: "Tested scope only",
    positionClass: "lg:left-[-14px] lg:top-[300px]",
  },
  {
    icon: "/accessibility-and-support/icon-badge-zoom.svg",
    title: "Zoom and text size",
    subtitle: "Content reflows",
    positionClass: "lg:left-[28px] lg:top-[476px]",
  },
];

export const HERO_CARD_TOPICS: HeroCardTopic[] = [
  {
    icon: "/accessibility-and-support/icon-card-alternatives.svg",
    label: "Alternatives",
    href: "#accessible-alternatives",
  },
  {
    icon: "/accessibility-and-support/icon-card-assistive.svg",
    label: "Assistive tech",
    href: "#assistive-technology",
  },
  {
    icon: "/accessibility-and-support/icon-card-support.svg",
    label: "Support",
    href: "#support-options",
  },
  {
    icon: "/accessibility-and-support/icon-card-privacy.svg",
    label: "Privacy",
    href: "#privacy-and-safety",
  },
];

export const TOPIC_STEP_CARDS: TopicStepCard[] = [
  {
    icon: "/accessibility-and-support/icon-topic-alternatives.svg",
    title: "Accessible alternatives",
    description:
      "Reading guidance, alternate formats and plain-language navigation.",
    href: "#accessible-alternatives",
  },
  {
    icon: "/accessibility-and-support/icon-topic-assistive.svg",
    title: "Assistive technology",
    description:
      "Screen readers, keyboard focus, zoom, contrast, motion and touch.",
    href: "#assistive-technology",
  },
  {
    icon: "/accessibility-and-support/icon-topic-support.svg",
    title: "Support options",
    description:
      "What support is verified for this page today, and what to do next.",
    href: "#support-options",
  },
];

export const ACCESSIBLE_ALTERNATIVES: AlternativeGuideline[] = [
  {
    code: "AS-01",
    icon: "/accessibility-and-support/icon-as01-reading.svg",
    title: "Reading guidance",
    description:
      "Use clear headings and topic links to find the information you need. Browser text settings and zoom may help; supported behavior is listed only after testing.",
  },
  {
    code: "AS-02",
    icon: "/accessibility-and-support/icon-as02-formats.svg",
    title: "Alternate formats",
    description:
      "Where an alternative format is available, the resource will identify it. If no format is verified, use another published text resource or return to the Help Center.",
  },
  {
    code: "AS-03",
    icon: "/accessibility-and-support/icon-as03-keyboard.svg",
    title: "Keyboard alternative",
    description:
      "Use standard browser navigation and native focusable controls. The page design must permit keyboard operation without a pointer.",
  },
  {
    code: "AS-04",
    icon: "/accessibility-and-support/icon-as04-media.svg",
    title: "Visual or audio alternative",
    description:
      "Essential information must be available as text. If media is introduced, provide the applicable accessible equivalent and verify it.",
  },
  {
    code: "AS-05",
    icon: "/accessibility-and-support/icon-as05-navigation.svg",
    title: "Plain-language navigation",
    description:
      "Start with the topic that matches your task. You can return to the topic list at any time without submitting personal information.",
  },
  {
    code: "AS-06",
    icon: "/accessibility-and-support/icon-as06-documents.svg",
    title: "Accessible documents",
    description:
      "Use the verified accessible version when available. Availability depends on the specific resource and its published format.",
  },
];

export const ASSISTIVE_TECHNOLOGY_CARDS: AssistiveTechCard[] = [
  {
    code: "AS-07",
    image: "/accessibility-and-support/as07-screen-readers.webp",
    imageAlt: "Studio headphones representing screen reader audio guidance",
    icon: "/accessibility-and-support/icon-as07-screen-readers.svg",
    title: "Screen readers",
    description:
      "Use your preferred screen reader and browser. Published compatibility information must describe the actual tested page and version, rather than promising that every setup is supported.",
  },
  {
    code: "AS-08",
    image: "/accessibility-and-support/as08-keyboard-focus.webp",
    imageAlt: "Desktop keyboard representing keyboard focus navigation",
    icon: "/accessibility-and-support/icon-as08-keyboard.svg",
    title: "Keyboard focus",
    description:
      "Use keyboard navigation to move between links and controls. A visible focus indicator and logical reading order are required for this page.",
  },
  {
    code: "AS-09",
    image: "/accessibility-and-support/as09-zoom-resize.webp",
    imageAlt: "Person adjusting laptop view representing zoom and text resize",
    icon: "/accessibility-and-support/icon-as09-zoom.svg",
    title: "Zoom and text resize",
    description:
      "Browser zoom and text size preferences can help with readability. The page must reflow so ordinary text and controls remain usable.",
  },
  {
    code: "AS-10",
    image: "/accessibility-and-support/as10-contrast-display.webp",
    imageAlt: "High-contrast interior accent representing display preferences",
    icon: "/accessibility-and-support/icon-as10-contrast.svg",
    title: "Contrast and display preferences",
    description:
      "Use device display preferences where helpful. Information and states must not depend on color alone.",
  },
  {
    code: "AS-11",
    image: "/accessibility-and-support/as11-motion-prefs.webp",
    imageAlt: "Person outdoors representing calm reduced-motion preferences",
    icon: "/accessibility-and-support/icon-as11-motion.svg",
    title: "Motion preferences",
    description:
      "The page must not require animation to understand or operate help. Nonessential motion follows device preferences.",
  },
  {
    code: "AS-12",
    image: "/accessibility-and-support/as12-touch-switch.webp",
    imageAlt: "Portrait representing approachable touch and switch access",
    icon: "/accessibility-and-support/icon-as12-touch.svg",
    title: "Touch and switch access",
    description:
      "Controls must not require a complex gesture or fine pointer precision. Use standard operable links and buttons.",
  },
];

export const COMPATIBILITY_METRICS: CompatibilityMetric[] = [
  { label: "Current scope", value: "Not yet published" },
  { label: "Release evidence", value: "Pending" },
  { label: "Reviewed date", value: "Not yet published" },
];

export const PLANNED_ENVIRONMENTS: PlannedEnvironment[] = [
  {
    icon: "/accessibility-and-support/icon-env-desktop.svg",
    title: "Windows Chrome + NVDA",
    description:
      "Skip link, landmarks, topic anchors, support status, links and return.",
    status: "Not yet tested",
  },
  {
    icon: "/accessibility-and-support/icon-env-desktop.svg",
    title: "Windows Edge + Narrator",
    description: "Same core tasks plus forced colors and focus.",
    status: "Not yet tested",
  },
  {
    icon: "/accessibility-and-support/icon-env-desktop.svg",
    title: "macOS Safari + VoiceOver",
    description: "Rotor, headings, link navigation and native disclosure.",
    status: "Not yet tested",
  },
  {
    icon: "/accessibility-and-support/icon-env-mobile.svg",
    title: "iOS Safari + VoiceOver",
    description: "Swipe reading, touch exploration, anchor and Back.",
    status: "Not yet tested",
  },
  {
    icon: "/accessibility-and-support/icon-env-mobile.svg",
    title: "Android Chrome + TalkBack",
    description: "Reading order, link operation, return and status.",
    status: "Not yet tested",
  },
  {
    icon: "/accessibility-and-support/icon-env-keyboard.svg",
    title: "Desktop keyboard only",
    description: "Tab and Shift+Tab, Enter, no trap; zoom and sticky header.",
    status: "Not yet tested",
  },
  {
    icon: "/accessibility-and-support/icon-env-touch.svg",
    title: "Touch and switch access",
    description: "Operate without drag, hover or multipoint gestures.",
    status: "Not yet tested",
  },
  {
    icon: "/accessibility-and-support/icon-env-prefs.svg",
    title: "Cross-platform preferences",
    description: "Text spacing, forced colors, zoom, reduced motion.",
    status: "Not yet tested",
  },
];

export const SUPPORT_STATUS_RULES: SupportStatusRule[] = [
  {
    id: "unknown",
    label: "Unknown / default",
    dotColor: "#94a3b8",
    message:
      "No verified support channel is currently listed for this page. Browse public guidance or return to the Help Center.",
    when: "When: Shown now",
  },
  {
    id: "available",
    label: "Available",
    dotColor: "#16a34a",
    message:
      "A verified support channel is shown with its confirmed owner, scope, accessible format, and destination.",
    when: "When: Owner, scope, destination and accessibility are verified",
  },
  {
    id: "restricted",
    label: "Restricted",
    dotColor: "#d97706",
    message:
      "Support is limited to the published audience, role, or hours stated alongside the verified destination.",
    when: "When: Eligible scope or access rules apply",
  },
  {
    id: "temporarily-unavailable",
    label: "Temporarily unavailable",
    dotColor: "#ea580c",
    message:
      "The previously listed channel is temporarily paused. Use published guidance or return to the Help Center while offline.",
    when: "When: Verified channel is temporarily paused",
  },
  {
    id: "expired",
    label: "Expired / withdrawn",
    dotColor: "#dc2626",
    message:
      "This support listing has been withdrawn or expired and is no longer offered on this page.",
    when: "When: Verification period ended or route retired",
  },
  {
    id: "no-matching-market",
    label: "No matching market",
    dotColor: "#64748b",
    message:
      "No verified support route is published for this region or program context. Browse public guidance instead.",
    when: "When: Outside covered service scope",
  },
  {
    id: "could-not-open",
    label: "Could not open",
    dotColor: "#7657e8",
    message:
      "The destination failed readiness verification or could not load safely. Use reviewed help content instead.",
    when: "When: Destination availability check failed",
  },
];

export const PRIVACY_SAFETY_CARDS: PrivacySafetyCard[] = [
  {
    icon: "/accessibility-and-support/icon-privacy-shield.svg",
    title: "Privacy",
    description:
      "Do not enter or send health details, account credentials, records or disability information through public help.",
    variant: "default",
  },
  {
    icon: "/accessibility-and-support/icon-privacy-permissions.svg",
    title: "Permissions",
    description:
      "Reading help or choosing a topic does not establish identity or grant access to anyone’s information.",
    variant: "default",
  },
  {
    icon: "/accessibility-and-support/icon-privacy-safety.svg",
    title: "Safety",
    description:
      "This is not a medical or emergency service. For an emergency, contact local emergency services.",
    variant: "alert",
  },
];

export const SUPPORT_FAQ_ITEMS: SupportFaqItem[] = [
  {
    id: "help-with",
    question: "What can support help with?",
    answer:
      "Verified support routes may provide navigation assistance or accessibility guidance within their published scope. They do not automatically provide clinical care or access to another person’s information.",
  },
  {
    id: "report-barrier",
    question: "How do I report a barrier?",
    answer:
      "If an authorized reporting route is published, follow its stated instructions. If no verified route is listed, return to the Help Center or use a reviewed alternative.",
  },
  {
    id: "disclose-disability",
    question: "Do I need to disclose a disability?",
    answer:
      "No disability information is required to read public help. Do not enter health details or personal identifiers here.",
  },
  {
    id: "request-accommodation",
    question: "Can I request an accommodation here?",
    answer:
      "This public information page does not submit accommodation requests. Use an independently verified authorized process if available.",
  },
  {
    id: "change-permissions",
    question: "Does accessibility guidance change permissions?",
    answer:
      "No. Reading help or selecting a topic does not establish identity or grant access.",
  },
  {
    id: "emergency-clinical",
    question: "Is this emergency or clinical support?",
    answer:
      "No. This page provides general information. For an emergency, contact local emergency services.",
  },
];

export const RELATED_REVIEWED_HELP_CARDS: RelatedHelpCard[] = [
  {
    icon: "/accessibility-and-support/icon-related-help-center.svg",
    title: "Help Center",
    description: "Public help topics and reviewed answers.",
    href: "/help-center",
    ctaLabel: "Open Help Center",
  },
  {
    icon: "/accessibility-and-support/icon-related-topics.svg",
    title: "Explore help topics",
    description: "Browse help organized by subject.",
    statusLabel: "Not yet published",
  },
  {
    icon: "/accessibility-and-support/icon-related-faq.svg",
    title: "Help FAQ",
    description: "Short answers about using public help.",
    statusLabel: "Not yet published",
  },
  {
    icon: "/accessibility-and-support/icon-related-search.svg",
    title: "Search accessibility help",
    description: "Search reviewed accessibility guidance.",
    statusLabel: "Not yet published",
  },
];
