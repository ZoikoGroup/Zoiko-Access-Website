import Image from "next/image";
import Link from "next/link";

const HERO_BADGES = [
  {
    icon: "/referral-intake-routing/icons/hero-b1.svg",
    label: "Sending is not acceptance",
  },
  {
    icon: "/referral-intake-routing/icons/hero-b2.svg",
    label: "Acceptance is not a confirmed visit",
  },
  {
    icon: "/referral-intake-routing/icons/hero-b3.svg",
    label: "Receiving service decides",
  },
];

export default function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden isolate"
      style={{
        background:
          "linear-gradient(180deg, #FFFFFF 0%, #F7F5FF 60%, #EFEAFE 100%)",
      }}
    >
      <Image
        src="/referral-intake-routing/rir-hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover z-0 pointer-events-none select-none opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 pt-[56px] pb-0 flex flex-col items-center text-center">
        {/* Eyebrow Pill with Dot */}
        <div className="inline-flex items-center gap-2 bg-white/90 border border-[#DCD3FC] rounded-full px-4 py-1.5 mb-6 shadow-[0px_2px_10px_-4px_rgba(36,59,115,0.12)]">
          <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#7657E8] shrink-0" />
          <span className="text-[11.5px] font-semibold leading-[18px] tracking-[0.06em] text-[#7657E8]">
            HOSPITALS &amp; CLINICS / REFERRAL INTAKE &amp; ROUTING
          </span>
        </div>

        {/* Heading 1 (exact Figma staggered alignment) */}
        <h1 className="w-full max-w-[1000px] text-[42px] sm:text-[58px] lg:text-[72px] font-extrabold leading-[1.04] lg:leading-[76px] tracking-[-0.025em] text-[#243B73] mb-6 flex flex-col items-center">
          <span className="lg:-translate-x-[68px]">Referral intake with</span>
          <span
            className="inline-block px-2 rounded-[6px] lg:translate-x-[84px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(0, 0, 0, 0) 52%, rgba(220, 211, 252, 1) 52%)",
            }}
          >
            clear responsibility.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-[17px] font-normal leading-[27.2px] text-[#5B6678] max-w-[660px] mb-5">
          Explore how authorized organizations can route a referral, establish
          receipt,
          <br className="hidden md:inline" /> review it and document the next
          step. The receiving service makes its clinical
          <br className="hidden md:inline" /> decisions.
        </p>

        {/* White Pill Micro Notice */}
        <div className="inline-flex items-center gap-2 bg-white/95 border border-[#E3E8F1] rounded-full px-4 py-2 text-[13px] leading-[20px] text-[#243B73] mb-6 shadow-[0px_4px_12px_-6px_rgba(36,59,115,0.1)]">
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            className="w-[15px] h-[15px] shrink-0 text-[#4267D5]"
          >
            <circle
              cx="8"
              cy="8"
              r="6.25"
              stroke="currentColor"
              strokeWidth="1.35"
            />
            <path
              d="M8 7.25v3.5M8 5.25h.007"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
          <span>
            This page explains the approach; it does not send, receive, accept
            or track referrals.
          </span>
        </div>

        {/* Dual CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-9">
          <Link
            href="#journey"
            className="inline-flex items-center gap-2 bg-[#4267D5] hover:bg-[#3658be] transition-colors text-white text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px] whitespace-nowrap shadow-[0px_8px_20px_-6px_rgba(66,103,213,0.45)]"
          >
            Explore the referral journey
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              className="w-[15px] h-[15px] shrink-0"
            >
              <path
                d="M3.333 8h9.334M8.667 4l4 4-4 4"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link
            href="#readiness"
            className="inline-flex items-center justify-center bg-white hover:bg-[#F5F7FF] transition-colors text-[#243B73] border border-[#E3E8F1] text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px] whitespace-nowrap"
          >
            Review institutional readiness
          </Link>
        </div>

        {/* Hero Visual Card (flush bottom against jump nav bar + overlaid pills) */}
        <div
          className="relative w-full max-w-[1100px] h-[320px] sm:h-[420px] rounded-t-[24px] overflow-hidden shadow-[0px_-4px_40px_-14px_rgba(36,59,115,0.16)]"
          style={{
            background:
              "linear-gradient(120deg, rgba(201, 214, 247, 1) 0%, rgba(220, 211, 252, 1) 60%, rgba(237, 232, 255, 1) 100%)",
          }}
        >
          <Image
            src="/referral-intake-routing/rir-hero-team.webp"
            alt="Referral team in conversation around a table"
            fill
            priority
            sizes="(max-width: 1100px) 100vw, 1100px"
            className="object-cover"
          />

          {/* Top-right Illustrative image pill */}
          <span className="absolute top-[16px] right-[16px] bg-[rgba(36,59,115,0.72)] backdrop-blur-sm text-white text-[11px] font-normal leading-[16px] px-3 py-1 rounded-full">
            Illustrative image
          </span>

          {/* Bottom gradient scrim */}
          <div
            className="absolute inset-x-0 bottom-0 h-[120px] pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(36, 59, 115, 0) 0%, rgba(36, 59, 115, 0.42) 100%)",
            }}
          />

          {/* 3 White Floating Pills INSIDE bottom of image */}
          <div className="absolute inset-x-4 bottom-[18px] flex flex-wrap items-center justify-center gap-3 z-10">
            {HERO_BADGES.map((badge) => (
              <div
                key={badge.label}
                className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm border border-[#E6E0FD] rounded-full px-4 py-1.5 text-[12.5px] font-medium leading-[19px] text-[#243B73] shadow-[0px_8px_20px_-8px_rgba(36,59,115,0.28)]"
              >
                <Image
                  src={badge.icon}
                  alt=""
                  width={15}
                  height={15}
                  className="w-[15px] h-[15px] shrink-0"
                />
                <span>{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
