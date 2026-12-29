import type { Metadata } from "next";
import { inter, poppins, fontInter } from "@/components/find-care/fonts";
import {
  ResearchHero,
  ResearchAudiences,
  Principles,
  CollaborationLifecycle,
  DataBoundaries,
  EthicsSafeguarding,
  InstitutionalRoles,
  ConsentPermissions,
  SecurityInteroperability,
  EvaluationPathway,
  UseCasePatterns,
  PublicEvidence,
  ResearchFaq,
  TrustNextStep,
} from "@/components/organizations-research-institutions";

export const metadata: Metadata = {
  title: "Research Institutions | Organizations | Zoiko Access",
  description:
    "Explore how research institutions can evaluate healthcare collaboration through study-specific authority, ethical review, participant protection and accountable data stewardship.",
};

export default function ResearchInstitutionsPage() {
  return (
    <main className={`${inter.variable} ${poppins.variable} ${fontInter}`}>
      <ResearchHero />
      <ResearchAudiences />
      <Principles />
      <CollaborationLifecycle />
      <DataBoundaries />
      <EthicsSafeguarding />
      <InstitutionalRoles />
      <ConsentPermissions />
      <SecurityInteroperability />
      <EvaluationPathway />
      <UseCasePatterns />
      <PublicEvidence />
      <ResearchFaq />
      <TrustNextStep />
    </main>
  );
}
