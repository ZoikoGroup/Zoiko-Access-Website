import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import {
  HeroSection,
  DirectAnswerSection,
  WorkflowExplorerSection,
  SharedLifecycleSection,
  WorkflowDetailSection,
  SharedExceptionsSection,
  ResponsibilityPrivacySection,
  InteroperabilityEvidenceSection,
  CareLocationSection,
  InstitutionalReadinessSection,
  FaqSection,
  RelatedGuidanceSection,
  FinalCtaSection,
  WORKFLOW_DETAILS,
} from "@/components/healthcare-coordination-workflows";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Healthcare Coordination Workflows | Zoiko Access",
  description:
    "Explore how healthcare organizations and care teams may coordinate requests, handoffs, reviews and next actions where the relevant services and permissions are approved.",
};

export default function HealthcareCoordinationWorkflowsPage() {
  return (
    <main className={`${poppins.className} ${poppins.variable} w-full bg-white`}>
      <HeroSection />
      <DirectAnswerSection />
      <WorkflowExplorerSection />
      <SharedLifecycleSection />
      {WORKFLOW_DETAILS.map((workflow, idx) => (
        <WorkflowDetailSection
          key={workflow.id}
          workflow={workflow}
          altBg={idx % 2 === 1}
        />
      ))}
      <SharedExceptionsSection />
      <ResponsibilityPrivacySection />
      <InteroperabilityEvidenceSection />
      <CareLocationSection />
      <InstitutionalReadinessSection />
      <FaqSection />
      <RelatedGuidanceSection />
      <FinalCtaSection />
    </main>
  );
}
