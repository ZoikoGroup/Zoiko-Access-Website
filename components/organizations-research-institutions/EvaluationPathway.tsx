import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const STAGES = [
  {
    num: "1",
    title: "Initial discussion",
    desc: "Research office and institutional contact: purpose, fit, intended roles and boundaries.",
    gate: "Proceed only with an approved business channel and valid purpose; no research data.",
  },
  {
    num: "2",
    title: "Governance review",
    desc: "Legal/privacy, ethics and custodian reviewers: applicable authority, ethical determination and responsibilities.",
    gate: "Independent documented decisions — or stop.",
  },
  {
    num: "3",
    title: "Privacy and security",
    desc: "Security and privacy reviewers: data protection, rights, controls and risk evidence.",
    gate: "Unresolved risks stop evaluation.",
  },
  {
    num: "4",
    title: "Feasibility",
    desc: "IT and operations: system scope, validation, dependencies and source agreements.",
    gate: "Feasible within constraints — or redesign.",
  },
  {
    num: "5",
    title: "Decision",
    desc: "Accountable institutional owners: separate approval or decline, defined scope and conditions.",
    gate: "Explicit go / no-go; no procurement award, study activation or data release inferred.",
  },
];

export default function EvaluationPathway() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow>Institutional evaluation</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-[#16245A]`}
            >
              An evaluation discussion, not automatic access
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678]">
              These five conceptual decisions describe a potential institutional
              evaluation. Every stage may stop; no timeline or outcome is
              promised.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_395px] gap-[24px] items-start">
          {/* Left 5-Stage List */}
          <div className="flex flex-col gap-[12px]">
            {STAGES.map((stage) => (
              <div
                key={stage.num}
                className="bg-white border border-[#E3E8F2] rounded-[16px] px-[22px] py-[18px] grid grid-cols-1 md:grid-cols-[52px_1fr_1fr] gap-4 md:gap-[20px] items-center shadow-[0px_6px_20px_-14px_rgba(22,36,90,0.08)]"
              >
                <span
                  className={`${fontPoppins} w-[52px] h-[52px] rounded-[16px] bg-[#16245A] text-white text-[18px] font-semibold flex items-center justify-center shrink-0`}
                >
                  {stage.num}
                </span>
                <div>
                  <h3
                    className={`${fontPoppins} text-[17px] font-semibold leading-[22.95px] text-[#16245A] mb-[2px]`}
                  >
                    {stage.title}
                  </h3>
                  <p className="text-[14px] font-normal leading-[22.4px] text-[#5B6678]">
                    {stage.desc}
                  </p>
                </div>
                <div className="bg-[#FFF8E6] rounded-[10px] px-[12px] py-[10px]">
                  <p className="text-[13.5px] font-normal leading-[21.6px] text-[#8A5E00]">
                    {stage.gate}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar Photo + Callout */}
          <aside className="flex flex-col gap-[14px] lg:sticky lg:top-[24px]">
            <div
              className="relative h-[260px] w-full rounded-[20px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(140deg, rgba(53, 80, 184, 1) 0%, rgba(22, 36, 90, 1) 100%)",
              }}
            >
              <Image
                src="/organizations-research-institutions/ri-eval-leaders.webp"
                alt="Institutional leaders reviewing documents"
                fill
                sizes="(max-width: 1024px) 100vw, 395px"
                className="object-cover"
              />
            </div>

            <div className="bg-[#EEE9FD] rounded-[16px] p-[18px]">
              <h3
                className={`${fontPoppins} text-[14px] font-bold leading-[22.4px] text-[#243B73] mb-[4px]`}
              >
                Evaluation vs lifecycle
              </h3>
              <p className="text-[14px] font-normal leading-[22.4px] text-[#243B73]">
                The five-stage discussion assesses whether collaboration is
                worth considering. The six-step lifecycle explains
                study-specific governance. Neither is a live workflow, and a
                favorable discussion does not approve a study.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
