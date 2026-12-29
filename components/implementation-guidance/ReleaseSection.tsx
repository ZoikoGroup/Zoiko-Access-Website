import Image from "next/image";
import {
  BLUEPRINT_BG,
  BlueprintCorners,
  MARKER_UNDERLINE,
  SectionCodeBadge,
} from "./shared";

const GATES = [
  {
    icon: "/implementation-guidance/icons/life-1.svg",
    title: "Clinical safety",
    body: "Accountable care owner confirms risk, escalation, role and decision boundaries.",
  },
  {
    icon: "/implementation-guidance/icons/life-2.svg",
    title: "Privacy / legal",
    body: "Agreements, purpose, data roles, retention and approved notices or conditions.",
  },
  {
    icon: "/implementation-guidance/icons/life-3.svg",
    title: "Security",
    body: "Reviewed access, threat and risk, secrets, protection, monitoring and remediation evidence.",
  },
  {
    icon: "/implementation-guidance/icons/life-4.svg",
    title: "Technical",
    body: "Accepted versioned contract, test results and evaluated open defects.",
  },
  {
    icon: "/implementation-guidance/icons/life-5.svg",
    title: "Operational",
    body: "Named support, monitoring, escalation, interruption plan and rollback rehearsal.",
  },
  {
    icon: "/implementation-guidance/icons/life-6.svg",
    title: "Market & commercial",
    body: "Specific organizations, service, market and approved contract scope.",
  },
];

export default function ReleaseSection() {
  return (
    <section
      id="release"
      className="w-full py-[50px] scroll-mt-[80px]"
      style={BLUEPRINT_BG}
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[676px_1fr] gap-[20px] lg:gap-[32px] items-end">
          <div>
            <SectionCodeBadge code="A09" label="Release" />
            <h2 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.08] tracking-[-0.025em] text-[#0E1A3D]">
              Make release a <br className="hidden sm:inline" />
              <span style={MARKER_UNDERLINE} className="lg:whitespace-nowrap">
                separate, accountable decision
              </span>
            </h2>
          </div>
          <p className="max-w-none lg:justify-self-end text-[16px] lg:text-[17px] leading-[27.2px] text-[#44506B]">
            An integration cannot become operational just because a design or
            test has
            <br className="hidden lg:block" /> passed.
          </p>
        </div>

        <div className="mt-[34px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[14px]">
          {GATES.map((gate) => (
            <article
              key={gate.title}
              className="relative flex flex-col gap-[8px] rounded-[14px] border border-[#CFDAF5] bg-white p-[22px]"
            >
              <BlueprintCorners />
              <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#E8EFFE]">
                <Image
                  src={gate.icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="h-[22px] w-[22px]"
                />
              </span>
              <h3 className="pt-[4px] font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[24px] text-[#0E1A3D]">
                {gate.title}
              </h3>
              <p className="text-[14px] leading-[22.4px] text-[#44506B]">
                {gate.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-[20px] grid grid-cols-1 md:grid-cols-2 gap-[14px]">
          <div className="rounded-[14px] bg-[#0E1A3D] px-[24px] py-[22px]">
            <p className="pb-[6px] font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-semibold text-[#7FE3B0]">
              DECISION
            </p>
            <p className="text-[16px] leading-[25.6px] text-[#C9D3EE]">
              Named approvers, exact scope and version, approved window,
              constraints and a go/no-go record.
            </p>
          </div>
          <div className="rounded-[14px] border border-[#F6C1AC] bg-[#FFF0EA] px-[24px] py-[22px]">
            <p className="pb-[6px] font-[family-name:var(--font-jetbrains-mono)] text-[13px] font-semibold text-[#B2461C]">
              NO-GO
            </p>
            <p className="text-[16px] leading-[25.6px] text-[#8E3414]">
              Missing, expired or conflicting evidence blocks activation; work
              returns to the appropriate owner.
            </p>
          </div>
        </div>

        <div className="mt-[14px] flex flex-col sm:flex-row sm:items-center gap-[8px] sm:gap-[12px] rounded-[14px] border border-[#CFDAF5] bg-white px-[20px] py-[18px]">
          <span className="shrink-0 font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#1D4ED8] whitespace-nowrap">
            INDEPENDENT RELEASE
          </span>
          <p className="text-[14px] xl:text-[14px] leading-[22.4px] text-[#44506B] xl:whitespace-nowrap">
            Test, documentation, partner certification, commercial agreement and
            production capability are independent. No public status appears
            without exact scoped evidence.
          </p>
        </div>
      </div>
    </section>
  );
}
