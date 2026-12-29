import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { DARK_SECTION_STYLE, Eyebrow } from "./shared";

const CONTROLS = [
  {
    icon: "/organizations-research-institutions/icons/sec-1.svg",
    title: "Institution and system qualification",
    desc: "Assess participating institutions, source responsibility, interfaces and operational readiness.",
    evidence: "Evidence: current agreements, scope, risk review and validation.",
  },
  {
    icon: "/organizations-research-institutions/icons/sec-2.svg",
    title: "Access controls",
    desc: "Limit access to verified roles, purposes, fields, resources and duration.",
    evidence: "Evidence: entitlement tests, revocation, review and isolation.",
  },
  {
    icon: "/organizations-research-institutions/icons/sec-3.svg",
    title: "Governed exchange",
    desc: "Establish approved interfaces, encryption requirements, event attribution, logging and reconciliation.",
    evidence:
      "Evidence: versioned contracts, validated security and test results.",
  },
  {
    icon: "/organizations-research-institutions/icons/sec-4.svg",
    title: "Separation",
    desc: "Keep private research information and systems separate from public education.",
    evidence:
      "Evidence: public-only projection, access boundary and security review.",
  },
];

export default function SecurityInteroperability() {
  return (
    <section
      className="w-full py-[56px] lg:py-[68px]"
      style={DARK_SECTION_STYLE}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow dark>Security &amp; interoperability</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-white`}
            >
              Qualify before any governed exchange
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#C9D2EA]">
              These describe proposed requirements to validate for a separate
              authorized service. No implemented control or certification is
              asserted.
            </p>
          </div>
        </div>

        {/* 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px] mb-[20px]">
          {CONTROLS.map((ctrl) => (
            <article
              key={ctrl.title}
              className="bg-white/[0.06] border border-[#C9BDFB]/28 rounded-[20px] p-[22px] flex flex-col"
            >
              <span className="w-[48px] h-[48px] rounded-[14px] bg-white flex items-center justify-center shrink-0 mb-[14px]">
                <Image
                  src={ctrl.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px]"
                />
              </span>
              <h3
                className={`${fontPoppins} text-[16.5px] font-semibold leading-[22.27px] text-white mb-[8px]`}
              >
                {ctrl.title}
              </h3>
              <p className="text-[14px] font-normal leading-[22.4px] text-[#D6DDF2] mb-[12px] flex-1">
                {ctrl.desc}
              </p>
              <p className="text-[12.5px] font-normal leading-[20px] text-[#B7A6FF]">
                {ctrl.evidence}
              </p>
            </article>
          ))}
        </div>

        {/* Bottom 2-Card Row */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-[16px]">
          <div className="bg-white rounded-[18px] p-[24px]">
            <h3
              className={`${fontPoppins} text-[17px] font-semibold leading-[22.95px] text-[#16245A] mb-[8px]`}
            >
              Research output safeguards
            </h3>
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#273444]">
              Any future publication of outputs requires its own authorized
              review for scope, participant protections, confidentiality,
              disclosure and applicable restrictions. Aggregation or
              de-identification does not by itself establish permission or zero
              disclosure risk. This page shows no research data, statistics,
              findings or downloads.
            </p>
          </div>

          <div className="rounded-[18px] border-[1.6px] border-dashed border-white/40 p-[24px] flex flex-col justify-center">
            <div className="text-[12px] font-bold tracking-[0.14em] uppercase text-white mb-[8px]">
              NO PORTAL
            </div>
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#D6DDF2]">
              A future authenticated research service would need a separate
              approved specification, evidence, access controls and release
              review. Approval of this page does not authorize its construction
              or operation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
