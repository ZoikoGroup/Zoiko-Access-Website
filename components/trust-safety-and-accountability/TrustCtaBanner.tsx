import Link from "next/link";
import { ArrowIcon } from "./shared";

const QUICK_LINKS = [
  {
    label: "Understand clinical responsibility",
    href: "/clinical-responsibility",
  },
  {
    label: "Understand privacy and permissions",
    href: "/privacy-permissions",
  },
  {
    label: "Review integration security",
    href: "/partners-integration-security",
  },
  {
    label: "Understand locations and availability",
    href: "/locations-availability",
  },
  { label: "Explore the Help Center", href: "/help-center" },
];

export default function TrustCtaBanner() {
  return (
    <section className="w-full bg-[#FAF8F4] pb-[72px] lg:pb-[96px] pt-[12px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="relative overflow-hidden rounded-[40px] bg-[#14183A] px-[28px] py-[48px] sm:px-[48px] lg:px-[64px] lg:py-[70px]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[100px] -top-[120px] h-[420px] w-[420px] rounded-full"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, rgba(20, 168, 137, 0.45) 0%, rgba(20, 168, 137, 0) 65%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_527px] gap-[40px] items-center">
            <div>
              <h2 className="font-[family-name:var(--font-poppins)] text-[38px] sm:text-[48px] lg:text-[56px] font-bold leading-[1] tracking-[-0.045em] text-white">
                Know the next
                <br className="hidden sm:inline" /> responsible step.
              </h2>
              <p className="mt-[16px] max-w-[590px] text-[16px] lg:text-[17px] leading-[27.2px] text-[#C9CDE6]">
                Start with the guidance that matches your question. Review the
                source,
                <br className="hidden xl:inline" /> limitations and verified
                routes before taking action.
              </p>

              <div className="mt-[28px] flex flex-wrap items-center gap-[12px]">
                <a
                  href="#principles"
                  className="inline-flex h-[52px] items-center gap-[8px] rounded-full bg-[#7FE3C9] px-[24px] text-[15.5px] font-semibold text-[#14183A] transition-opacity hover:opacity-90"
                >
                  <span>Explore trust principles</span>
                  <ArrowIcon />
                </a>
                <a
                  href="#help"
                  className="inline-flex h-[52px] items-center rounded-full border border-white/50 px-[24px] text-[15.5px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Find the right help
                </a>
              </div>
            </div>

            <ul className="flex flex-col gap-[8px]">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex h-[56px] items-center justify-between rounded-[16px] border border-white/10 bg-white/[0.06] pl-[20px] pr-[24px] text-[15px] font-medium leading-[24px] text-white transition-colors hover:bg-white/[0.12]"
                  >
                    <span>{link.label}</span>
                    <ArrowIcon className="text-[#7FE3C9]" strokeWidth={1.5} />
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
