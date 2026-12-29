import Image from "next/image";
import { fontPoppins } from "@/components/find-care/fonts";
import { DARK_SECTION_STYLE, Eyebrow } from "./shared";

const STEPS = [
  {
    icon: "/organizations-research-institutions/icons/life-1.svg",
    owner: "Research office / accountable sponsor",
    title: "Define purpose",
    desc: "Identify question, purpose, population and scope.",
    gate: "No further evaluation if undefined.",
  },
  {
    icon: "/organizations-research-institutions/icons/life-2.svg",
    owner: "Legal / privacy and ethics reviewers",
    title: "Assess authority",
    desc: "Evaluate applicable basis, rights and ethics requirements.",
    gate: "Unresolved means stop.",
  },
  {
    icon: "/organizations-research-institutions/icons/life-3.svg",
    owner: "Custodian and authorized parties",
    title: "Govern access",
    desc: "Define permissible source, data, recipient, role, purpose and retention.",
    gate: "Scope conflict stops access.",
  },
  {
    icon: "/organizations-research-institutions/icons/life-4.svg",
    owner: "Institutional IT / security and operations",
    title: "Evaluate feasibility",
    desc: "Assess technical controls, risks and source compatibility.",
    gate: "Validated safeguards or redesign.",
  },
  {
    icon: "/organizations-research-institutions/icons/life-5.svg",
    owner: "Accountable institution",
    title: "Authorize",
    desc: "Separately approve scoped participation and access.",
    gate: "No automatic advancement.",
  },
  {
    icon: "/organizations-research-institutions/icons/life-6.svg",
    owner: "Study governance and custodian",
    title: "Review",
    desc: "Monitor conditions, amendments, access review and stop criteria.",
    gate: "Review, suspend, amend or close.",
  },
];

export default function CollaborationLifecycle() {
  return (
    <section
      id="lifecycle"
      className="w-full py-[56px] lg:py-[68px]"
      style={DARK_SECTION_STYLE}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[50px]">
        <div className="mb-[40px]">
          <div className="mb-[16px]">
            <Eyebrow dark>Research lifecycle</Eyebrow>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[56px] items-end">
            <h2
              className={`${fontPoppins} text-[30px] sm:text-[36px] font-semibold leading-[43.2px] tracking-[-0.02em] text-white`}
            >
              Six decisions before and during a collaboration
            </h2>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#C9D2EA]">
              This is a conceptual sequence. None of its steps indicates an
              actual study status.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-[14px]">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="relative bg-white/[0.06] border border-[#C9BDFB]/30 rounded-[18px] px-[16px] pt-[70px] pb-[18px] flex flex-col"
            >
              {/* Extracted Figma Step Circle */}
              <Image
                src={step.icon}
                alt=""
                width={56}
                height={56}
                className="absolute left-[11px] top-[7px] w-[56px] h-[56px]"
              />

              <p className="text-[12px] font-semibold leading-[19.2px] text-[#B7A6FF] mb-[8px]">
                {step.owner}
              </p>

              <h3
                className={`${fontPoppins} text-[16.5px] font-semibold leading-[22.27px] text-white mb-[8px]`}
              >
                {step.title}
              </h3>

              <p className="text-[13.5px] font-normal leading-[21.6px] text-[#C9D2EA] mb-[10px] flex-1">
                {step.desc}
              </p>

              <div className="mt-auto pt-[10px] border-t border-white/14">
                <p className="text-[12.5px] font-normal leading-[20px] text-[#FFD6A8]">
                  {step.gate}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-[22px] flex items-center gap-[10px]">
          <Image
            src="/organizations-research-institutions/icons/life-info.svg"
            alt=""
            width={18}
            height={22}
            className="w-[18px] h-[22px] shrink-0"
          />
          <p className="text-[13.5px] font-normal leading-[21.6px] text-[#B7C1DE]">
            Static reference only — no progress bar, status, timeline,
            application or automatic progression.
          </p>
        </div>
      </div>
    </section>
  );
}
