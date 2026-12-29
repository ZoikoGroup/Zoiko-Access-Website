import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import {
  AvailabilitySection,
  BrowseTopicsSection,
  FindTopicPanel,
  HelpTopicsHero,
  ReviewedArticlesSection,
  TopicFilterProvider,
  TopicSummariesSection,
} from "@/components/help-topics";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Help Topics | Zoiko Access",
  description:
    "Find plain-language guidance about using Zoiko Access, understanding healthcare navigation and knowing what an authorized next step may involve.",
};

export default function HelpTopicsPage() {
  return (
    <main
      id="help-topics"
      className={`${inter.className} ${poppins.variable} w-full scroll-mt-[68px] bg-white lg:scroll-mt-[117px]`}
    >
      <TopicFilterProvider>
        <div className="relative isolate">
          {/* The tinted background stops partway behind the "Find a topic" card. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-[170px] top-0 -z-10"
            style={{
              backgroundImage:
                "radial-gradient(360px 300px at 97% 6%, rgba(66, 103, 213, 0.16), transparent), linear-gradient(180deg, #F3EFFE 0%, #F6F9FC 100%)",
            }}
          />
          <HelpTopicsHero />
          <FindTopicPanel />
        </div>
        <BrowseTopicsSection />
        <TopicSummariesSection />
        <ReviewedArticlesSection />
        <AvailabilitySection />
      </TopicFilterProvider>
    </main>
  );
}
