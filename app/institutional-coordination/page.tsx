import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import {
  HeroSection,
  DirectAnswerSection,
  WhoItServesSection,
  CoordinationWorkflowsSection,
  HandoffModelSection,
  StatusExceptionsSection,
  InteroperabilitySection,
  ResponsibilityPrivacySection,
  EvidenceReadinessSection,
  CareLocationSection,
  InstitutionalEvaluationSection,
  FaqSection,
  RelatedGuidanceSection,
  FinalCtaSection,
} from "@/components/institutional-coordination";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Institutional Coordination | Zoiko Access",
  description:
    "Zoiko Access is designed to help authorized healthcare organizations understand and coordinate patient access, referrals and care transitions, while clinical decisions and source records stay with the responsible teams.",
};

export default function InstitutionalCoordinationPage() {
  return (
    <main className={`${poppins.className} ${poppins.variable} w-full bg-white`}>
      <HeroSection />
      <DirectAnswerSection />
      <WhoItServesSection />
      <CoordinationWorkflowsSection />
      <HandoffModelSection />
      <StatusExceptionsSection />
      <InteroperabilitySection />
      <ResponsibilityPrivacySection />
      <EvidenceReadinessSection />
      <CareLocationSection />
      <InstitutionalEvaluationSection />
      <FaqSection />
      <RelatedGuidanceSection />
      <FinalCtaSection />
    </main>
  );
}
