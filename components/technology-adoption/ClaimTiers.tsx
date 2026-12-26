import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SheetHeader, blueprintGridStyle } from "./ui";

const CLAIM_LEVELS = [
  {
    level: "LEVEL 1",
    title: "Vision",
    quote:
      "“Long-term direction: help participating institutions coordinate permitted workflows.”",
    caption: "Approved strategy statement; no live feature, date or KPI.",
    bg: "bg-[#F7F5FF]",
    border: "border-[#243B73]",
    accent: "text-[#7657E8]",
    minHeight: "lg:min-h-[240px]",
  },
  {
    level: "LEVEL 2",
    title: "Designed to",
    quote:
      "“Intended approach: relay approved task context, preserve source authority, and show evidence of relevant events.”",
    caption: "Reviewed design description; not implementation proof.",
    bg: "bg-[#F1F4FE]",
    border: "border-[#243B73]",
    accent: "text-[#7657E8]",
    minHeight: "lg:min-h-[290px]",
  },
  {
    level: "LEVEL 3",
    title: "Verified available",
    quote: "“No connection is verified for public listing in this context.”",
    caption:
      "Default posture; list only explicit public-approved scoped registry evidence.",
    bg: "bg-[#F2FBF7]",
    border: "border-[#1F7A5A]",
    accent: "text-[#1F7A5A]",
    minHeight: "lg:min-h-[340px]",
  },
] as const;

const STATE_POSTURES = [
  {
    title: "Verified empty",
    description: "Zero publishable entries — shown as none, not “loading.”",
  },
  {
    title: "Unknown / stale",
    description:
      "Positive labels suppressed; unknown never becomes verified zero.",
  },
  {
    title: "Withdrawn / conflicting",
    description: "Claim removed, or treated as unverified until reconciled.",
  },
] as const;

export default function ClaimTiers() {
  return (
    <section
      id="claims"
      style={blueprintGridStyle}
      className={`scroll-mt-28 border-t border-[#E3E8F1] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="01"
          badge="CLAIMS"
          title="Distinguish an ambition from a validated capability."
          lead="Every claim is labeled with its evidence level and scope. A designed capability is not a confirmed operational service."
          imageSrc="/technology-adoption/circle-claims.webp"
          imageAlt="Team reviewing capability claim tiers"
          imageSide="left"
        />

        {/* Staggered 3 claim level cards */}
        <div className="mt-8 grid grid-cols-1 items-end gap-4 lg:grid-cols-3">
          {CLAIM_LEVELS.map((card) => (
            <div
              key={card.level}
              className={`flex flex-col justify-between border p-6 ${card.bg} ${card.border} ${card.minHeight}`}
            >
              <div>
                <p
                  className={`text-[11px] font-bold uppercase leading-[18.15px] tracking-[0.14em] ${card.accent}`}
                >
                  {card.level}
                </p>
                <h3 className="mt-2 text-[22px] font-bold leading-[36.3px] tracking-[-0.02em] text-[#243B73]">
                  {card.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[24.75px] text-[#273444]">
                  {card.quote}
                </p>
              </div>

              <p className="mt-5 text-[13px] leading-[22px] text-[#5B6678]">
                {card.caption}
              </p>
            </div>
          ))}
        </div>

        {/* 3 dashed state posture cards */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {STATE_POSTURES.map((item) => (
            <div
              key={item.title}
              className="border border-dashed border-[#CFC4FB] bg-white px-3.5 py-3"
            >
              <p className="text-[13px] font-bold leading-[21.45px] text-[#243B73]">
                {item.title}
              </p>
              <p className="mt-1 text-[13px] leading-[21.45px] text-[#5B6678]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Evidence gate callout */}
        <div className="mt-5 flex items-start gap-3 border border-[#243B73] bg-white px-5 py-4 shadow-[6px_6px_0_0_#DCD3FC]">
          <Image
            src="/technology-adoption/icon-evidence-gate.svg"
            alt=""
            width={20}
            height={20}
            className="mt-0.5 h-5 w-5 shrink-0"
          />
          <p className="text-[14px] leading-[23.1px] text-[#273444]">
            <span className="font-bold text-[#243B73]">Evidence gate. </span>
            A public claim requires accountable owner, exact scope, version,
            evidence record, applicable approvals, publication permission and
            validity. Page-level design approval never promotes a capability.
          </p>
        </div>
      </div>
    </section>
  );
}
