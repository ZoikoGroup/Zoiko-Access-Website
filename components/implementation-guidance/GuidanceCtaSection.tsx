import Link from "next/link";
import { IgArrow } from "./shared";

const RELATED_LINKS = [
  {
    label: "Explore integration roles",
    href: "/partners-system-integrators",
  },
  {
    label: "Review integration security",
    href: "/partners-integration-security",
  },
  {
    label: "Explore technology and adoption",
    href: "/clinics-technology-adoption",
  },
  {
    label: "Review payer implementation approach",
    href: "/implementation-approach",
  },
  {
    label: "Explore organization program implementation",
    href: "/organizations-program-implementation",
  },
];

export default function GuidanceCtaSection() {
  return (
    <section className="w-full bg-white py-[50px] lg:py-[72px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div
          className="relative overflow-hidden rounded-[18px] bg-[#1D4ED8] px-[28px] py-[44px] sm:px-[48px] lg:px-[56px] lg:py-[56px]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_520px] gap-[32px] items-center">
            <div>
              <h2 className="font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[46px] font-bold leading-[1.04] tracking-[-0.035em] text-white">
                Prepare for an accountable integration review.
              </h2>
              <p className="mt-[12px] max-w-none text-[16px] lg:text-[16.5px] leading-[26.4px] text-[#DCE6FF]">
                Start with the implementation requirements, then review the
                evidence and questions
                <br className="hidden lg:block" /> your team would need to
                resolve.
              </p>

              <div className="mt-[28px] flex flex-wrap items-center gap-[14px]">
                <a
                  href="#readiness"
                  className="inline-flex h-[52px] items-center gap-[10px] rounded-[10px] border-[1.6px] border-white bg-white px-[22px] text-[15px] font-semibold text-[#1D4ED8] shadow-[6px_6px_0px_0px_rgba(11,42,111,1)] transition-transform hover:-translate-y-[1px]"
                >
                  <span>Review readiness checklist</span>
                  <IgArrow />
                </a>
                <Link
                  href="/api-interoperability"
                  className="inline-flex h-[52px] items-center rounded-[10px] border-[1.6px] border-white/60 px-[22px] text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore API and interoperability
                </Link>
              </div>
            </div>

            <ul className="flex flex-col gap-[8px]">
              {RELATED_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-[52px] flex-wrap sm:flex-nowrap items-center justify-between gap-[10px] rounded-[10px] border border-white/25 bg-white/10 px-[18px] py-[10px] text-[14.5px] font-medium text-white transition-colors hover:bg-white/[0.18]"
                  >
                    <span>{item.label}</span>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-medium text-[#B9CBFF] shrink-0">
                      {item.href}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
