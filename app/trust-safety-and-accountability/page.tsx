import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import {
  AccessibilitySection,
  AvailabilitySection,
  EvidenceSection,
  HandoffStatesSection,
  HelpReportingSection,
  LegalInformationSection,
  OnThisPageNav,
  PrinciplesTicker,
  PrivacySection,
  ResponsibilitySection,
  SecuritySection,
  TrustCtaBanner,
  TrustFaqSection,
  TrustHero,
  TrustPrinciples,
} from "@/components/trust-safety-and-accountability";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Trust, Safety & Accountability | Zoiko Access",
  description:
    "Understand how Zoiko Access is designed to support responsible healthcare navigation, who remains accountable for care, and how to find the right information or assistance.",
};

export default function TrustSafetyAccountabilityPage() {
  return (
    <main
      className={`${inter.className} ${poppins.variable} ${jetbrainsMono.variable} w-full bg-[#FAF8F4]`}
    >
      <TrustHero />
      <PrinciplesTicker />
      <div className="w-full bg-white">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row gap-[40px] lg:gap-[56px] px-5 sm:px-8 lg:px-[50px] pt-[56px] lg:pt-[72px]">
          <OnThisPageNav />
          <div className="min-w-0 flex-1">
            <TrustPrinciples />
            <ResponsibilitySection />
            <HandoffStatesSection />
            <PrivacySection />
            <SecuritySection />
            <AccessibilitySection />
            <AvailabilitySection />
            <EvidenceSection />
            <HelpReportingSection />
            <LegalInformationSection />
            <TrustFaqSection />
          </div>
        </div>
      </div>
      <TrustCtaBanner />
    </main>
  );
}
