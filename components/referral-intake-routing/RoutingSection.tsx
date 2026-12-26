import Image from "next/image";
import type { ReactNode } from "react";
import { ROUTING_STEPS } from "./data";

const DESC_LINES: Record<string, ReactNode> = {
  "Intended service": "Use the sender's documented, authorized intent.",
  "Verified destination": (
    <>
      Match intended service and exact verified endpoint in the
      <br className="hidden xl:inline" /> approved registry.
    </>
  ),
  "Purpose and permission": (
    <>
      Check local authorization and required scope before
      <br className="hidden xl:inline" /> transfer.
    </>
  ),
  Completeness: (
    <>
      Check required fields or attachment presence under approved
      <br className="hidden xl:inline" /> contract.
    </>
  ),
  "Dispatch and transport": (
    <>
      Route under approved rules and record the defined
      <br className="hidden xl:inline" /> technical result.
    </>
  ),
  "Receiving intake": (
    <>
      Record operational receipt and assign to an authorized
      <br className="hidden xl:inline" /> reviewer.
    </>
  ),
  "Clinical suitability": (
    <>
      Receiver decides within actual authority, separately from
      <br className="hidden xl:inline" /> route checks.
    </>
  ),
};

const TAG_LINES: Record<string, ReactNode> = {
  "Intended service": (
    <>
      Unresolved intent returns to
      <br className="hidden xl:inline" /> sender
    </>
  ),
  "Verified destination": "Mismatch blocks release",
  "Purpose and permission": "Missing authority blocks dispatch",
  Completeness: "Incomplete request returns",
  "Dispatch and transport": (
    <>
      No unknown-to-delivered
      <br className="hidden xl:inline" /> promotion
    </>
  ),
  "Receiving intake": "No automatic clinical acceptance",
  "Clinical suitability": (
    <>
      Professional decision — no
      <br className="hidden xl:inline" /> automated priority
    </>
  ),
};

export default function RoutingSection() {
  return (
    <section
      id="routing"
      className="w-full bg-white border-t border-[#E3E8F1] py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[500px_1fr] gap-10 lg:gap-[56px] items-start">
          {/* Left Intro + Photo */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R06 · ADMINISTRATIVE ROUTING
              </span>
              <span className="h-[1px] flex-1 max-w-[72px] bg-[#E3E8F1]" />
            </div>
            <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-4 xl:whitespace-nowrap">
              Route the referral without
              <br className="hidden xl:inline" /> making the clinical decision.
            </h2>
            <p className="text-[15.5px] font-normal leading-[24.8px] text-[#5B6678] mb-7 xl:whitespace-nowrap">
              Administrative validation helps an approved
              <br className="hidden xl:inline" /> message reach the intended
              recipient. It does not
              <br className="hidden xl:inline" /> assess suitability, urgency or
              treatment.
            </p>
            <div className="relative h-[250px] sm:h-[290px] w-full rounded-[18px] overflow-hidden shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.18)]">
              <Image
                src="/referral-intake-routing/rir-routing.webp"
                alt="Administrative routing coordination"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right 7-Step Divider List */}
          <div className="flex flex-col">
            {ROUTING_STEPS.map((step, idx) => {
              const isClinical = step.title === "Clinical suitability";
              return (
                <div
                  key={step.title}
                  className={`py-[18px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                    idx < ROUTING_STEPS.length - 1
                      ? "border-b border-[#E3E8F1]"
                      : ""
                  }`}
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span className="w-[40px] h-[40px] rounded-[10px] bg-[#F4F6FC] flex items-center justify-center shrink-0 mt-0.5">
                      <Image
                        src={step.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="w-[20px] h-[20px]"
                      />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[15.5px] font-bold leading-[24px] text-[#243B73] mb-0.5">
                        {step.title}
                      </h3>
                      <p className="text-[13px] font-normal leading-[20.5px] text-[#5B6678] xl:whitespace-nowrap">
                        {DESC_LINES[step.title] ?? step.description}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-block text-[11px] font-semibold leading-[15.5px] px-[12px] py-[6px] rounded-[8px] sm:text-right shrink-0 whitespace-nowrap ${
                      isClinical
                        ? "bg-[#EEEAFE] text-[#6247C6]"
                        : "bg-[#FCEAEA] text-[#B93A34]"
                    }`}
                  >
                    {TAG_LINES[step.title] ?? step.tag}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
