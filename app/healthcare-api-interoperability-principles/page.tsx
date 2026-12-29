import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import {
  ApiOverview,
  AvailabilityStatusBaseline,
  CapabilityFamiliesConnect,
  HowInformationMovesSequence,
  EvidenceProvenanceSource,
  PolicyGatesTable,
  StandardsRegistryTested,
  DocsAndEnvironments,
  ImplementationPhases,
  UncertaintyFailureHandling,
  FrequentlyAskedQuestionsImage,
  AssessIntegrationReadiness,
} from "@/components/healthcare-api-interoperability-principles";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "API & Interoperability Overview | Zoiko Access",
  description:
    "Understand the principles and governance for connecting healthcare systems with Zoiko Access. Actual interfaces depend on approved partners, technical readiness, lawful permissions and market activation.",
};

export default function ApiInteroperabilityPage() {
  return (
    <main
      className={`${inter.variable} ${poppins.variable} font-[family-name:var(--font-inter)] bg-white text-[#16213E]`}
    >
      <ApiOverview />
      <AvailabilityStatusBaseline />
      <CapabilityFamiliesConnect />
      <HowInformationMovesSequence />
      <EvidenceProvenanceSource />
      <PolicyGatesTable />
      <StandardsRegistryTested />
      <DocsAndEnvironments />
      <ImplementationPhases />
      <UncertaintyFailureHandling />
      <FrequentlyAskedQuestionsImage />
      <AssessIntegrationReadiness />
    </main>
  );
}
