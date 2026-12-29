export type RecordContentType = "Public guidance" | "Help article";

export type RecordAudienceOption =
  | "All audiences"
  | "Patient"
  | "Caregiver / guardian"
  | "Clinician"
  | "Organization"
  | "Developer";

export type RecordContentFilter = "All content" | RecordContentType;

export type RecordCardTheme =
  | "featured-hero"
  | "lavender"
  | "white"
  | "dark-navy"
  | "periwinkle";

export interface RecordSpecimenCard {
  id: string;
  eyebrow: string;
  contentType: RecordContentType;
  title: string;
  description: string;
  audience: string;
  audienceTags: Exclude<RecordAudienceOption, "All audiences">[];
  allAudiences: boolean;
  countryScope: string;
  reviewDate: string;
  owner: string;
  theme: RecordCardTheme;
  cardIcon?: string;
}

export interface RecordConceptItem {
  number: string;
  title: string;
  canExplain: string;
  neverShown: string;
}

export interface RelatedRecordGuidanceItem {
  id: string;
  title: string;
  description: string;
  published: boolean;
  href?: string;
  ctaLabel?: string;
}

export const HERO_BREADCRUMB_PILLS = [
  { label: "Help Center", href: "/help-center" },
  { label: "Search" },
  { label: "Records" },
] as const;

export const RECORDS_SUGGESTED_SEARCHES = [
  { label: "Referrals", published: false },
  { label: "Permissions", published: false },
  { label: "Records", published: true },
  { label: "Accessibility", published: false },
] as const;

export const RECORD_AUDIENCE_OPTIONS: RecordAudienceOption[] = [
  "All audiences",
  "Patient",
  "Caregiver / guardian",
  "Clinician",
  "Organization",
  "Developer",
];

export const RECORD_CONTENT_OPTIONS: RecordContentFilter[] = [
  "All content",
  "Help article",
  "Public guidance",
];

export const TOTAL_RECORD_REGISTRY_COUNT = 12;

export const RECORD_SPECIMEN_CARDS: RecordSpecimenCard[] = [
  {
    id: "RC-01",
    eyebrow: "Public guidance · Ownership · Core intent",
    contentType: "Public guidance",
    title: "Who owns my health records?",
    description:
      "Learn why record ownership, custody, privacy obligations and access rights are different concepts, and why applicable rules vary by jurisdiction and service.",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "featured-hero",
  },
  {
    id: "RC-02",
    eyebrow: "Help article · Basics · Core intent",
    contentType: "Help article",
    title: "What is a health record?",
    description:
      "Understand the general types of information that a responsible health service may hold, without assuming any actual record exists on Zoiko Access.",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "lavender",
    cardIcon: "/help-search-records/icon-card-rc02.svg",
  },
  {
    id: "RC-03",
    eyebrow: "Help article · Boundaries · Core intent",
    contentType: "Help article",
    title: "Can I see my health records through public help?",
    description:
      "This public search finds approved information, not personal files, diagnostic results or account records.",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "white",
    cardIcon: "/help-search-records/icon-card-rc03.svg",
  },
  {
    id: "RC-04",
    eyebrow: "Help article · Access · Core intent",
    contentType: "Help article",
    title: "How can I ask about access to health records?",
    description:
      "Learn how to identify a responsible service and a verified access process where available; search itself does not send a request.",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "white",
    cardIcon: "/help-search-records/icon-card-rc04-rc06.svg",
  },
  {
    id: "RC-05",
    eyebrow: "Help article · Correction · Core intent",
    contentType: "Help article",
    title: "What if information in a health record is incorrect?",
    description:
      "Understand the concept of requesting review or correction through the responsible service; no guarantee of amendment or deletion.",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "dark-navy",
    cardIcon: "/help-search-records/icon-card-rc05.svg",
  },
  {
    id: "RC-06",
    eyebrow: "Help article · Access · Core intent",
    contentType: "Help article",
    title: "Who can access health records?",
    description:
      "Understand authorization and role boundaries; public help cannot verify an individual access right.",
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
    theme: "periwinkle",
    cardIcon: "/help-search-records/icon-card-rc04-rc06.svg",
  },
  {
    id: "RC-07",
    eyebrow: "Public guidance · Retention · Related intent",
    contentType: "Public guidance",
    title: "How long are health records kept?",
    description:
      "Retention obligations and procedures vary by record type, service and jurisdiction; no universal time period is asserted.",
    audience: "Organization, Clinician",
    audienceTags: ["Organization", "Clinician"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "white",
    cardIcon: "/help-search-records/icon-card-rc07.svg",
  },
  {
    id: "RC-08",
    eyebrow: "Help article · Sharing · Related intent",
    contentType: "Help article",
    title: "Can I download or share a copy?",
    description:
      "Availability and process depend on applicable service and authorization; public search cannot provide a record copy.",
    audience: "Patient, Caregiver / guardian",
    audienceTags: ["Patient", "Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "lavender",
    cardIcon: "/help-search-records/icon-card-rc08.svg",
  },
  {
    id: "RC-09",
    eyebrow: "Public guidance · Privacy · Related intent",
    contentType: "Public guidance",
    title: "What is the difference between records and privacy?",
    description:
      "Learn how handling of information and access rights relate to records, without assuming a particular controller role.",
    audience: "All audiences",
    audienceTags: [],
    allAudiences: true,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "white",
    cardIcon: "/help-search-records/icon-card-rc09.svg",
  },
  {
    id: "RC-10",
    eyebrow: "Public guidance · Delegation · Related intent",
    contentType: "Public guidance",
    title: "Can I act for another person?",
    description:
      "Learn why access to another person’s records requires independently established authorization; no automatic access based on relationship.",
    audience: "Caregiver / guardian",
    audienceTags: ["Caregiver / guardian"],
    allAudiences: false,
    countryScope: "Country scope: not yet assigned",
    reviewDate: "Review date: not yet assigned",
    owner: "Owner: not yet assigned",
    theme: "periwinkle",
    cardIcon: "/help-search-records/icon-card-rc10.svg",
  },
];

export const RECORD_CONCEPTS: RecordConceptItem[] = [
  {
    number: "01",
    title: "Record existence",
    canExplain: "Health services may hold records in their own systems.",
    neverShown: "Whether a particular patient, record or result exists.",
  },
  {
    number: "02",
    title: "Ownership / custody",
    canExplain:
      "Legal ownership, custody and responsibility can differ; jurisdiction review required.",
    neverShown: "A universal declaration of who owns records.",
  },
  {
    number: "03",
    title: "Access and copies",
    canExplain:
      "Access or copies may be available via verified authorized processes.",
    neverShown: "Actual entitlement, record preview, download or disclosure.",
  },
  {
    number: "04",
    title: "Correction",
    canExplain:
      "A responsible service may provide a review or correction process.",
    neverShown: "Actual amendments, guaranteed change or deletion.",
  },
  {
    number: "05",
    title: "Retention",
    canExplain:
      "Retention may depend on governing requirements and record type.",
    neverShown: "Universal retention period, actual deletion or expiry.",
  },
  {
    number: "06",
    title: "Sharing / portability",
    canExplain: "Authorized sharing or transfer arrangements vary.",
    neverShown: "Actual transfer, recipient, requested disclosure or export.",
  },
  {
    number: "07",
    title: "Clinical results",
    canExplain:
      "General education may distinguish records from clinical interpretation.",
    neverShown: "Result values, diagnosis, medical conclusion or advice.",
  },
  {
    number: "08",
    title: "Delegated access",
    canExplain: "Authorization must be established independently.",
    neverShown:
      "Automatic access because of a caregiver or professional label.",
  },
];

export const RELATED_RECORD_GUIDANCE: RelatedRecordGuidanceItem[] = [
  {
    id: "help-center",
    title: "Help Center",
    description: "Browse public help topics and reviewed answers.",
    published: true,
    href: "/help-center",
    ctaLabel: "Back to Help Center",
  },
  {
    id: "who-owns-records",
    title: "Who owns my health records?",
    description: "Featured answer on ownership, custody and access rights.",
    published: false,
  },
  {
    id: "privacy-and-permissions",
    title: "Privacy and permissions",
    description: "How information handling relates to record access.",
    published: false,
  },
  {
    id: "acting-for-another-person",
    title: "Acting for another person",
    description: "Why access for someone else needs independent authorization.",
    published: false,
  },
];
