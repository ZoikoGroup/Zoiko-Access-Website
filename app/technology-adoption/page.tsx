import type { Metadata } from "next";
import {
  HeroSection,
  OnThisPageNav,
  ClaimTiers,
  SourceArchitecture,
  ProvenanceFlow,
  InteropPrinciples,
  IdentityBoundaries,
  SecurityControls,
  ReadinessChecklist,
  AdoptionPhases,
  DependencyRegister,
  ExceptionsTable,
  DecisionGates,
  RoleValueGrid,
  AdoptionFaq,
  RelatedPathways,
  TechnologyAdoptionCta,
} from "@/components/technology-adoption";
import { poppins, fontPoppins } from "@/components/technology-adoption/fonts";

export const metadata: Metadata = {
  title: "Technology & Adoption | Zoiko Access",
  description:
    "Explore how permissioned coordination is intended to work alongside source systems, and what your organization should evaluate before considering adoption.",
};

export default function TechnologyAdoptionPage() {
  return (
    <main className={`${poppins.variable} ${fontPoppins} w-full bg-white`}>
      <HeroSection />
      <OnThisPageNav />
      <ClaimTiers />
      <SourceArchitecture />
      <ProvenanceFlow />
      <InteropPrinciples />
      <IdentityBoundaries />
      <SecurityControls />
      <ReadinessChecklist />
      <AdoptionPhases />
      <DependencyRegister />
      <ExceptionsTable />
      <DecisionGates />
      <RoleValueGrid />
      <AdoptionFaq />
      <RelatedPathways />
      <TechnologyAdoptionCta />
    </main>
  );
}
