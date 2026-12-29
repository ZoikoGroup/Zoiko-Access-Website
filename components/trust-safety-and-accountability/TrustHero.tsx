import Image from "next/image";
import Link from "next/link";
import { ArrowIcon, EyebrowLine, TRUST_GRADIENT_TEXT } from "./shared";

const ORBIT_PILLS = [
  {
    icon: "/trust-safety-and-accountability/icons/orb-1.svg",
    label: "Clinical responsibility",
    pos: "left-[33%] -top-[6px]",
  },
  {
    icon: "/trust-safety-and-accountability/icons/orb-2.svg",
    label: "Privacy",
    pos: "right-[-24px] top-[27%]",
  },
  {
    icon: "/trust-safety-and-accountability/icons/orb-3.svg",
    label: "Security",
    pos: "right-[-30px] top-[67%]",
  },
  {
    icon: "/trust-safety-and-accountability/icons/orb-4.svg",
    label: "Transparency",
    pos: "left-[39%] -bottom-[10px]",
  },
  {
    icon: "/trust-safety-and-accountability/icons/orb-5.svg",
    label: "Inclusion",
    pos: "-left-[22px] top-[69%]",
  },
  {
    icon: "/trust-safety-and-accountability/icons/orb-6.svg",
    label: "Local availability",
    pos: "-left-[34px] top-[23%]",
  },
];

export default function TrustHero() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(255, 255, 255, 1) 0%, rgba(185, 176, 245, 1) 100%)",
      }}
    >
      <Image
        src="/trust-safety-and-accountability/ts-hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center pointer-events-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px] pt-[40px] pb-[70px] lg:pb-[90px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] xl:grid-cols-[748px_552px] gap-[48px] lg:gap-[40px] items-center">
          <div>
            <EyebrowLine teal>Company / Trust</EyebrowLine>

            <h1 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[48px] sm:text-[68px] xl:text-[92px] font-bold leading-[0.95] tracking-[-0.055em] text-[#14183A]">
              Trust, safety
              <br />
              <span style={TRUST_GRADIENT_TEXT}>accountability</span>
            </h1>

            <p className="mt-[26px] max-w-[640px] text-[17px] lg:text-[19px] leading-[30.4px] text-[#3C4260]">
              Understand how Zoiko Access is designed to support responsible
              <br className="hidden xl:inline" /> healthcare navigation, who
              remains accountable for care, and how to
              <br className="hidden xl:inline" /> find the right information or
              assistance.
            </p>

            <div className="mt-[20px] max-w-[620px] border-l-[2.4px] border-[#14A889] pl-[16px]">
              <p className="text-[15px] leading-[24px] text-[#4A5068]">
                This page explains principles and available published guidance.
                It does not confirm
                <br className="hidden xl:inline" /> that a healthcare service,
                integration or support channel is operating.
              </p>
            </div>

            <div className="mt-[28px] flex flex-wrap items-center gap-[12px]">
              <a
                href="#principles"
                className="inline-flex h-[52px] items-center gap-[8px] rounded-full bg-[#14183A] px-[26px] text-[15.5px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                Explore trust principles
                <ArrowIcon />
              </a>
              <Link
                href="#help"
                className="inline-flex h-[52px] items-center rounded-full border border-[#14183A] bg-transparent px-[26px] text-[15.5px] font-semibold text-[#14183A] transition-colors hover:bg-[#14183A]/[0.05]"
              >
                Find the right help
              </Link>
            </div>

            <div className="mt-[22px]">
              <div className="inline-flex items-center gap-[10px] rounded-full border border-white bg-white px-[14px] py-[8px] shadow-[0px_6px_18px_0px_rgba(20,24,58,0.06)]">
                <Image
                  src="/trust-safety-and-accountability/icons/hero-clock.svg"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  className="h-[16px] w-[16px] shrink-0"
                />
                <span className="text-[13px] font-medium leading-[18px] text-[#6A7088]">
                  Review details have not been verified.
                </span>
              </div>
            </div>
          </div>

          <div className="relative mx-auto h-[420px] w-[420px] sm:h-[520px] sm:w-[520px] xl:h-[552.5px] xl:w-[552.5px] max-w-full">
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -inset-[45px] rounded-full border border-dashed border-white/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute -inset-[33px] rounded-full border border-white/90"
            />

            <div
              className="absolute left-1/2 top-1/2 h-[290px] w-[290px] sm:h-[360px] sm:w-[360px] xl:h-[375.7px] xl:w-[375.7px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full shadow-[0px_40px_80px_0px_rgba(20,24,58,0.22)]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(118, 87, 232, 1) 0%, rgba(20, 168, 137, 1) 100%)",
              }}
            >
              <Image
                src="/trust-safety-and-accountability/ts-hero-portrait.webp"
                alt="Healthcare navigation trust and safety"
                fill
                priority
                sizes="(max-width: 640px) 290px, 376px"
                className="object-cover"
              />
            </div>

            <div className="hidden sm:flex absolute right-[20px] top-[16px] h-[96px] w-[96px] items-center justify-center rounded-[28px] bg-[#14183A] shadow-[0px_20px_40px_0px_rgba(20,24,58,0.3)] z-10">
              <Image
                src="/trust-safety-and-accountability/icons/hero-shield.svg"
                alt=""
                width={44}
                height={44}
                unoptimized
                className="h-[44px] w-[44px]"
              />
            </div>

            {ORBIT_PILLS.map((pill) => (
              <div
                key={pill.label}
                className={`hidden sm:inline-flex items-center gap-[8px] rounded-full bg-white px-[14px] py-[9px] shadow-[0px_12px_28px_0px_rgba(20,24,58,0.12)] absolute z-20 whitespace-nowrap ${pill.pos}`}
              >
                <Image
                  src={pill.icon}
                  alt=""
                  width={17}
                  height={17}
                  unoptimized
                  className="h-[17px] w-[17px] shrink-0"
                />
                <span className="text-[13px] font-semibold leading-[18px] text-[#14183A]">
                  {pill.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
