import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const PRINCIPLES = [
  {
    num: "02",
    icon: "/trust-safety-and-accountability/icons/prin-2.svg",
    title: "Privacy and permissions",
    body: "Information should be used only for an approved purpose and by an authorized person or organization.",
    linkLabel: "Understand privacy and permissions",
    href: "/privacy-permissions",
    iconBg: "bg-[#F1EEFC]",
  },
  {
    num: "03",
    icon: "/trust-safety-and-accountability/icons/prin-3.svg",
    title: "Security and integrity",
    body: "Every approved connection needs scoped access, message protection and accountable oversight.",
    linkLabel: "Review integration security",
    href: "/partners-integration-security",
    iconBg: "bg-[#EAF7F3]",
  },
  {
    num: "04",
    icon: "/trust-safety-and-accountability/icons/prin-4.svg",
    title: "Source transparency",
    body: "Information and status should identify their responsible source, scope and evidence.",
    linkLabel: "Understand evidence and status",
    href: "#evidence",
    iconBg: "bg-[#F1EEFC]",
  },
  {
    num: "05",
    icon: "/trust-safety-and-accountability/icons/prin-5.svg",
    title: "Inclusive access",
    body: "Information should be usable with assistive technology, readable layouts and clear language.",
    linkLabel: "Explore accessible help",
    href: "/accessible-help",
    iconBg: "bg-[#EAF7F3]",
  },
  {
    num: "06",
    icon: "/trust-safety-and-accountability/icons/prin-6.svg",
    title: "Local availability",
    body: "Services depend on place, participating organizations and actual approval. Selecting a country does not make a service available.",
    linkLabel: "Understand locations and availability",
    href: "/locations-availability",
    iconBg: "bg-[#F1EEFC]",
  },
];

export default function TrustPrinciples() {
  return (
    <section id="principles" className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]">
      <EyebrowLine>Trust principles</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        What responsible navigation{" "}
        <span style={TRUST_HEADING_ACCENT}>should make clear</span>
      </h2>
      <p className="mt-[16px] max-w-[700px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        These principles describe the design approach. Actual safeguards and
        capabilities need separate validation for each supported service.
      </p>

      <div className="mt-[34px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[16px]">
        {/* Card 01 Dark Photo Overlay */}
        <article className="relative overflow-hidden rounded-[28px] bg-[#14183A] min-h-[324.8px] flex flex-col justify-end">
          <Image
            src="/trust-safety-and-accountability/ts-principle-1.webp"
            alt="Clinical responsibility"
            fill
            sizes="(max-width: 768px) 100vw, 338px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(20, 24, 58, 0.15) 10%, rgba(20, 24, 58, 0.92) 95%)",
            }}
          />
          <div className="relative z-10 flex flex-col gap-[8px] p-[26px]">
            <span
              className="font-[family-name:var(--font-poppins)] text-[64px] font-bold leading-[64px] tracking-[-0.05em] text-transparent"
              style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.45)" }}
            >
              01
            </span>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#B9BED0]">
              Educational guidance
            </span>
            <h3 className="font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[28px] text-white">
              Clinical responsibility
            </h3>
            <p className="text-[15px] leading-[24px] text-[#D6DAEE]">
              The professional or care organization responsible for a decision
              retains that responsibility.
            </p>
            <Link
              href="/clinical-responsibility"
              className="mt-[4px] inline-flex w-fit items-center gap-[8px] border-b-[1.6px] border-[#8264FC] pb-[2px] text-[14.5px] font-semibold leading-[23.2px] text-white hover:opacity-85 transition-opacity"
            >
              Understand clinical responsibility
              <ArrowIcon />
            </Link>
          </div>
        </article>

        {/* Cards 02 - 06 */}
        {PRINCIPLES.map((item) => (
          <article
            key={item.num}
            className="relative flex flex-col gap-[10px] rounded-[28px] border border-[#E8E4DA] bg-white px-[26px] py-[28px]"
          >
            <span
              className={`absolute right-[24px] top-[24px] flex h-[48px] w-[48px] items-center justify-center rounded-[14px] ${item.iconBg}`}
            >
              <Image
                src={item.icon}
                alt=""
                width={22}
                height={22}
                unoptimized
                className="h-[22px] w-[22px]"
              />
            </span>
            <span
              className="font-[family-name:var(--font-poppins)] text-[64px] font-bold leading-[64px] tracking-[-0.05em] text-transparent"
              style={{ WebkitTextStroke: "1.5px rgba(20,24,58,0.16)" }}
            >
              {item.num}
            </span>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#A0A6BA]">
              Educational guidance
            </span>
            <h3 className="font-[family-name:var(--font-poppins)] text-[20px] font-semibold leading-[28px] text-[#14183A]">
              {item.title}
            </h3>
            <p className="text-[15px] leading-[24px] text-[#4A5068]">
              {item.body}
            </p>
            <div className="mt-auto pt-[8px]">
              <Link
                href={item.href}
                className="inline-flex w-fit items-center gap-[8px] border-b-[1.6px] border-[#8264FC] pb-[2px] text-[14.5px] font-semibold leading-[23.2px] text-[#14183A] hover:opacity-80 transition-opacity"
              >
                {item.linkLabel}
                <ArrowIcon />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
