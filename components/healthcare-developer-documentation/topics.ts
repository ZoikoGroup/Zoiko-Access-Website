import {
  CodeXml,
  Database,
  FlaskConical,
  Lock,
  Rocket,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface Topic {
  icon: LucideIcon;
  title: string;
  description: string;
  /** id of the section on this page that covers the topic. */
  target: string;
}

export const TOPICS: Topic[] = [
  {
    icon: Rocket,
    title: "Getting started",
    description:
      "Understand purpose, responsibilities and the approvals needed before an integration is evaluated.",
    target: "integration-prerequisites",
  },
  {
    icon: Lock,
    title: "Authorization and security",
    description:
      "Understand scoped access, evidence and security controls without assuming supported authentication methods.",
    target: "authorization-security",
  },
  {
    icon: Database,
    title: "Data and provenance",
    description:
      "Learn why source, version, timestamps and corrections must remain traceable.",
    target: "data-events-errors",
  },
  {
    icon: CodeXml,
    title: "API contract concepts",
    description:
      "Learn what a reviewed interface contract must specify before implementation.",
    target: "contract-requirements",
  },
  {
    icon: Zap,
    title: "Events and errors",
    description:
      "Understand transport receipt, failure, duplicate delivery and escalation concepts.",
    target: "data-events-errors",
  },
  {
    icon: FlaskConical,
    title: "Testing and release",
    description:
      "Explore synthetic test expectations and independent release decisions.",
    target: "testing-release",
  },
];

/** Every word in the query must appear somewhere in the topic. */
export function filterTopics(query: string): Topic[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return TOPICS.filter((topic) => {
    const text = `${topic.title} ${topic.description} ${topic.target}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
