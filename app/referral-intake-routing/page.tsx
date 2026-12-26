import type { Metadata } from "next";
import { Poppins, Cousine } from "next/font/google";
import {
  HeroSection,
  JumpNavBar,
  DirectAnswerSection,
  AccountabilityMapSection,
  LifecycleSection,
  InformationCategoriesSection,
  RoutingSection,
  EvidenceGlossarySection,
  ReceiverDecisionsSection,
  ExceptionsSection,
  MessagesPermissionsSection,
  SourceSystemsSection,
  RiskControlsSection,
  InstitutionalEvaluationSection,
  ReadOnlyLocationSection,
  FaqSection,
  RelatedGuidanceSection,
  NextStepCtaSection,
} from "@/components/referral-intake-routing";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const cousine = Cousine({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cousine",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Referral Intake & Routing | Zoiko Access",
  description:
    "Explore how authorized organizations can route a referral, establish receipt, review it and document the next step. The receiving service makes its clinical decisions.",
};

export default function ReferralIntakeRoutingPage() {
  return (
    <main
      className={`${poppins.className} ${poppins.variable} ${cousine.variable} w-full bg-white`}
    >
      <HeroSection />
      <JumpNavBar />
      <DirectAnswerSection />
      <AccountabilityMapSection />
      <LifecycleSection />
      <InformationCategoriesSection />
      <RoutingSection />
      <EvidenceGlossarySection />
      <ReceiverDecisionsSection />
      <ExceptionsSection />
      <MessagesPermissionsSection />
      <SourceSystemsSection />
      <RiskControlsSection />
      <InstitutionalEvaluationSection />
      <ReadOnlyLocationSection />
      <FaqSection />
      <RelatedGuidanceSection />
      <NextStepCtaSection />
    </main>
  );
}
