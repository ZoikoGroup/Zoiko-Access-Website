import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import {
  AccessStatesSection,
  AccountabilityMatrixSection,
  AnswerFirstFaqSection,
  ChooseTopicCards,
  CliniciansHero,
  ExploreMoreTopicsBanner,
  ResourcesAndPrivacySection,
  TOPIC_SECTIONS,
  TopicBannerGridSection,
} from "@/components/clinicians-and-institutions";
import { fontInter } from "@/components/clinicians-and-institutions/fonts";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-ci-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-ci-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-ci-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clinicians and Institutions | Zoiko Access",
  description:
    "Understand who is responsible for referrals, how care teams coordinate through authorized processes, and what approved integrations can support on Zoiko Access.",
};

export default function CliniciansAndInstitutionsPage() {
  return (
    <main
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} ${fontInter} w-full bg-white`}
    >
      <CliniciansHero />
      <ChooseTopicCards />
      {TOPIC_SECTIONS.map((sectionConfig) => (
        <TopicBannerGridSection key={sectionConfig.id} config={sectionConfig} />
      ))}
      <AccountabilityMatrixSection />
      <AccessStatesSection />
      <ResourcesAndPrivacySection />
      <AnswerFirstFaqSection />
      <ExploreMoreTopicsBanner />
    </main>
  );
}
