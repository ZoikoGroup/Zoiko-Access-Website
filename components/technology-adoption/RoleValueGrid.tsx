import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SheetHeader, constellationBgStyle } from "./ui";

const ROLE_CARDS = [
  {
    title: "Executive sponsor",
    description:
      "Ownership, program scope and dependencies without a claim of savings.",
    icon: "/technology-adoption/icon-value-executive.svg",
  },
  {
    title: "Clinical owner",
    description:
      "Why receipt, decision and scheduling need distinct source evidence.",
    icon: "/technology-adoption/icon-value-clinical.svg",
  },
  {
    title: "IT and security",
    description:
      "Intended architecture, isolation and validation requirements.",
    icon: "/technology-adoption/icon-value-it.svg",
  },
  {
    title: "Legal and privacy",
    description: "Purpose, permissions, data role and local governance questions.",
    icon: "/technology-adoption/icon-value-legal.svg",
  },
  {
    title: "Operations",
    description: "Proposed support, incident and rollback responsibilities.",
    icon: "/technology-adoption/icon-value-operations.svg",
  },
  {
    title: "Patient access",
    description: "Source-owned status and communication boundaries.",
    icon: "/technology-adoption/icon-value-patient.svg",
  },
] as const;

export default function RoleValueGrid() {
  return (
    <section
      id="value"
      style={constellationBgStyle}
      className={`scroll-mt-28 border-t border-[#E3E8F1] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="12"
          badge="VALUE"
          title="Evaluate the technology approach before committing."
          lead="Review the evidence and responsibilities your organization would need to establish before considering adoption."
          imageSrc="/technology-adoption/circle-value.webp"
          imageAlt="Institutional stakeholders evaluating technology"
          imageSide="right"
        />

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {ROLE_CARDS.map((card) => (
            <div
              key={card.title}
              className="border border-b-4 border-[#E3E8F1] bg-white px-4 py-5"
            >
              <Image
                src={card.icon}
                alt=""
                width={180}
                height={42}
                className="h-[42px] w-[180px] max-w-full"
              />
              <h3 className="mt-1 text-[14.5px] font-bold leading-[23.92px] text-[#243B73]">
                {card.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[21.45px] text-[#5B6678]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-2.5 pt-2">
          <Image
            src="/technology-adoption/icon-note-value.svg"
            alt=""
            width={16}
            height={16}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <p className="text-[13px] leading-[21.45px] text-[#5B6678]">
            No fabricated ROI, adoption timelines, uptime, workload reduction,
            onboarding capacity or connector coverage.
          </p>
        </div>
      </div>
    </section>
  );
}
