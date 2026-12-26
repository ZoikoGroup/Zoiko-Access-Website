import { fontPoppins } from "./fonts";
import { SheetHeader, constellationBgStyle } from "./ui";

const DEPENDENCIES = [
  {
    title: "Partner approval",
    owner: "Partnerships / Legal",
    description: "Approved contracting program, signed scope and relevant authority.",
  },
  {
    title: "Scoped workflows",
    owner: "Clinical / Product",
    description: "Documented approved use case, role and clinical responsibility.",
  },
  {
    title: "Local policy",
    owner: "Institution governance / Privacy",
    description: "Applicable market/tenant authority and permitted processing.",
  },
  {
    title: "Source interfaces",
    owner: "IT / Security",
    description:
      "Specific verified interface, version, environment, test result and scope.",
  },
  {
    title: "Service-level ownership",
    owner: "Operations",
    description: "Named support and incident responsibilities, reviewed coverage.",
  },
  {
    title: "Release readiness",
    owner: "Release / QA",
    description:
      "Controlled activation approval and rollback/monitoring evidence.",
  },
] as const;

const LEGEND_CHIPS = [
  { label: "Not verified", note: "positive evidence not established" },
  { label: "Verified for scope", note: "valid for defined scope only" },
  {
    label: "Unknown / stale",
    note: "not equal to confirmed unavailability",
  },
  { label: "Withdrawn / expired", note: "no positive claim" },
  { label: "Blocked", note: "specific unmet requirement" },
  { label: "Conflict", note: "claim suppressed" },
] as const;

export default function DependencyRegister() {
  return (
    <section
      id="dependencies"
      style={constellationBgStyle}
      className={`scroll-mt-28 border-t border-[#E3E8F1] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="09"
          badge="DEPENDENCIES"
          title="What must be established before an institution connects?"
          lead="Review these dependency categories and their accountable owners. Current public content does not verify them for an institution."
          imageSrc="/technology-adoption/circle-dependencies.webp"
          imageAlt="Institutional dependency categories"
          imageSide="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {DEPENDENCIES.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-4 border border-[#E3E8F1] bg-white p-[18px]"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#F1D9A8] bg-[#FFF5E2]">
                <span className="text-center text-[10px] font-bold leading-[11px] text-[#A86A12]">
                  NOT
                  <br />
                  VERIFIED
                </span>
              </div>

              <div>
                <h3 className="text-[15px] font-bold leading-[24.75px] text-[#243B73]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[12px] font-semibold leading-[19.8px] text-[#7657E8]">
                  {item.owner}
                </p>
                <p className="mt-1.5 text-[13px] leading-[21.45px] text-[#5B6678]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {LEGEND_CHIPS.map((chip) => (
            <div
              key={chip.label}
              className="border border-[#E3E8F1] bg-white px-3 py-1.5 text-[12.5px] leading-[20.63px]"
            >
              <span className="font-bold text-[#243B73]">{chip.label}</span>
              <span className="text-[#5B6678]"> — {chip.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
