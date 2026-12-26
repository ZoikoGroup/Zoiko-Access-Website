import type { Metadata } from "next";
import {
  PatientAccessHero,
  OnThisPageSidebar,
  DirectAnswer,
  AccessChallenges,
  CoordinationModel,
  SchedulingSituations,
  StatusContract,
  ExampleOutcomes,
  ChangesCancellations,
  ExceptionsSection,
  RolesAndPrivacy,
  SourceEvidence,
  ValueByRole,
  ReadinessActivation,
  LocalContext,
  PatientAccessFaq,
  RelatedGuidance,
  PatientAccessCta,
} from "@/components/patient-access";
import {
  poppins,
  jetbrainsMono,
  fontPoppins,
} from "@/components/patient-access/fonts";

export const metadata: Metadata = {
  title: "Patient Access & Scheduling Coordination | Zoiko Access",
  description:
    "Learn how scheduling coordination separates requests from confirmed appointments while keeping scheduling authority with the responsible clinic or facility.",
};

export default function PatientAccessPage() {
  return (
    <main
      className={`${poppins.variable} ${jetbrainsMono.variable} ${fontPoppins} w-full bg-white pb-20`}
    >
      <PatientAccessHero />

      <div className="mx-auto max-w-[1340px] px-4 pt-12 sm:px-6 lg:px-[50px] lg:pt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[240px_minmax(0,1fr)] xl:gap-12">
          <OnThisPageSidebar />

          <div className="min-w-0 space-y-20 lg:space-y-24">
            <DirectAnswer />
            <AccessChallenges />
            <CoordinationModel />
            <SchedulingSituations />
            <StatusContract />
            <ExampleOutcomes />
            <ChangesCancellations />
            <ExceptionsSection />
            <RolesAndPrivacy />
            <SourceEvidence />
            <ValueByRole />
            <ReadinessActivation />
            <LocalContext />
            <PatientAccessFaq />
            <RelatedGuidance />
            <PatientAccessCta />
          </div>
        </div>
      </div>
    </main>
  );
}
