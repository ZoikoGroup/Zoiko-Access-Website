import Image from "next/image";
import Link from "next/link";
import { fontPoppins } from "@/components/find-care/fonts";
import { Eyebrow } from "./shared";

const CONDITIONS = [
  {
    num: "1",
    title: "Defined purpose & lawful authority",
    desc: "Reviewed for the study and applicable jurisdiction.",
  },
  {
    num: "2",
    title: "Independent ethics & participant rights",
    desc: "Assessed where applicable, separately from data release.",
  },
  {
    num: "3",
    title: "Security & accountability",
    desc: "Evaluated institution by institution.",
  },
];

const JUMP_LINKS = [
  { label: "Lifecycle", href: "#lifecycle" },
  { label: "Data boundaries", href: "#data-boundaries" },
  { label: "Accountability", href: "#accountability" },
  { label: "Ethics", href: "#ethics" },
];

export default function ResearchHero() {
  return (
    <div className="w-full bg-white">
      {/* Section 1: Hero */}
      <section
        className="relative w-full overflow-hidden isolate"
        style={{
          background:
            "linear-gradient(180deg, rgba(243, 239, 254, 1) 0%, rgba(246, 249, 252, 1) 100%)",
        }}
      >
        {/* Top-right radial glow */}
        <div
          aria-hidden="true"
          className="absolute -top-[180px] -right-[140px] w-[620px] h-[620px] rounded-full pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(118, 87, 232, 0.18) 0%, rgba(118, 87, 232, 0) 65%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-[50px] pt-[56px] lg:pt-[72px] pb-[92px] lg:pb-[120px]">
          <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] xl:grid-cols-[790px_1fr] gap-10 lg:gap-[40px] items-center">
            {/* Left Content */}
            <div className="flex flex-col">
              <div className="mb-3.5">
                <Eyebrow>Organizations / Research institutions</Eyebrow>
              </div>

              <h1
                className={`${fontPoppins} text-[36px] sm:text-[48px] xl:text-[62px] font-bold leading-[1.06] xl:leading-[63px] tracking-[-0.02em] text-[#16245A] mb-[18px] xl:whitespace-nowrap`}
              >
                Research institutions
                <br className="hidden xl:inline" /> and{" "}
                <span className="text-[#7657E8]">responsible</span>
                <br className="hidden xl:inline" />{" "}
                <span className="text-[#7657E8]">healthcare collaboration</span>
              </h1>

              <p className="text-[17px] lg:text-[18px] font-normal leading-[28.8px] text-[#273444] max-w-[740px] mb-[22px]">
                Explore how research institutions can evaluate healthcare
                collaboration through study-specific authority, ethical review,
                participant protection and accountable data stewardship.
              </p>

              {/* Notice Card */}
              <div className="bg-white border border-[#DCD3FF] rounded-[14px] px-[18px] py-[16px] flex items-start gap-[12px] shadow-[0px_10px_30px_0px_rgba(36,59,115,0.08)] max-w-[735px] mb-[26px]">
                <Image
                  src="/organizations-research-institutions/icons/hero-info.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] shrink-0 mt-0.5"
                />
                <p className="text-[14.5px] leading-[23.2px] text-[#273444]">
                  <strong className="font-bold">
                    Informational guidance only.
                  </strong>{" "}
                  This page does not offer datasets, study enrollment,
                  recruitment, consent collection, clinical decisions or a
                  research portal.
                </p>
              </div>

              {/* Dual CTAs */}
              <div className="flex flex-wrap items-center gap-[12px]">
                <Link
                  href="#lifecycle"
                  className="inline-flex items-center gap-2 bg-[#7657E8] hover:bg-[#6547d6] transition-colors text-white text-[15px] font-semibold leading-[24px] px-[22px] py-[13px] rounded-[10px] whitespace-nowrap"
                >
                  Understand the governance process
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/organizations"
                  className="inline-flex items-center justify-center border-[1.6px] border-[#243B73] hover:bg-[#243B73]/5 transition-colors text-[#243B73] text-[15px] font-semibold leading-[24px] px-[22px] py-[13px] rounded-[10px] whitespace-nowrap"
                >
                  Explore organization pathways
                </Link>
              </div>
            </div>

            {/* Right Layered Photo Collage */}
            <div className="relative h-[400px] sm:h-[460px] lg:h-[500px] w-full max-w-[538px] mx-auto lg:ml-auto lg:mr-0">
              {/* Main Photo */}
              <div
                className="absolute right-0 top-0 w-[84%] h-[330px] sm:h-[390px] overflow-hidden shadow-[0px_30px_60px_0px_rgba(22,36,90,0.25)]"
                style={{
                  borderRadius: "28px 28px 28px 120px",
                  background:
                    "linear-gradient(140deg, rgba(53, 80, 184, 1) 0%, rgba(22, 36, 90, 1) 100%)",
                }}
              >
                <Image
                  src="/organizations-research-institutions/ri-hero-collab.webp"
                  alt="Research professionals discussing a collaboration plan"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 452px"
                  className="object-cover"
                />
              </div>

              {/* Bottom-left Inset Photo */}
              <div
                className="absolute left-0 bottom-0 w-[48%] h-[180px] sm:h-[220px] rounded-[22px] overflow-hidden shadow-[0px_20px_40px_0px_rgba(22,36,90,0.2)] z-10"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(53, 80, 184, 1) 0%, rgba(22, 36, 90, 1) 100%)",
                }}
              >
                <Image
                  src="/organizations-research-institutions/ri-hero-inset.webp"
                  alt="Healthcare research analysis"
                  fill
                  priority
                  sizes="(max-width: 1024px) 48vw, 258px"
                  className="object-cover"
                />
              </div>

              {/* Bottom-right Emblem */}
              <Image
                src="/organizations-research-institutions/icons/hero-emblem.svg"
                alt=""
                width={255}
                height={255}
                className="absolute right-[-26px] bottom-[-6px] w-[180px] sm:w-[230px] lg:w-[254px] h-auto pointer-events-none select-none z-20 drop-shadow-[0_16px_40px_rgba(22,36,90,0.3)]"
              />

              {/* Floating Pill */}
              <div className="absolute left-[6%] top-[24px] sm:top-[30px] inline-flex items-center gap-[8px] bg-white rounded-full px-[14px] py-[8px] shadow-[0px_10px_30px_0px_rgba(36,59,115,0.12)] z-20">
                <span className="w-[8px] h-[8px] rounded-full bg-[#7657E8] shrink-0" />
                <span className="text-[12px] font-semibold text-[#243B73] whitespace-nowrap">
                  Education, not a portal
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Three Independent Conditions Bar + Jump Nav */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-6 lg:px-[50px] -mt-[56px] lg:-mt-[64px]">
        <div className="bg-[#16245A] rounded-[22px] shadow-[0px_30px_60px_0px_rgba(22,36,90,0.25)] grid grid-cols-1 lg:grid-cols-3 overflow-hidden">
          {CONDITIONS.map((item, idx) => (
            <div
              key={item.num}
              className={`px-[28px] py-[26px] flex items-start gap-[16px] ${
                idx < CONDITIONS.length - 1
                  ? "border-b lg:border-b-0 lg:border-r border-white/12"
                  : ""
              }`}
            >
              <span
                className={`${fontPoppins} w-[44px] h-[44px] rounded-[12px] bg-[#7657E8]/35 text-white text-[18px] font-semibold flex items-center justify-center shrink-0`}
              >
                {item.num}
              </span>
              <div className="min-w-0">
                <h2
                  className={`${fontPoppins} text-[16px] font-semibold leading-[24px] text-white mb-1`}
                >
                  {item.title}
                </h2>
                <p className="text-[14px] font-normal leading-[22.4px] text-[#D6DDF2]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="pt-[14px] text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5B6678]">
          Three independent conditions — each evaluated separately
        </p>

        {/* On-Page Jump Nav */}
        <nav
          aria-label="On this page"
          className="pt-[24px] pb-[12px] flex flex-wrap items-center gap-[10px]"
        >
          <span className="text-[13px] font-normal leading-[20.8px] text-[#5B6678] pr-[6px]">
            Jump to
          </span>
          {JUMP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center bg-white hover:bg-[#F3EFFE] border border-[#E3E8F2] hover:border-[#DCD3FF] transition-colors rounded-full px-[18px] py-[8px] text-[14px] font-semibold leading-[22.4px] text-[#243B73]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
