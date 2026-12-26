import type { Metadata } from "next";
import {
  DischargeHero,
  OnThisPageNav,
  DirectAnswer,
  TransitionRealities,
  TransitionStages,
  DecisionLanes,
  RolesBoundaries,
  HandoffStatuses,
  CoordinationPanel,
  Scenarios,
  ExceptionsList,
  FollowThrough,
  PrivacyDelegation,
  SourceSystems,
  ReadinessChecklist,
  LocalContext,
  DischargeFaq,
  RelatedPathways,
  DischargeCta,
} from "@/components/discharge-transition-coordination";
import {
  poppins,
  jetbrainsMono,
  fontPoppins,
} from "@/components/discharge-transition-coordination/fonts";

export const metadata: Metadata = {
  title: "Discharge & Transition Support | Zoiko Access",
  description:
    "Explore how authorized care organizations can coordinate a transition, distinguish receipt from acceptance, and establish the next responsible owner.",
};

export default function DischargeTransitionCoordinationPage() {
  return (
    <main
      className={`${poppins.variable} ${jetbrainsMono.variable} ${fontPoppins} w-full bg-white`}
    >
      <DischargeHero />
      <OnThisPageNav />
      <DirectAnswer />
      <TransitionRealities />
      <TransitionStages />
      <DecisionLanes />
      <RolesBoundaries />
      <HandoffStatuses />
      <CoordinationPanel />
      <Scenarios />
      <ExceptionsList />
      <FollowThrough />
      <PrivacyDelegation />
      <SourceSystems />
      <ReadinessChecklist />
      <LocalContext />
      <DischargeFaq />
      <RelatedPathways />
      <DischargeCta />
    </main>
  );
}
