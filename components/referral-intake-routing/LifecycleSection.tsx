import Image from "next/image";
import type { ReactNode } from "react";
import { BRANCH_SEMANTICS, LIFECYCLE_STAGES } from "./data";

const BRANCH_LINES: Record<string, ReactNode> = {
  "Information required": (
    <>
      No acceptance. Return to the permitted
      <br className="hidden xl:inline" /> sender process; new evidence may resume
      <br className="hidden xl:inline" /> review.
    </>
  ),
  "Clinical decline": (
    <>
      Receiver decision within scope; responsible
      <br className="hidden xl:inline" /> team handles approved next steps.
    </>
  ),
  "Withdrawal / expiry": (
    <>
      Only the source records it; no inferred
      <br className="hidden xl:inline" /> cancellation of any appointment.
    </>
  ),
  "Unknown / conflict": (
    <>
      Show last verified concept and unresolved
      <br className="hidden xl:inline" /> condition separately.
    </>
  ),
  "Accepted → follow-up": (
    <>
      Only explicit assignment establishes the follow-up owner; appointment
      evidence is separate.
    </>
  ),
};

export default function LifecycleSection() {
  return (
    <section
      id="journey"
      className="w-full bg-white border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_1fr] gap-10 lg:gap-[56px] items-start">
          {/* Left Column: Header + Image + Branch Semantics */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R04 · LIFECYCLE
              </span>
              <span className="h-[1px] flex-1 max-w-[72px] bg-[#E3E8F1]" />
            </div>
            <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-4 xl:whitespace-nowrap">
              Follow the evidence through the
              <br className="hidden xl:inline" /> referral journey.
            </h2>
            <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678] mb-6 xl:whitespace-nowrap">
              These are educational concepts, not a live status tracker or
              universal
              <br className="hidden xl:inline" /> system state model. Each stage
              requires its own evidence.
            </p>

            <div className="relative h-[240px] sm:h-[290px] w-full rounded-[18px] overflow-hidden shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.16)] mb-6">
              <Image
                src="/referral-intake-routing/rir-lifecycle.webp"
                alt="Referral lifecycle visual"
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            {/* Branch Semantics Box with 2-Column White Sub-Cards */}
            <div className="bg-[#F6F8FC] border border-[#E3E8F1] rounded-[16px] p-[16px] sm:p-[18px]">
              <div className="flex items-center gap-2 mb-3">
                <Image
                  src="/referral-intake-routing/icons/lifecycle-info.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="w-[18px] h-[18px] shrink-0"
                />
                <h3 className="text-[15px] font-bold leading-[24px] tracking-[-0.02em] text-[#243B73]">
                  Branch semantics
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BRANCH_SEMANTICS.map((branch, idx) => (
                  <div
                    key={branch.title}
                    className={`bg-white border border-[#E3E8F1] rounded-[12px] px-[14px] py-[13px] flex flex-col gap-1 ${
                      idx === BRANCH_SEMANTICS.length - 1
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <div className="text-[13.5px] font-bold leading-[20px] text-[#243B73]">
                      {branch.title}
                    </div>
                    <p
                      className={`text-[12px] font-normal leading-[18.5px] text-[#5B6678] ${
                        idx === BRANCH_SEMANTICS.length - 1
                          ? "xl:whitespace-nowrap"
                          : ""
                      }`}
                    >
                      {BRANCH_LINES[branch.title] ?? branch.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Unboxed 7-Stage Vertical List */}
          <div className="flex flex-col gap-[24px] lg:pt-1">
            {LIFECYCLE_STAGES.map((stage) => (
              <div key={stage.title} className="flex flex-col">
                <h3 className="text-[16px] font-bold leading-[24px] tracking-[-0.02em] text-[#243B73] mb-1">
                  {stage.title}
                </h3>
                <p className="text-[13.5px] font-normal leading-[21.6px] text-[#5B6678] mb-2.5 xl:whitespace-nowrap">
                  {stage.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {stage.chips.map((chip) => (
                    <span
                      key={chip}
                      className="text-[11.5px] font-medium leading-[18px] text-[#4267D5] bg-[#EEF2FF] px-[10px] py-[2px] rounded-full whitespace-nowrap"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
