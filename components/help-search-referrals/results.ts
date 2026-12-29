export const AUDIENCES = [
  "Patient",
  "Caregiver / guardian",
  "Clinician",
  "Organization",
  "Developer",
] as const;
export type Audience = (typeof AUDIENCES)[number];

export const CONTENT_TYPES = ["Public guidance", "Help article"] as const;
export type ContentType = (typeof CONTENT_TYPES)[number];

export interface HelpResult {
  code: string;
  type: ContentType;
  topic: string;
  intent: "Core intent" | "Related intent";
  title: string;
  description: string;
  audiences: Audience[];
}

/** Specimen entries only: none has a published article to link to yet. */
export const REFERRAL_RESULTS: HelpResult[] = [
  {
    code: "RF-01",
    type: "Public guidance",
    topic: "Referral status",
    intent: "Core intent",
    title: "What requested and confirmed mean",
    description:
      "A request is not confirmation; only the responsible service can confirm its actual status.",
    audiences: ["Patient", "Caregiver / guardian"],
  },
  {
    code: "RF-02",
    type: "Help article",
    topic: "Referral basics",
    intent: "Core intent",
    title: "What is a healthcare referral?",
    description:
      "Understand a referral as a care coordination concept and why arrangements differ across services.",
    audiences: ["Patient", "Caregiver / guardian"],
  },
  {
    code: "RF-03",
    type: "Help article",
    topic: "Referral basics",
    intent: "Core intent",
    title: "What happens after a referral request?",
    description:
      "Understand potential review and handoff steps without assuming approval or timing.",
    audiences: ["Patient", "Caregiver / guardian"],
  },
  {
    code: "RF-04",
    type: "Help article",
    topic: "Referral status",
    intent: "Core intent",
    title: "Can I check my referral status here?",
    description:
      "Public search does not retrieve personal records or verify referral status.",
    audiences: ["Patient", "Caregiver / guardian"],
  },
  {
    code: "RF-05",
    type: "Help article",
    topic: "Responsibilities",
    intent: "Core intent",
    title: "Who handles a referral?",
    description:
      "Understand that the responsible provider or institution determines applicable next steps.",
    audiences: ["Patient", "Clinician"],
  },
  {
    code: "RF-06",
    type: "Help article",
    topic: "Referral basics",
    intent: "Core intent",
    title: "Referral and appointment — what is the difference?",
    description:
      "A referral and an appointment are distinct concepts; one does not establish the other.",
    audiences: ["Patient", "Caregiver / guardian"],
  },
  {
    code: "RF-07",
    type: "Public guidance",
    topic: "Workflow",
    intent: "Related intent",
    title: "Referral intake and routing",
    description:
      "Explore general institutional workflow concepts; this is not a referral submission form.",
    audiences: ["Organization", "Clinician"],
  },
  {
    code: "RF-08",
    type: "Public guidance",
    topic: "Permissions",
    intent: "Related intent",
    title: "Acting for another person",
    description:
      "Access or action requires independently established permission; choosing an audience changes no authorization.",
    audiences: ["Caregiver / guardian"],
  },
  {
    code: "RF-09",
    type: "Help article",
    topic: "Referral status",
    intent: "Related intent",
    title: "What if a referral is not confirmed?",
    description:
      "A lack of confirmation in public help does not identify your actual status; use a verified responsible service.",
    audiences: ["Patient", "Caregiver / guardian"],
  },
  {
    code: "RF-10",
    type: "Public guidance",
    topic: "Availability",
    intent: "Related intent",
    title: "Understanding market and service availability",
    description:
      "Public help describes scope; available actions depend on verified service and role.",
    audiences: ["Organization", "Developer"],
  },
  // TODO(content): the design only shows page 1. Confirm RF-11 and RF-12
  // against the editorial registry before release.
  {
    code: "RF-11",
    type: "Help article",
    topic: "Privacy",
    intent: "Related intent",
    title: "Referral information and privacy",
    description:
      "Public help cannot show who holds or can see referral information; ask the responsible service.",
    audiences: ["Patient", "Caregiver / guardian"],
  },
  {
    code: "RF-12",
    type: "Public guidance",
    topic: "Accessibility",
    intent: "Related intent",
    title: "Accessible ways to read referral guidance",
    description:
      "Understand general options for reading public guidance; no individual arrangement is made here.",
    audiences: ["Patient", "Caregiver / guardian"],
  },
];

export const PAGE_SIZE = 10;

/** Only approved topic words are searchable. Referrals is the only one so far. */
export const isReferralSearch = (query: string) =>
  /^(healthcare |medical )?referrals?$/i.test(query.trim());
