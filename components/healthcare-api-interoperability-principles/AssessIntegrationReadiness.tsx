import Image from "next/image";
import Link from "next/link";
import { ApiArrow } from "./shared";

const RELATED_LINKS = [
  { label: "Health-system vendors", href: "/partners-health-system-vendors" },
  { label: "System integrators", href: "/partners-system-integrators" },
  { label: "Technology partners", href: "/partners-technology-partners" },
  { label: "Privacy and permissions", href: "/privacy-permissions" },
];

export default function AssessIntegrationReadiness() {
  return (
    <section className="w-full bg-white pt-[50px] pb-[60px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[792fr_528fr] gap-[20px] items-stretch">
          <div
            className="relative flex min-h-[320px] lg:min-h-[355px] flex-col justify-end overflow-hidden rounded-[36px] p-[32px] sm:p-[44px]"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(57, 15, 163, 1) 0%, rgba(45, 139, 224, 1) 60%, rgba(67, 56, 202, 1) 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[-60px] top-[-60px] h-[260px] w-[260px] rounded-full bg-white/[0.12]"
            />

            <div className="relative z-10 max-w-[600px]">
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#D6FFF2]">
                Readiness
              </span>
              <h2 className="mt-[10px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[40px] font-bold leading-[1.05] tracking-[-0.03em] text-[#16245A]">
                Assess integration readiness
              </h2>
              <p className="mt-[12px] text-[16px] lg:text-[16.5px] leading-[26.4px] text-[#E7F3FF]">
                Learn how teams assess, specify and validate a proposed
                integration.
              </p>
              <Link
                href="/implementation-guidance"
                className="mt-[22px] inline-flex h-[56px] items-center gap-[10px] rounded-[18px] bg-white px-[28px] text-[15.5px] font-semibold text-[#16213E] transition-opacity hover:opacity-95"
              >
                <span>Read the guidance</span>
                <ApiArrow />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-[10px]">
            {RELATED_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex h-[64px] items-center justify-between rounded-[22px] border border-[#E6EAF2] bg-white px-[22px] text-[15.5px] font-semibold text-[#16213E] transition-colors hover:border-[#CDD5E6]"
              >
                <span>{item.label}</span>
                <ApiArrow className="text-[#6A0FA3]" />
              </Link>
            ))}

            <div className="flex min-h-[59px] items-center gap-[12px] rounded-[22px] bg-[#F2F4F8] px-[22px] py-[16px]">
              <Image
                src="/healthcare-api-interoperability-principles/icons/contact-info.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="h-[22px] w-[22px] shrink-0"
              />
              <span className="text-[14.5px] text-[#4C5672]">
                Contact route: not open yet.
              </span>
            </div>
          </div>
        </div>

        <div className="mt-[48px] flex justify-center">
          <a
            href="#top"
            className="inline-flex h-[44px] items-center gap-[8px] rounded-full border border-[#E1E5EE] px-[18px] text-[14px] font-semibold text-[#16213E] transition-colors hover:bg-[#FAFBFD]"
          >
            <span>↑</span>
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </section>
  );
}
