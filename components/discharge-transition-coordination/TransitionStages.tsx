import { fontPoppins } from "./fonts";
import { BannerHeader, containerClass, InfoFootnote } from "./ui";

const STAGES = [
  {
    code: "01",
    name: "Prepare",
    headerClass: "bg-[#EEEAFE] text-[#243B73]",
    actorInput: "Sending provider; authorized handoff information.",
    evidence: "Prepared source record.",
    boundary: "Preparation alone does not prove readiness.",
  },
  {
    code: "02",
    name: "Communicate",
    headerClass: "bg-[#E3E9FB] text-[#243B73]",
    actorInput: "Authorized sender / transport; permitted message.",
    evidence: "Outbound event and separate delivery evidence.",
    boundary: "No clinical transfer.",
  },
  {
    code: "03",
    name: "Receive",
    headerClass: "bg-[#D9E2FA] text-[#243B73]",
    actorInput: "Receiving organization; verified incoming handoff.",
    evidence: "Receiver records recognition.",
    boundary: "No clinical review or acceptance inferred.",
  },
  {
    code: "04",
    name: "Review & decide",
    headerClass: "bg-[#7657E8] text-white",
    actorInput: "Authorized receiving professional; permitted context.",
    evidence:
      "Distinct review event and scoped accept / decline / info requested.",
    boundary: "Decision applies to its scope only.",
  },
  {
    code: "05",
    name: "Follow through",
    headerClass: "bg-[#243B73] text-white",
    actorInput: "Designated owner; accepted scope and assigned next step.",
    evidence: "Separate assignment, activity and completion evidence.",
    boundary: "Only the source confirms.",
  },
] as const;

export default function TransitionStages() {
  return (
    <section id="stages" className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]">
      <div className={containerClass}>
        <BannerHeader
          src="/discharge-transition-coordination/banner-stages-cta.webp"
          alt="Clinical transition stages"
          eyebrow="T04 · FIVE STAGES"
          title="Five conceptual stages of a transition."
          lead="Actor, input, positive evidence and the boundary at each stage."
        />

        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-3 lg:grid-cols-5">
          {STAGES.map((stage) => (
            <div key={stage.code} className="flex flex-col gap-3">
              <div
                className={`flex h-16 items-center gap-2 rounded-[12px] px-[18px] ${stage.headerClass}`}
              >
                <span
                  className={`${fontPoppins} text-[11px] font-semibold leading-[18.15px] opacity-70`}
                >
                  {stage.code}
                </span>
                <span
                  className={`${fontPoppins} text-[14px] font-bold leading-[23.1px]`}
                >
                  {stage.name}
                </span>
              </div>

              <div className="flex flex-1 flex-col rounded-[14px] border border-[#E3E8F1] bg-white p-4">
                <p
                  className={`${fontPoppins} pb-1.5 text-[12.5px] font-bold leading-[20.63px] text-[#243B73]`}
                >
                  Actor / input
                </p>
                <p
                  className={`${fontPoppins} text-[12.5px] font-normal leading-[20.63px] text-[#5B6678]`}
                >
                  {stage.actorInput}
                </p>

                <p
                  className={`${fontPoppins} pb-1.5 pt-3 text-[12.5px] font-bold leading-[20.63px] text-[#243B73]`}
                >
                  Positive evidence
                </p>
                <p
                  className={`${fontPoppins} text-[12.5px] font-normal leading-[20.63px] text-[#5B6678]`}
                >
                  {stage.evidence}
                </p>

                <p
                  className={`${fontPoppins} mt-auto pt-3 text-[12px] italic leading-[19.8px] text-[#B93A34]`}
                >
                  {stage.boundary}
                </p>
              </div>
            </div>
          ))}
        </div>

        <InfoFootnote iconSrc="/discharge-transition-coordination/icon-t04-info.svg">
          These are conceptual stages, not a universal, guaranteed or linear
          workflow. A handoff can stall, branch, be declined or require more
          information. No local SLA or automated decision is implied.
        </InfoFootnote>
      </div>
    </section>
  );
}
