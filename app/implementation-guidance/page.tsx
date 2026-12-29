import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import {
  AssessmentScopeSection,
  AudienceSection,
  AuthoritySection,
  ContractsSection,
  ControlledTestingSection,
  ExceptionsRollbackSection,
  GuidanceCtaSection,
  GuidanceFaqSection,
  GuidanceHero,
  InterfaceDesignSection,
  LifecycleSection,
  OperationSection,
  ReadinessChecklistSection,
  ReleaseSection,
  ResourcesFinderSection,
  ValidationMatrixSection,
} from "@/components/implementation-guidance";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Healthcare Integration Implementation Guidance | Zoiko Access",
  description:
    "Understand the decisions, responsibilities and evidence needed to assess, design, validate and operate a governed healthcare connection.",
};

export default function ImplementationGuidancePage() {
  return (
    <main
      className={`${inter.className} ${poppins.variable} ${jetbrainsMono.variable} w-full bg-white`}
    >
      <GuidanceHero />
      <AudienceSection />
      <LifecycleSection />
      <AssessmentScopeSection />
      <InterfaceDesignSection />
      <ControlledTestingSection />
      <ReleaseSection />
      <OperationSection />
      <AuthoritySection />
      <ContractsSection />
      <ValidationMatrixSection />
      <ExceptionsRollbackSection />
      <ReadinessChecklistSection />
      <ResourcesFinderSection />
      <GuidanceFaqSection />
      <GuidanceCtaSection />
    </main>
  );
}
