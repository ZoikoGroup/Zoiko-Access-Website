import { FileText, Key, Layers, Lock, ShieldCheck, User } from "lucide-react";
import { ConceptGrid, DocSection, TextLink, type ConceptCard } from "./shared";

const CONCEPTS: ConceptCard[] = [
  {
    icon: User,
    title: "Identity",
    description:
      "An approved actor and organization must be identified for the defined purpose.",
  },
  {
    icon: Key,
    title: "Permissions",
    description:
      "Access is limited to explicitly authorized data and action; permission isn’t transferable between purposes.",
  },
  {
    icon: Lock,
    title: "Credential handling",
    description:
      "Use only approved issuance and storage procedures. Never paste credentials into this website or its search.",
  },
  {
    icon: ShieldCheck,
    title: "Transport and integrity",
    description:
      "Document the agreed protections and verification requirements for each interface; no attestation implied.",
  },
  {
    icon: Layers,
    title: "Environment separation",
    description:
      "Sandbox and production credentials, endpoints and data stay independently authorized and isolated.",
  },
  {
    icon: FileText,
    title: "Audit and revocation",
    description:
      "Record approved changes and access; define expiry, revocation and incident ownership.",
  },
];

export default function AuthorizationSecuritySection() {
  return (
    <DocSection
      id="authorization-security"
      title="Authorization and security"
      description="Educational concepts. No OAuth flow, API-key mechanism, algorithm, encryption version or certification is asserted."
      image="authorization-security.webp"
      imageAlt="Person using a phone alongside a laptop at a wooden table"
    >
      <ConceptGrid items={CONCEPTS} />
      <TextLink href="/partners-integration-security">Integration Security</TextLink>
    </DocSection>
  );
}
