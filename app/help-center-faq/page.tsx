import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import {
  BrowseQuestionsSection,
  FaqFilterProvider,
  HelpFaqHero,
  HeroBackground,
  NextStepsSection,
  StartQuestions,
} from "@/components/help-center-faq";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Help Center FAQ | Zoiko Access",
  description:
    "Find clear answers about using public help, finding reviewed information and understanding what Zoiko Access can and cannot do.",
};

export default function HelpCenterFaqPage() {
  return (
    <main className={`${inter.className} ${poppins.variable} w-full bg-white`}>
      <FaqFilterProvider>
        <div className="relative isolate">
          <HeroBackground />
          <HelpFaqHero />
          <StartQuestions />
        </div>
        <BrowseQuestionsSection />
        <NextStepsSection />
      </FaqFilterProvider>
    </main>
  );
}
