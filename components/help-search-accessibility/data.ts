export type AccessibilityAudienceOption =
  | "All audiences"
  | "Patient"
  | "Caregiver / guardian"
  | "Clinician"
  | "Organization"
  | "Developer";

export type AccessibilityContentType = "Public guidance" | "Help article";
export type AccessibilityContentFilter =
  | "All content"
  | AccessibilityContentType;

export type TextScale = "standard" | "large" | "largest";

export interface AccessibilitySpecimenItem {
  id: string;
  title: string;
  description: string;
  contentType: AccessibilityContentType;
  topicGroup: string;
  intentTier: "Core intent" | "Related intent";
  audience: string;
  audienceTags: Exclude<AccessibilityAudienceOption, "All audiences">[];
  allAudiences: boolean;
  countryScope: string;
  reviewDate: string;
  owner: string;
}

export interface AccessNeedItem {
  id: string;
  label: string;
  icon: string;
  expectedInteraction: string;
  neverAssumed: string;
}

export interface AccessibilityRelatedItem {
  id: string;
  title: string;
  description: string;
  image: string;
  gradient: string;
  published: boolean;
  href?: string;
  ctaLabel?: string;
}

export const ACCESSIBILITY_SUGGESTED_SEARCHES = [
  { label: "Referrals", published: false },
  { label: "Permissions", published: false },
  { label: "Records", published: false },
  { label: "Accessibility", published: true },
] as const;

export const ACCESSIBILITY_AUDIENCE_OPTIONS: AccessibilityAudienceOption[] = [
  "All audiences",
  "Patient",
  "Caregiver / guardian",
  "Clinician",
  "Organization",
  "Developer",
];

export const ACCESSIBILITY_CONTENT_OPTIONS: AccessibilityContentFilter[] = [
  "All content",
  "Help article",
  "Public guidance",
];

export const TOTAL_ACCESSIBILITY_RESULTS = 12;

export const ACCESSIBILITY_SPECIMEN_ITEMS: AccessibilitySpecimenItem[] = [
  {
    id: "AC-01",
    title: "Accessibility and support",
    description:
      "Find public guidance about available accessible alternatives, assistive technologies and authorized support; availability must be verified.",
    contentType: "Public guidance",
    topicGroup: "Overview",
    intentTier: "Core intent",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-02",
    title: "How can I navigate using a keyboard?",
    description:
      "Proposed guidance on keyboard focus order, native interactive controls and avoiding keyboard traps; tested keyboard coverage must be verified before publication.",
    contentType: "Help article",
    topicGroup: "Keyboard",
    intentTier: "Core intent",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-03",
    title: "Can I use a screen reader?",
    description:
      "Proposed guidance on semantic headings, landmarks, status announcements and assistive-technology compatibility; screen-reader testing scope is unassigned.",
    contentType: "Help article",
    topicGroup: "Assistive tech",
    intentTier: "Core intent",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-04",
    title: "How can I make text easier to read?",
    description:
      "Proposed guidance explaining browser zoom, OS text scaling and page display options without overwriting user preferences.",
    contentType: "Help article",
    topicGroup: "Readability",
    intentTier: "Core intent",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-05",
    title: "What if I cannot use a mouse or touchscreen gesture?",
    description:
      "Proposed guidance on switch, voice-control and single-pointer alternatives where tested support is available.",
    contentType: "Help article",
    topicGroup: "Input",
    intentTier: "Core intent",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-06",
    title: "What if I cannot access a page or result?",
    description:
      "Proposed guidance on identifying alternative routes for reading public help when a page barrier occurs; search does not log a support ticket.",
    contentType: "Help article",
    topicGroup: "Support",
    intentTier: "Core intent",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-07",
    title: "How do contrast and display settings work?",
    description:
      "Proposed guidance on forced-colors modes, contrast preferences and device visual settings across public pages.",
    contentType: "Help article",
    topicGroup: "Display",
    intentTier: "Related intent",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-08",
    title: "Can I reduce motion?",
    description:
      "Proposed guidance on honoring OS reduced-motion settings and pausing decorative transitions in public help.",
    contentType: "Help article",
    topicGroup: "Motion",
    intentTier: "Related intent",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-09",
    title: "How can I understand help content more easily?",
    description:
      "Proposed guidance on plain-language structure, consistent headings and concise summaries across Help Center topics.",
    contentType: "Public guidance",
    topicGroup: "Clarity",
    intentTier: "Related intent",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
  {
    id: "AC-10",
    title: "Are accessible documents or alternative formats available?",
    description:
      "Proposed guidance on whether reviewed alternative formats are offered for specific published guides; availability varies and must be verified.",
    contentType: "Public guidance",
    topicGroup: "Formats",
    intentTier: "Related intent",
    audience: "Patient, Caregiver / guardian, Clinician, Organization",
    audienceTags: [
      "Patient",
      "Caregiver / guardian",
      "Clinician",
      "Organization",
    ],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
  },
];

export const ACCESS_NEEDS_ITEMS: AccessNeedItem[] = [
  {
    id: "keyboard-only",
    label: "Keyboard only",
    icon: "/help-search-accessibility/icon-need-keyboard.svg",
    expectedInteraction:
      "Native controls, skip link, visible logical focus, no keyboard trap.",
    neverAssumed: "That a mouse, gesture or touch is available.",
  },
  {
    id: "screen-reader",
    label: "Screen reader",
    icon: "/help-search-accessibility/icon-need-screen-reader.svg",
    expectedInteraction:
      "Semantic landmarks, descriptive labels, accessible states and live count context.",
    neverAssumed:
      "That visual layout, color contrast alone or hover cues convey meaning.",
  },
  {
    id: "low-vision",
    label: "Low vision / zoom",
    icon: "/help-search-accessibility/icon-need-low-vision.svg",
    expectedInteraction:
      "Browser zoom support, readable line spacing and page-level text size scaling.",
    neverAssumed: "That users view content at default viewport zoom or contrast.",
  },
  {
    id: "motor-access",
    label: "Motor access",
    icon: "/help-search-accessibility/icon-need-motor.svg",
    expectedInteraction:
      "Generous target areas, standard button controls and no precision drag gestures.",
    neverAssumed:
      "That rapid pointer movement, timed clicks or multi-finger gestures are possible.",
  },
  {
    id: "cognitive-language",
    label: "Cognitive / language",
    icon: "/help-search-accessibility/icon-need-cognitive.svg",
    expectedInteraction:
      "Predictable structure, clear topic headings and explicit distinction between guidance and actions.",
    neverAssumed:
      "That implied policies, jargon or unlabeled drafts can be interpreted without context.",
  },
  {
    id: "deaf-hard-of-hearing",
    label: "Deaf / hard of hearing",
    icon: "/help-search-accessibility/icon-need-deaf.svg",
    expectedInteraction:
      "Text-first public guidance with no audio-only instructions required to browse results.",
    neverAssumed:
      "That telephone-only routes or uncaptioned media work as the sole access option.",
  },
  {
    id: "motion-sensitivity",
    label: "Motion sensitivity",
    icon: "/help-search-accessibility/icon-need-motion.svg",
    expectedInteraction:
      "Respects reduced-motion preferences and provides an explicit page motion pause toggle.",
    neverAssumed:
      "That animated transitions are safe or comfortable for every reader.",
  },
  {
    id: "alternate-format",
    label: "Alternate format / support",
    icon: "/help-search-accessibility/icon-need-alt-format.svg",
    expectedInteraction:
      "Links to official Help Center channels where published accessibility options are documented.",
    neverAssumed:
      "That public search itself generates alternative formats or files support tickets.",
  },
];

export const ACCESSIBILITY_RELATED_ITEMS: AccessibilityRelatedItem[] = [
  {
    id: "help-center",
    title: "Help Center",
    description: "Browse public help topics and reviewed answers.",
    image: "/help-search-accessibility/related-help-center.webp",
    gradient:
      "linear-gradient(143deg, rgb(118, 87, 232) 7.7%, rgb(18, 15, 61) 92.3%)",
    published: true,
    href: "/help-center",
    ctaLabel: "Back to Help Center",
  },
  {
    id: "accessibility-support",
    title: "Accessibility and support",
    description:
      "Verified accessible alternatives and support routes, once released.",
    image: "/help-search-accessibility/related-accessibility-support.webp",
    gradient:
      "linear-gradient(143deg, rgb(66, 103, 213) 7.7%, rgb(18, 15, 61) 92.3%)",
    published: false,
  },
  {
    id: "help-center-faq",
    title: "Help Center FAQ",
    description: "Short answers about using help, including keyboard use.",
    image: "/help-search-accessibility/related-faq.webp",
    gradient:
      "linear-gradient(143deg, rgb(118, 87, 232) 7.7%, rgb(36, 59, 115) 92.3%)",
    published: false,
  },
];
