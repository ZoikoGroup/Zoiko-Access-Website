import type { Metadata } from "next";
import {
  HeroSection,
  UseCases,
  OperatingModel,
  GovernanceRoles,
  ControlledExchange,
  LawfulSafeguards,
  ProgramStatus,
  IntegrationExpectations,
  EvaluationStages,
  ExceptionsHandling,
  EvidenceCatalog,
  GovFaq,
  RelatedDestinations,
  NextStepCta,
} from "@/components/government-public-health";
import {
  poppins,
  fontPoppins,
} from "@/components/government-public-health/fonts";

export const metadata: Metadata = {
  title: "Government & Public Health | Zoiko Access",
  description:
    "Explore how public bodies can evaluate healthcare access and coordination programs within an approved mandate, defined data authority and accountable clinical partnerships.",
};

export default function GovernmentPublicHealthPage() {
  return (
    <main className={`${poppins.variable} ${fontPoppins} w-full bg-white`}>
      <HeroSection />
      <UseCases />
      <OperatingModel />
      <GovernanceRoles />
      <ControlledExchange />
      <LawfulSafeguards />
      <ProgramStatus />
      <IntegrationExpectations />
      <EvaluationStages />
      <ExceptionsHandling />
      <EvidenceCatalog />
      <GovFaq />
      <RelatedDestinations />
      <NextStepCta />
    </main>
  );
}
