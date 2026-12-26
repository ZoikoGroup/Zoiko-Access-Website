import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SheetHeader } from "./ui";

const PHASES = [
  {
    label: "PHASE 0",
    title: "Discovery",
    body: "Institution-led use case, sites, sponsor and scope.",
    exit: "Exit: documented purpose and accountable sponsor; no commitment.",
  },
  {
    label: "PHASE 0",
    title: "Requirements",
    body: "Workflow, source systems, event semantics and data purpose.",
    exit: "Exit: approved scoped requirements, dependencies and boundaries.",
  },
  {
    label: "PHASE 0",
    title: "Clinical governance",
    body: "Care authority, safety risk, escalation and patient communication.",
    exit: "Exit: clinical owner approves defined workflow scope.",
  },
  {
    label: "PHASE 0",
    title: "Security / legal review",
    body: "Controls, contract, privacy, local policy and operational roles.",
    exit: "Exit: owners record applicable approval and conditions.",
  },
  {
    label: "PHASE 0",
    title: "Technical validation",
    body: "Integration, negative tests, event integrity, isolation, accessibility, rollback.",
    exit: "Exit: evidence from authorized environment; failures closed.",
  },
  {
    label: "PHASE 0",
    title: "Controlled release",
    body: "Limited scope, participant readiness, monitoring, incident and rollback.",
    exit: "Exit: release authority approves activation; ongoing review.",
  },
] as const;

export default function AdoptionPhases() {
  return (
    <section
      id="phases"
      className={`scroll-mt-28 bg-[#F6F9FC] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="08"
          badge="PHASES"
          title="Understand how institutional adoption would be evaluated."
          lead="These proposed phases describe prerequisites for an authorized onboarding program. Enrollment is not open through this page; no phase is started by clicking or checking an item."
          imageSrc="/technology-adoption/circle-phases.webp"
          imageAlt="Adoption evaluation phases"
          imageSide="right"
        />

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PHASES.map((phase, index) => (
            <div
              key={phase.title}
              className="relative flex flex-col justify-between border border-[#243B73] bg-white p-[22px]"
            >
              <div>
                <p className="text-[11px] font-bold uppercase leading-[18.15px] tracking-[0.14em] text-[#7657E8]">
                  {phase.label}
                </p>
                <h3 className="mt-2 text-[17px] font-bold leading-[28.05px] tracking-[-0.02em] text-[#243B73]">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[22.27px] text-[#5B6678]">
                  {phase.body}
                </p>
              </div>

              <div className="mt-3 bg-[#E7F6EF] px-2.5 py-2">
                <p className="text-[11.5px] font-semibold leading-[18.98px] text-[#1F7A5A]">
                  {phase.exit}
                </p>
              </div>

              {/* Right arrow connectors between cards in each 3-col row */}
              {index === 0 || index === 1 || index === 3 || index === 4 ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 bg-white px-0.5 text-[16px] font-bold text-[#7657E8] lg:inline"
                >
                  →
                </span>
              ) : null}

              {/* Downward connector from phase 3 to phase 4 row */}
              {index === 2 ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3.5 left-1/2 z-10 hidden -translate-x-1/2 bg-white px-1 text-[16px] font-bold text-[#7657E8] lg:inline"
                >
                  ↓
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-2.5 pt-2">
          <Image
            src="/technology-adoption/icon-note-phases.svg"
            alt=""
            width={16}
            height={16}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <p className="text-[13px] leading-[21.45px] text-[#5B6678]">
            Phase progression is not a commitment to delivery times or services.
            No progress bar, “Start onboarding”, “Connect now” or demo booking.
          </p>
        </div>
      </div>
    </section>
  );
}
