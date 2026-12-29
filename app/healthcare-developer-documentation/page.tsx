import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import {
  AuthorizationSecuritySection,
  ContractRequirementsSection,
  DataEventsErrorsSection,
  DeveloperFaqSection,
  DeveloperHero,
  OnThisPageNav,
  PrerequisitesCta,
  PrerequisitesSection,
  RelatedPathwaysSection,
  TechnicalReferencesSection,
  TestingReleaseSection,
  TopicSearchBar,
  TopicSearchProvider,
  TopicsSection,
  VersionsChangesSection,
} from "@/components/healthcare-developer-documentation";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Healthcare Developer Documentation | Zoiko Access",
  description:
    "Explore the requirements for responsible healthcare system integration, and understand the approvals needed before testing or connecting systems.",
};

export default function HealthcareDeveloperDocumentationPage() {
  return (
    <main
      className={`${inter.className} ${poppins.variable} ${jetbrainsMono.variable} w-full bg-white`}
    >
      <DeveloperHero />
      <TopicSearchProvider>
        <TopicSearchBar />
        <div className="w-full bg-[#FEF5FF]">
          <div className="mx-auto flex w-full max-w-[1440px] gap-[56px] px-5 pb-[82px] pt-[56px] sm:px-8 lg:px-[50px]">
            <OnThisPageNav />
            <div className="min-w-0 flex-1">
              <TopicsSection />
              <TechnicalReferencesSection />
              <PrerequisitesSection />
              <ContractRequirementsSection />
              <AuthorizationSecuritySection />
              <DataEventsErrorsSection />
              <TestingReleaseSection />
              <VersionsChangesSection />
              <RelatedPathwaysSection />
              <DeveloperFaqSection />
              <PrerequisitesCta />
            </div>
          </div>
        </div>
      </TopicSearchProvider>
    </main>
  );
}
