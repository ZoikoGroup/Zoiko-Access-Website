import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader } from "./ui";

const STAGES = [
  {
    number: "1",
    title: "Discovery",
    description: "Sponsor: defined mandate, need, population and scope.",
    gate: "Purpose and owner documented — or stop.",
  },
  {
    number: "2",
    title: "Legal / impact review",
    description:
      "Counsel and privacy steward: powers, basis, restrictions and impact review.",
    gate: "Required decisions complete — or stop.",
  },
  {
    number: "3",
    title: "Technical feasibility",
    description:
      "IT and source owners: mapping, contracts, permissions, test scope.",
    gate: "Feasible within constraints — or redesign.",
  },
  {
    number: "4",
    title: "Security & clinical governance",
    description:
      "Security reviewers and clinical owner: safeguards, risk, routing, incident plan.",
    gate: "Approved control and risk decisions — or stop.",
  },
  {
    number: "5",
    title: "Pilot decision",
    description:
      "Program owner: scope, agreements, go/no-go and limited pilot readiness.",
    gate: "Explicit pilot approval; no implied procurement award.",
  },
  {
    number: "6",
    title: "Measured review",
    description:
      "Program owner and evaluators: approved aggregated evidence and limitations.",
    gate: "Continue, modify, suspend or close.",
  },
] as const;

export default function EvaluationStages() {
  return (
    <section
      id="evaluation-stages"
      className={`scroll-mt-24 bg-[linear-gradient(180deg,#F7F5FF_0%,#FFFFFF_100%)] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A12"
          eyebrow="Evaluation stages"
          title="How a public program could be evaluated."
          lead="Six illustrative decisions. No stage is completed on this page, and no duration, contract award or outcome is promised."
          imageSrc="/government-public-health/arch-evaluation.webp"
          imageAlt="Program evaluation lifecycle"
        />

        <div className="relative mt-12">
          {/* Connecting bar behind stage number badges on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-5 hidden h-1 rounded-[2px] bg-[linear-gradient(90deg,#4267D5_0%,#7657E8_100%)] xl:block"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {STAGES.map((stage) => (
              <div key={stage.number} className="relative flex flex-col">
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#7657E8] bg-white text-[14px] font-extrabold text-[#7657E8]">
                  {stage.number}
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between rounded-[18px] border border-[#E3E8F1] bg-white p-[18px]">
                  <div>
                    <h3 className="text-[15.5px] font-bold leading-[1.35] tracking-[-0.02em] text-[#243B73]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-[20.63px] text-[#5B6678]">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-3 rounded-[10px] bg-[#EEEAFE] px-2.5 py-2">
                    <p className="text-[12px] leading-[19.8px] text-[#243B73]">
                      {stage.gate}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <Link
            href="/organizations-program-implementation"
            className="inline-flex items-center gap-1.5 text-[14px] leading-[23.1px] text-[#4267D5] underline hover:text-[#243B73]"
          >
            <span>Explore Program Implementation</span>
            <Image
              src="/government-public-health/icon-eval-arrow.svg"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
