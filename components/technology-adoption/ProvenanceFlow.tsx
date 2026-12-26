import { fontPoppins } from "./fonts";
import { SheetHeader, blueprintGridStyle } from "./ui";

const PROVENANCE_STEPS = [
  {
    step: "Request prepared",
    meaning: "Source record created under approved purpose.",
    notImplied: "Dispatch, receipt or review.",
  },
  {
    step: "Outbound dispatch",
    meaning: "Authorized sending system reports release.",
    notImplied: "Delivery or receiver recognition.",
  },
  {
    step: "Relay result",
    meaning: "Transport reports contract-scoped technical result.",
    notImplied: "Operational intake.",
  },
  {
    step: "Receiver acknowledgment",
    meaning: "Receiving source recognizes request separately.",
    notImplied: "Clinical review or acceptance.",
  },
  {
    step: "Review recorded",
    meaning: "Authorized provider records review fact.",
    notImplied: "Acceptance or scheduling.",
  },
  {
    step: "Decision recorded",
    meaning: "Receiving source records scoped disposition.",
    notImplied: "Universal responsibility or booked visit.",
  },
  {
    step: "Next action assigned",
    meaning: "Responsible source records owner and scope.",
    notImplied: "Completion.",
  },
  {
    step: "Correction / unknown",
    meaning: "Source correction or no current verified evidence.",
    notImplied: "Automatically failed, accepted or canceled.",
  },
] as const;

const CONTRACT_CARDS = [
  {
    title: "Source / recipient / scope",
    body: "Verified authority and context; never inferred from an arbitrary identifier.",
  },
  {
    title: "Event semantics",
    body: "Versioned contract with exact meaning and non-implication.",
  },
  {
    title: "Source time & version",
    body: "Source time distinct from arrival; stale and out-of-order detected.",
  },
  {
    title: "Accountable owner",
    body: "Explicit assignment; provenance alone is not assignment.",
  },
  {
    title: "Dedup / correction",
    body: "Scoped idempotency and source reconciliation.",
  },
] as const;

export default function ProvenanceFlow() {
  return (
    <section
      id="provenance"
      style={blueprintGridStyle}
      className={`scroll-mt-28 border-t border-[#E3E8F1] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="03"
          badge="PROVENANCE"
          title="Show what the responsible source actually reports."
          lead="An approved exchange has separate evidence for each step. A timestamp or transport acknowledgement is not clinical acceptance."
          imageSrc="/technology-adoption/circle-provenance.webp"
          imageAlt="Event provenance verification"
          imageSide="left"
        />

        {/* Vertical gradient timeline with 8 event rows */}
        <div className="relative mt-12 space-y-3 pl-7 sm:pl-9">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[9px] top-4 w-[2px] bg-[linear-gradient(180deg,#4267D5_0%,#7657E8_100%)]"
          />

          {PROVENANCE_STEPS.map((row) => (
            <div
              key={row.step}
              className="relative grid grid-cols-1 gap-2 border border-[#E3E8F1] bg-white px-4 py-3.5 lg:grid-cols-[220px_minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-4"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-4 h-[17px] w-[17px] rounded-full border-[2.4px] border-[#7657E8] bg-white sm:-left-[37px]"
              />
              <p className="text-[13.5px] font-bold leading-[22.27px] text-[#243B73]">
                {row.step}
              </p>
              <p className="text-[13.5px] leading-[22.27px] text-[#273444]">
                {row.meaning}
              </p>
              <p className="text-[13.5px] leading-[22.27px] text-[#B93A34]">
                <span className="font-semibold">Does not imply: </span>
                {row.notImplied}
              </p>
            </div>
          ))}
        </div>

        {/* 5 requirement cards with top purple bar */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {CONTRACT_CARDS.map((card) => (
            <div
              key={card.title}
              className="border-t-[2.4px] border-t-[#7657E8] bg-white p-4"
            >
              <h3 className="text-[13.5px] font-bold leading-[22.27px] text-[#243B73]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[20.63px] text-[#5B6678]">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
