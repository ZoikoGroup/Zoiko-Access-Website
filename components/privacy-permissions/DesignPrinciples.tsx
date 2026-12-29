import Image from "next/image";
import { DARK_RADIAL_SECTION, GRADIENT_TEXT_DARK, PillEyebrow } from "./shared";

const PRINCIPLES = [
  {
    icon: "/privacy-permissions/icons/sec-1.svg",
    title: "Purpose limitation",
    body: "Use information within a defined, permitted purpose; review changes before any new use.",
  },
  {
    icon: "/privacy-permissions/icons/sec-2.svg",
    title: "Minimum necessary sharing",
    body: "Limit fields, actions and recipients to approved scope; minimization doesn’t imply access.",
  },
  {
    icon: "/privacy-permissions/icons/sec-3.svg",
    title: "Provenance",
    body: "Identify the authoritative source and decision evidence; reconcile conflicts with the responsible source.",
  },
  {
    icon: "/privacy-permissions/icons/sec-4.svg",
    title: "Audit and accountability",
    body: "Require attributable evidence for decisions and changes in an actual service — no public audit record or implemented-control claim.",
  },
];

export default function DesignPrinciples() {
  return (
    <section className="w-full py-[50px]" style={DARK_RADIAL_SECTION}>
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <PillEyebrow dark>Security &amp; transparency</PillEyebrow>
            <h2 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
              Design requirements, <br className="hidden sm:inline" />
              <span style={GRADIENT_TEXT_DARK}>not certifications</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17.5px] leading-[28px] text-[#B7C1DE] lg:pb-[6px]">
            What an authorized service should establish. Actual implementation
            and verification need separate evidence.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          {PRINCIPLES.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-[26px] border border-[#C9BDFB]/20 bg-white/[0.05] p-[24px]"
            >
              <div
                className="flex h-[50px] w-[50px] items-center justify-center rounded-[14px]"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(118, 87, 232, 1) 0%, rgba(47, 166, 232, 1) 100%)",
                }}
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="h-[22px] w-[22px]"
                />
              </div>
              <h3 className="mt-[14px] font-[family-name:var(--font-poppins)] text-[17px] font-semibold leading-[26px] text-white">
                {item.title}
              </h3>
              <p className="mt-[6px] text-[14px] leading-[22.4px] text-[#C9D2EA]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-[18px] flex items-center gap-[10px]">
          <Image
            src="/privacy-permissions/icons/sec-info.svg"
            alt=""
            width={18}
            height={22}
            unoptimized
            className="h-[22px] w-[18px] shrink-0"
          />
          <p className="text-[13.5px] leading-[21px] text-[#B7C1DE]">
            No compliance seals, encryption guarantees, regulatory endorsements
            or certifications are shown.
          </p>
        </div>
      </div>
    </section>
  );
}
