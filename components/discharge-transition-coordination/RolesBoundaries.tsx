import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const ROLES = [
  {
    title: "Sending clinician / provider",
    description:
      "Clinical readiness, treatment instructions, prescribing and permitted handoff within local rules.",
    doesNot: "An accepted recipient or completed follow-up.",
    borderColor: "border-l-[#7657E8]",
  },
  {
    title: "Sending administration",
    description:
      "Prepare, validate and transmit permitted information under approved process.",
    doesNot: "Clinical readiness or suitability.",
    borderColor: "border-l-[#4267D5]",
  },
  {
    title: "Receiving organization",
    description:
      "Recognize intake, route to authorized reviewer and communicate operational status.",
    doesNot: "Clinical acceptance by itself.",
    borderColor: "border-l-[#4267D5]",
  },
  {
    title: "Receiving professional",
    description:
      "Review and record scoped acceptance, decline or request for information.",
    doesNot: "Automatic transfer of every responsibility or a booking.",
    borderColor: "border-l-[#7657E8]",
  },
  {
    title: "Named follow-up owner",
    description:
      "Own defined assigned next step and report actual activity or outcome.",
    doesNot: "Completion by assignment alone.",
    borderColor: "border-l-[#7657E8]",
  },
  {
    title: "Patient",
    description:
      "Participates in decisions and care according to local rights and process.",
    doesNot: "Service availability or automatic status access.",
    borderColor: "border-l-[#9AA6C0]",
  },
  {
    title: "Caregiver / guardian",
    description:
      "Acts only within verified delegation or separate valid authority.",
    doesNot: "Unrestricted access or clinician role.",
    borderColor: "border-l-[#9AA6C0]",
  },
  {
    title: "Authorized support service",
    description: "Owns only accepted, permitted support scope.",
    doesNot: "Clinical duties outside scope.",
    borderColor: "border-l-[#4267D5]",
  },
  {
    title: "Coordination platform",
    description:
      "Permissioned routing and evidence representation only where authorized.",
    doesNot: "Clinical decision, discharge clearance or care ownership.",
    borderColor: "border-l-[#4267D5]",
  },
] as const;

export default function RolesBoundaries() {
  return (
    <section id="roles" className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]">
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,658fr)_minmax(0,547fr)] lg:gap-14`}
      >
        <div className="flex flex-col items-start">
          <SectionEyebrow>T05 · ROLES</SectionEyebrow>
          <SectionHeading>Who is responsible for the transition?</SectionHeading>
          <SectionLead>
            Each party acts within its own approved role. A message alone does
            not transfer responsibility, authorize discharge or extend
            permissions.
          </SectionLead>

          <div className="mt-7 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {ROLES.map((role) => (
              <div
                key={role.title}
                className={`flex flex-col rounded-[12px] border border-[#E3E8F1] border-l-4 ${role.borderColor} bg-white px-[18px] py-4`}
              >
                <h3
                  className={`${fontPoppins} text-[15px] font-bold leading-[24.75px] text-[#243B73]`}
                >
                  {role.title}
                </h3>
                <p
                  className={`${fontPoppins} pt-1.5 text-[13.5px] font-normal leading-[22.27px] text-[#273444]`}
                >
                  {role.description}
                </p>
                <p
                  className={`${fontPoppins} mt-auto pt-2.5 text-[12.5px] leading-[20.63px] text-[#5B6678]`}
                >
                  <strong className="font-semibold text-[#B93A34]">
                    Does not establish:
                  </strong>{" "}
                  {role.doesNot}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 w-full rounded-[16px] bg-[#243B73] px-5 py-[18px] text-white">
            <p className={`${fontPoppins} text-[14px] leading-[23.1px]`}>
              <strong className="font-bold">Residual responsibility.</strong>{" "}
              <span className="font-normal text-[#E3E8F1]">
                Acceptance is scoped. Organizations establish their continuing
                responsibilities through their authorized local procedures;
                responsibility does not all transfer at once.
              </span>
            </p>
          </div>
        </div>

        <FigureCard
          src="/discharge-transition-coordination/t05-roles-scope.webp"
          alt="Each role acts within its own scope"
          caption="Each role acts within its own scope"
        />
      </div>
    </section>
  );
}
