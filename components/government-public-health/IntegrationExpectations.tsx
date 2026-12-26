import Image from "next/image";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader } from "./ui";

const INTEGRATION_CARDS = [
  {
    title: "Mapping",
    description:
      "Define how fields and meanings correspond, including missing or conflicting values.",
    evidence:
      "Evidence: versioned interface and test vectors; no live patient samples.",
    icon: "/government-public-health/icon-int-mapping.svg",
  },
  {
    title: "Lawful basis and scope",
    description:
      "Identify approved purpose, permissions, constraints and minimum data.",
    evidence:
      "Evidence: approved legal/authority and data-governance decisions.",
    icon: "/government-public-health/icon-int-lawful.svg",
  },
  {
    title: "Source of record",
    description:
      "Identify the owner of each fact, status and decision; reconcile discrepancies with that owner.",
    evidence: "Evidence: source contracts, evidence and correction process.",
    icon: "/government-public-health/icon-int-source.svg",
  },
  {
    title: "Versioning & monitoring",
    description:
      "Define version control, validation, incident ownership, audit and recovery expectations.",
    evidence:
      "Evidence: test results, change control, monitoring and approved rollback.",
    icon: "/government-public-health/icon-int-versioning.svg",
  },
] as const;

const SUMMARY_BOXES = [
  {
    title: "Connector or standard",
    body: "Requirements only until scope, conformance and approval established.",
  },
  {
    title: "Institutional role",
    body: "Educational governance model; no verified contracted partner implied.",
  },
  {
    title: "Operating evidence",
    body: "Pilot authorization, launch and operation are independent.",
  },
  {
    title: "Technology assessment",
    body: "Related education may explain design; never provisions credentials or access.",
  },
] as const;

export default function IntegrationExpectations() {
  return (
    <section
      id="integration"
      className={`scroll-mt-24 bg-white py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A11"
          eyebrow="Integration"
          title="What any future integration must establish."
          lead="Technical feasibility is assessed separately from program authority and clinical approval. No supported connector or interoperability certification is asserted."
          imageSrc="/government-public-health/arch-integration.webp"
          imageAlt="Integration feasibility and governance"
        />

        <div className="mt-12 grid grid-cols-1 gap-[18px] lg:grid-cols-2">
          {INTEGRATION_CARDS.map((card) => (
            <div
              key={card.title}
              className="grid grid-cols-[56px_minmax(0,1fr)] items-start gap-4 rounded-[22px] border border-[#E3E8F1] bg-white p-6"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#4267D5_0%,#7657E8_100%)]">
                <Image
                  src={card.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
              </div>

              <div>
                <h3 className="text-[17px] font-bold leading-[28.05px] tracking-[-0.02em] text-[#243B73]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[23.1px] text-[#273444]">
                  {card.description}
                </p>
                <p className="mt-2.5 text-[12.5px] leading-[22px] text-[#5B6678]">
                  {card.evidence}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SUMMARY_BOXES.map((box) => (
            <div key={box.title} className="rounded-[14px] bg-[#F6F9FC] p-3.5">
              <p className="text-[13.5px] font-bold leading-[22.27px] text-[#243B73]">
                {box.title}
              </p>
              <p className="mt-1 text-[12.5px] leading-[20.63px] text-[#5B6678]">
                {box.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
