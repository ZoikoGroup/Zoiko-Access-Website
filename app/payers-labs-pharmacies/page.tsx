import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import {
  AccountabilitySection,
  AvailabilityStatusSection,
  CategorizedFaqSection,
  ChooseTopicStrip,
  ExploreMoreTopicsSection,
  PayersLabsPharmaciesHero,
  PermissionsSafetyBanner,
  TOPIC_SECTIONS,
  TopicTimelineSection,
} from "@/components/payers-labs-pharmacies";
import { fontInter } from "@/components/payers-labs-pharmacies/fonts";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plp-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-plp-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-plp-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Payers, Labs and Pharmacies | Zoiko Access",
  description:
    "Understand who answers healthcare benefit questions, who manages diagnostic results, and who is responsible for licensed dispensing on Zoiko Access.",
};

export default function PayersLabsPharmaciesPage() {
  return (
    <main
      className={`${poppins.variable} ${inter.variable} ${jetbrainsMono.variable} ${fontInter} w-full bg-white`}
    >
      <PayersLabsPharmaciesHero />
      <ChooseTopicStrip />
      {TOPIC_SECTIONS.map((sectionConfig) => (
        <TopicTimelineSection key={sectionConfig.id} config={sectionConfig} />
      ))}
      <AccountabilitySection />
      <AvailabilityStatusSection />
      <PermissionsSafetyBanner />
      <CategorizedFaqSection />
      <ExploreMoreTopicsSection />
    </main>
  );
}
