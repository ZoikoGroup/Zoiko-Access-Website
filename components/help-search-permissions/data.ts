export type ContentType = "Public guidance" | "Help article";

export type AudienceOption =
  | "All audiences"
  | "Patient"
  | "Caregiver / guardian"
  | "Clinician"
  | "Organization"
  | "Developer";

export type ContentFilterOption = "All content" | ContentType;

export interface RoleOrbItem {
  id: string;
  label: string;
  image: string;
  size: number;
  gradient: string;
  positionClass: string;
}

export interface SpecimenResultItem {
  id: string;
  title: string;
  description: string;
  contentType: ContentType;
  topicTag: string;
  audience: string;
  audienceTags: Exclude<AudienceOption, "All audiences">[];
  allAudiences: boolean;
  countryScope: string;
  reviewDate: string;
  owner: string;
  status: "Not yet published";
}

export interface PermissionConceptRow {
  concept: string;
  canExplain: string;
  neverShown: string;
}

export interface RelatedGuidanceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  gradient: string;
  published: boolean;
  href?: string;
  ctaLabel?: string;
}

export const HERO_ROLE_ORBS: RoleOrbItem[] = [
  {
    id: "caregiver",
    label: "Caregiver",
    image: "/help-search-permissions/role-caregiver.webp",
    size: 112,
    gradient:
      "linear-gradient(140deg, rgb(66, 103, 213) 3.67%, rgb(36, 59, 115) 96.33%)",
    positionClass: "left-[3%] top-[90px]",
  },
  {
    id: "patient",
    label: "Patient",
    image: "/help-search-permissions/role-patient.webp",
    size: 96,
    gradient:
      "linear-gradient(140deg, rgb(118, 87, 232) 3.67%, rgb(36, 59, 115) 96.33%)",
    positionClass: "left-[9.5%] top-[453px]",
  },
  {
    id: "developer",
    label: "Developer",
    image: "/help-search-permissions/role-developer.webp",
    size: 82,
    gradient:
      "linear-gradient(140deg, rgb(118, 87, 232) 3.67%, rgb(36, 59, 115) 96.33%)",
    positionClass: "left-[27%] top-[10px]",
  },
  {
    id: "clinician",
    label: "Clinician",
    image: "/help-search-permissions/role-clinician.webp",
    size: 128,
    gradient:
      "linear-gradient(140deg, rgb(118, 87, 232) 3.67%, rgb(22, 36, 90) 96.33%)",
    positionClass: "right-[4%] top-[70px]",
  },
  {
    id: "organization",
    label: "Organization",
    image: "/help-search-permissions/role-organization.webp",
    size: 100,
    gradient:
      "linear-gradient(140deg, rgb(91, 111, 216) 3.67%, rgb(36, 59, 115) 96.33%)",
    positionClass: "right-[7.1%] top-[471px]",
  },
];

export const SUGGESTED_SEARCHES = [
  { label: "Referrals", published: false, query: "referrals" },
  { label: "Permissions", published: true, query: "permissions" },
  { label: "Records", published: false, query: "records" },
  { label: "Accessibility", published: false, query: "accessibility" },
] as const;

export const BOUNDARY_STRIP_ITEMS = [
  "Not a grant",
  "Not a revocation",
  "Not a verification",
  "Not consent",
] as const;

export const AUDIENCE_OPTIONS: AudienceOption[] = [
  "All audiences",
  "Patient",
  "Caregiver / guardian",
  "Clinician",
  "Organization",
  "Developer",
];

export const CONTENT_TYPE_OPTIONS: ContentFilterOption[] = [
  "All content",
  "Help article",
  "Public guidance",
];

export const TOTAL_REGISTRY_RESULTS = 12;

export const SPECIMEN_RESULTS: SpecimenResultItem[] = [
  {
    id: "PM-01",
    title: "Can I act for another person?",
    description:
      "Learn why being a caregiver is not automatic authorization, and why the actual delegated role and permitted scope must be established independently.",
    contentType: "Public guidance",
    topicTag: "Delegation · Core",
    audience: "Caregiver / guardian",
    audienceTags: ["Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-02",
    title: "What does delegated permission mean?",
    description:
      "Understand how a defined permission may allow specific actions within an authorized scope, without implying universal access.",
    contentType: "Help article",
    topicTag: "Delegation · Core",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-03",
    title: "Does choosing an audience change what I can access?",
    description:
      "Selecting Patient, Caregiver or Clinician in public help changes displayed guidance, not identity or access rights.",
    contentType: "Help article",
    topicTag: "Audience · Core",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-04",
    title: "What does role-based access mean?",
    description:
      "Learn how access can be limited to a defined role and purpose, with actual access governed by the responsible service.",
    contentType: "Help article",
    topicTag: "Roles · Core",
    audience: "Clinician, Organization, Developer",
    audienceTags: ["Clinician", "Organization", "Developer"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-05",
    title: "Can permissions be limited or changed?",
    description:
      "Understand that permission scope and duration depend on the governing service and authorization; public search cannot make changes.",
    contentType: "Help article",
    topicTag: "Scope · Core",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-06",
    title: "Can public help tell me who has access?",
    description:
      "Public search cannot identify account holders, display active permissions or confirm another person’s access.",
    contentType: "Public guidance",
    topicTag: "Boundaries · Core",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-07",
    title: "What does revoking permission mean?",
    description:
      "Understand that revocation can affect future authorized actions; timing and existing disclosures depend on the responsible service and applicable policy.",
    contentType: "Help article",
    topicTag: "Revocation · Related",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-08",
    title: "What if I cannot access a feature?",
    description:
      "Availability and authorized access vary; this search cannot diagnose or unlock an account.",
    contentType: "Help article",
    topicTag: "Availability · Related",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-09",
    title: "What is the difference between permission and privacy?",
    description:
      "Understand how access authorization and information-handling principles are related but distinct.",
    contentType: "Public guidance",
    topicTag: "Privacy · Related",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
  {
    id: "PM-10",
    title: "What if I need to act for a child or dependent?",
    description:
      "Requirements vary by jurisdiction and circumstances; public help does not determine legal authority.",
    contentType: "Help article",
    topicTag: "Delegation · Related",
    audience: "Caregiver / guardian",
    audienceTags: ["Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    status: "Not yet published",
  },
];

export const PERMISSION_CONCEPTS: PermissionConceptRow[] = [
  {
    concept: "Identity",
    canExplain: "A verified identity may be required for account functions.",
    neverShown: "Account existence, identity proof, session status.",
  },
  {
    concept: "Audience selection",
    canExplain: "Changes the public guidance shown.",
    neverShown: "Authentication, role assignment or privilege.",
  },
  {
    concept: "Delegated permission",
    canExplain:
      "A defined, independently verified authorization may permit particular actions.",
    neverShown: "Authority based solely on a family or caregiver label.",
  },
  {
    concept: "Scope and duration",
    canExplain:
      "Permission may cover specific actions or time periods, subject to service rules.",
    neverShown:
      "Actual permissions, access expiry, records or audit history.",
  },
  {
    concept: "Revocation",
    canExplain:
      "Permissions can be changed or revoked through appropriate authorized processes where available.",
    neverShown:
      "Immediate effectiveness, actual revocation, changes to previously disclosed information.",
  },
  {
    concept: "Minors / dependents",
    canExplain:
      "Requirements can vary by jurisdiction, age, authority and service.",
    neverShown: "Individual legal rights or entitlement determination.",
  },
  {
    concept: "Organizational access",
    canExplain: "Actual access depends on approved role and policy.",
    neverShown:
      "Employee title, institution affiliation or partner status proving access.",
  },
  {
    concept: "Recovery",
    canExplain: "Use a verified official route if available.",
    neverShown:
      "Password reset, one-time codes, identity evidence or contact data collected by search.",
  },
];

export const RELATED_GUIDANCE_ITEMS: RelatedGuidanceItem[] = [
  {
    id: "help-center",
    title: "Help Center",
    description: "Browse public help topics and reviewed answers.",
    image: "/help-search-permissions/role-developer.webp",
    gradient:
      "linear-gradient(150deg, rgb(118, 87, 232) 3.67%, rgb(36, 59, 115) 96.33%)",
    published: true,
    href: "/help-center",
    ctaLabel: "Back to Help Center",
  },
  {
    id: "permissions-privacy",
    title: "Permissions and privacy",
    description: "How access authorization and information handling differ.",
    image: "/help-search-permissions/role-patient.webp",
    gradient:
      "linear-gradient(150deg, rgb(66, 103, 213) 3.67%, rgb(36, 59, 115) 96.33%)",
    published: false,
  },
  {
    id: "acting-for-another-person",
    title: "Acting for another person",
    description: "Featured answer on delegated roles and scope.",
    image: "/help-search-permissions/role-organization.webp",
    gradient:
      "linear-gradient(150deg, rgb(91, 111, 216) 3.67%, rgb(36, 59, 115) 96.33%)",
    published: false,
  },
  {
    id: "accessibility-and-support",
    title: "Accessibility and support",
    description: "Accessible alternatives for reading guidance, once verified.",
    image: "/help-search-permissions/related-accessibility.webp",
    gradient:
      "linear-gradient(150deg, rgb(139, 108, 255) 3.67%, rgb(36, 59, 115) 96.33%)",
    published: false,
  },
];
