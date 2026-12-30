import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import {
  AccessibilitySupportHero,
  AccessibleAlternatives,
  AssistiveTechnologyGrid,
  CommonQuestionsSection,
  FindHelpByTopic,
  PrivacySafetySection,
  RelatedReviewedHelp,
  SupportOptionsSection,
  TestedCompatibilitySection,
} from "@/components/accessibility-and-support";
import { fontInter } from "@/components/accessibility-and-support/fonts";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-aas-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-aas-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-aas-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Accessibility and Support | Zoiko Access",
  description:
    "Find ways to use public Zoiko Access guidance, navigate with assistive technology, and explore accessible alternatives and verified support status.",
};

export default function AccessibilityAndSupportPage() {
  return (
    <main
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} ${fontInter} w-full bg-white`}
    >
      <AccessibilitySupportHero />
      <FindHelpByTopic />
      <AccessibleAlternatives />
      <AssistiveTechnologyGrid />
      <TestedCompatibilitySection />
      <SupportOptionsSection />
      <PrivacySafetySection />
      <CommonQuestionsSection />
      <RelatedReviewedHelp />
    </main>
  );
}
