import {
  PersonStanding,
  Calendar,
  Compass,
  Key,
  Lock,
  Pill,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export const AUDIENCES = [
  { id: "Patient", label: "Patient" },
  { id: "Caregiver", label: "Caregiver or guardian" },
  { id: "Clinician", label: "Clinician" },
  { id: "Organization", label: "Organization" },
  { id: "Developer", label: "Developer" },
  { id: "General", label: "General" },
] as const;

export type Audience = (typeof AUDIENCES)[number]["id"];

export interface HelpTopic {
  /** Anchor of the summary and suffix of its image files. */
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  answer: string;
  detail?: { label: string; text: string };
  roles?: { title: string; text: string }[];
  limits: string;
  /** Guide that is planned but not published yet. */
  upcomingGuide?: string;
  audiences: Audience[] | "all";
}

export const HELP_TOPICS: HelpTopic[] = [
  {
    id: "getting-started",
    title: "Getting started",
    description:
      "Understand how Zoiko Access works, what is educational and how location context affects available steps.",
    icon: Compass,
    color: "#7657E8",
    answer:
      "Zoiko Access provides information to help people understand healthcare navigation and the roles of participating organizations. Available actions depend on verified service and location context.",
    detail: {
      label: "What you can do here",
      text: "Read public guidance, review topic summaries and follow verified information links. No account or medical details needed for public help.",
    },
    limits:
      "Reading information or selecting a location does not book care, confirm eligibility or activate a service.",
    audiences: ["General", "Patient", "Caregiver", "Organization"],
  },
  {
    id: "accounts-permissions",
    title: "Accounts and permissions",
    description:
      "Learn about account access, delegated roles and the limits of acting for another person.",
    icon: Key,
    color: "#4267D5",
    answer:
      "Access to information or an action depends on the approved role and permission. Acting for someone else requires an authorized arrangement; being a family member or caregiver does not automatically grant access.",
    detail: {
      label: "What to understand",
      text: "Who may act, what the authorization covers, what limits or expiry apply, and which approved organization manages the permission.",
    },
    limits:
      "This page cannot sign you in, validate identity, reveal whether an account exists, grant permission or revoke access. Never share passwords, health identifiers or documents here.",
    upcomingGuide: "Can I act for another person?",
    audiences: ["Patient", "Caregiver", "Clinician", "Organization", "General"],
  },
  {
    id: "referrals-appointments",
    title: "Referrals and appointments",
    description: "Understand requests, confirmation and who owns the next step.",
    icon: Calendar,
    color: "#243B73",
    answer:
      "A request means a step has been submitted or initiated according to its responsible service. It is not the same as a confirmed appointment or an accepted referral. Confirmation must come from the authorized organization.",
    detail: {
      label: "What to understand",
      text: "The responsible organization, the status source, which next steps are supported, and whether an actual confirmation exists.",
    },
    limits:
      "This page cannot book, cancel, reschedule, confirm or track a real appointment or referral. No real status, timeline, queue or slot is shown.",
    upcomingGuide: "What “requested” and “confirmed” mean",
    audiences: ["Patient", "Caregiver", "Clinician", "Organization", "General"],
  },
  {
    id: "records-privacy",
    title: "Records and privacy",
    description:
      "Explore source responsibility, permitted information access and privacy boundaries.",
    icon: Lock,
    color: "#5B6FD8",
    answer:
      "Health information comes from accountable sources and must be handled within approved permissions and applicable rules. Access, correction or disclosure requests depend on the responsible organization and the rules that apply.",
    detail: {
      label: "What to understand",
      text: "Source responsibility, authorized access, purpose, restrictions and how an approved correction process works.",
    },
    limits:
      "This page does not display records, identify whether someone has a record, change a clinical record or process data-rights requests.",
    upcomingGuide: "Who owns my health records?",
    audiences: ["Patient", "Caregiver", "Clinician", "Organization", "General"],
  },
  {
    id: "clinicians-institutions",
    title: "Clinicians and institutions",
    description:
      "Understand accountable roles, coordination and authorized integrations.",
    icon: Stethoscope,
    color: "#8B6CFF",
    answer:
      "Healthcare professionals and institutions have distinct responsibilities for clinical decisions, referrals and coordination. Digital information or a technical acknowledgement does not transfer clinical responsibility.",
    detail: {
      label: "What to understand",
      text: "Roles, source authority, approved workflow scope, referral handoff and responsible review.",
    },
    limits:
      "This page does not provide clinical decisions, worklists, referral routing or integration activation.",
    upcomingGuide: "Clinicians and institutions guide",
    audiences: ["Clinician", "Organization", "Developer", "General"],
  },
  {
    id: "payers-labs-pharmacies",
    title: "Payers, labs and pharmacies",
    description: "Explore these specialist roles and their distinct permissions.",
    icon: Pill,
    color: "#3550B8",
    answer:
      "Payers, laboratories and pharmacies participate in healthcare through distinct responsibilities and permissions. Eligibility, diagnostic results and dispensing actions stay with the appropriate authorized organization.",
    roles: [
      {
        title: "Payer",
        text: "Eligibility or authorization information is not a guarantee of payment or clinical eligibility.",
      },
      {
        title: "Laboratory",
        text: "Result delivery is not clinical interpretation or review.",
      },
      {
        title: "Pharmacy",
        text: "A prescription-related request is not dispensing or availability confirmation.",
      },
    ],
    limits:
      "No claims submission, eligibility lookup, result access, prescription action or medication advice here.",
    upcomingGuide: "Payers, labs and pharmacies guide",
    audiences: ["Organization", "Clinician", "Developer", "General"],
  },
  {
    id: "accessibility-support",
    title: "Accessibility and support",
    description:
      "Find accessible ways to use guidance and understand when support is available.",
    icon: PersonStanding,
    color: "#2F7FD8",
    answer:
      "Public help should be usable with different devices and assistive technologies. Browse the topics, use accessible links and review verified alternatives when a support channel is available.",
    detail: {
      label: "What to understand",
      text: "Keyboard navigation, readable content, display preferences and approved support alternatives.",
    },
    limits:
      "A support channel isn’t open just because its name appears. This page doesn’t create a ticket, start a chat or collect disability or medical details. Contact support is not available from this page.",
    upcomingGuide: "Accessibility and support guide",
    audiences: "all",
  },
];

/** Every word in the query must appear in the topic's title or text. */
export function filterHelpTopics(query: string, audience: Audience | null) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return HELP_TOPICS.filter((topic) => {
    if (audience && topic.audiences !== "all" && !topic.audiences.includes(audience)) {
      return false;
    }
    const text = [
      topic.title,
      topic.description,
      topic.answer,
      topic.detail?.text,
      ...(topic.roles ?? []).map((role) => `${role.title} ${role.text}`),
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
