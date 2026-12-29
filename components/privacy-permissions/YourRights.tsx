import Image from "next/image";
import { GLASS_CARD, GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const RIGHTS = [
  {
    icon: "/privacy-permissions/icons/rt-1.svg",
    title: "Access",
    body: "Ask to see information a responsible organization holds about you.",
    note: "Actual entitlement and disclosure limits must be verified.",
  },
  {
    icon: "/privacy-permissions/icons/rt-2.svg",
    title: "Correction",
    body: "Ask for inaccurate information to be corrected.",
    note: "The source organization reviews — not an instant clinical-record edit.",
  },
  {
    icon: "/privacy-permissions/icons/rt-3.svg",
    title: "Restriction",
    body: "Ask to limit certain uses where applicable.",
    note: "Scope and effect determined through the responsible process.",
  },
  {
    icon: "/privacy-permissions/icons/rt-4.svg",
    title: "Objection",
    body: "Raise an objection to a use where applicable.",
    note: "Not a universal stop or consent withdrawal.",
  },
  {
    icon: "/privacy-permissions/icons/rt-5.svg",
    title: "Portability",
    body: "Ask for information in a transferable format where applicable.",
    note: "Availability, scope and format depend on rules and service.",
  },
  {
    icon: "/privacy-permissions/icons/rt-6.svg",
    title: "Deletion",
    body: "Ask for erasure where applicable.",
    note: "Subject to applicable limits and retention duties; no promise of deletion.",
  },
];

export default function YourRights() {
  return (
    <section id="your-rights" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <PillEyebrow>Your rights</PillEyebrow>
            <h2 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#16245A]">
              Understand possible <br className="hidden sm:inline" />
              <span style={GRADIENT_TEXT_LIGHT}>information rights</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17.5px] leading-[28px] text-[#5B6678] lg:pb-[6px]">
            These definitions are general. Which rights apply, the verification
            required, exceptions and response rules depend on the responsible
            organization and applicable law.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[16px]">
          {RIGHTS.map((right) => (
            <article
              key={right.title}
              className="relative flex flex-col gap-[10px] overflow-hidden rounded-[24px] border border-[#ECE7FB] bg-white p-[26px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.06)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-[49px] -top-[49px] h-[160px] w-[160px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(118, 87, 232, 0.14) 0%, rgba(118, 87, 232, 0) 70%)",
                }}
              />
              <div
                className="relative z-10 flex h-[54px] w-[54px] items-center justify-center rounded-[16px]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(118, 87, 232, 1) 0%, rgba(66, 103, 213, 1) 100%)",
                }}
              >
                <Image
                  src={right.icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="h-[22px] w-[22px]"
                />
              </div>
              <h3 className="relative z-10 pt-[6px] font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[30px] text-[#16245A]">
                {right.title}
              </h3>
              <p className="relative z-10 text-[15px] leading-[24px] text-[#273444]">
                {right.body}
              </p>
              <div className="mt-auto pt-[14px]">
                <p className="border-t border-dashed border-[#E2DBFB] pt-[12px] text-[13px] leading-[20.8px] text-[#5B6678]">
                  {right.note}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div
          className="mt-[20px] flex flex-col sm:flex-row items-start gap-[14px] rounded-[24px] border px-[22px] sm:px-[26px] py-[22px]"
          style={GLASS_CARD}
        >
          <Image
            src="/privacy-permissions/icons/rt-notice.svg"
            alt=""
            width={22}
            height={22}
            unoptimized
            className="mt-[2px] h-[22px] w-[22px] shrink-0"
          />
          <div>
            <p className="pb-[4px] text-[12px] font-bold uppercase tracking-[0.06em] leading-[19.2px] text-[#7657E8]">
              Rights route
            </p>
            <p className="text-[14.5px] leading-[23.2px] text-[#16245A]">
              Only an independently verified request channel for the relevant
              organization and service will be shown. Reading rights guidance
              never requires marketing consent or an account. No request can be
              submitted here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
