import Image from "next/image";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

const JUMP_LINKS = [
  { label: "Operating model", href: "#operating-model" },
  { label: "Governance", href: "#governance" },
  { label: "Program status", href: "#program-status" },
  { label: "Evidence", href: "#evidence" },
] as const;

const BOUNDARY_STRIP = [
  {
    icon: "/government-public-health/icon-strip-1.svg",
    text: "Clinical decisions stay with clinicians",
  },
  {
    icon: "/government-public-health/icon-strip-2.svg",
    text: "Information is Unknown without approved evidence",
  },
  {
    icon: "/government-public-health/icon-strip-3.svg",
    text: "No enrollment, records or reporting here",
  },
] as const;

export default function HeroSection() {
  return (
    <div className={`w-full ${fontPoppins}`}>
      <section className="relative overflow-hidden bg-[linear-gradient(120deg,#1B2A55_0%,#3B3398_100%)] text-white">
        {/* Background architectural image + overlays */}
        <Image
          src="/government-public-health/hero-backdrop.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_80%_30%,rgba(118,87,232,0.55)_0%,rgba(118,87,232,0)_60%),linear-gradient(90deg,rgba(27,42,85,0.95)_0%,rgba(27,42,85,0.75)_45%,rgba(27,42,85,0.35)_100%)]"
        />

        <div className="relative mx-auto max-w-[1440px] px-5 pt-11 pb-8 sm:px-8 lg:px-[50px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,658px)_minmax(0,1fr)] lg:gap-14">
            {/* Left content */}
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-white/12">
                  <Image
                    src="/government-public-health/icon-hero-eyebrow.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="h-[17px] w-[17px]"
                  />
                </span>
                <span className="text-[12px] font-semibold uppercase leading-[19.8px] tracking-[0.16em] text-[#C9D4FF]">
                  Organizations / Public systems
                </span>
              </div>

              <h1 className="mt-5 text-[42px] font-extrabold leading-[1.02] tracking-[-0.02em] sm:text-[58px] xl:text-[72px] xl:leading-[73.44px]">
                <span className="block text-white">Government &amp;</span>
                <span className="block bg-[linear-gradient(90deg,#9DB3F5_0%,#C7B8FF_100%)] bg-clip-text text-transparent">
                  public health
                </span>
              </h1>

              <p className="mt-5 max-w-[620px] text-[16px] leading-[1.65] text-[#DCE3FA] sm:text-[17.5px] sm:leading-[28.88px]">
                Explore how public bodies can evaluate healthcare access and
                coordination programs within an approved mandate, defined data
                authority and accountable clinical partnerships.
              </p>

              {/* Notice bar */}
              <div className="mt-5 flex max-w-[620px] items-start gap-3 rounded-[12px] border border-white/15 border-l-4 border-l-[#F3C76B] bg-white/8 px-4 py-3.5 backdrop-blur-[6px]">
                <Image
                  src="/government-public-health/icon-hero-notice.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="mt-0.5 h-5 w-5 shrink-0"
                />
                <p className="text-[13.5px] leading-[22.27px] text-[#E6EAFB]">
                  <span className="font-bold text-white">
                    Educational overview.{" "}
                  </span>
                  It does not provide government access to records, determine
                  resident eligibility, enroll participants or activate a
                  program.
                </p>
              </div>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <SmoothHashLink
                  href="#operating-model"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-[14px] font-semibold leading-none text-[#243B73] transition-colors hover:bg-[#EDF2FD]"
                >
                  <span>Explore the operating model</span>
                  <Image
                    src="/government-public-health/icon-hero-arrow.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </SmoothHashLink>

                <SmoothHashLink
                  href="#governance"
                  className="inline-flex items-center rounded-full border border-white/50 bg-white/8 px-6 py-4 text-[14px] font-semibold leading-none text-white transition-colors hover:bg-white/16"
                >
                  Review governance
                </SmoothHashLink>
              </div>
            </div>

            {/* Right visual collage */}
            <div className="relative mx-auto w-full max-w-[626px] lg:h-[540px]">
              {/* Desktop arch collage matching Figma */}
              <div className="relative hidden h-[540px] w-full sm:block">
                <div
                  aria-hidden="true"
                  className="absolute left-[268px] top-[402px] h-[170px] w-[170px] rounded-full border-[1.6px] border-dashed border-[#C7B8FF]/60"
                />

                {/* Left tall arch */}
                <div className="absolute left-[21px] top-0 h-[475px] w-[325px] overflow-hidden rounded-t-[999px] rounded-b-[28px] border-[5.6px] border-white/15 bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
                  <Image
                    src="/government-public-health/hero-arch-main.webp"
                    alt="Public-sector and healthcare professionals discussing a program plan"
                    fill
                    priority
                    sizes="325px"
                    className="object-cover"
                  />
                </div>

                {/* Right arch */}
                <div className="absolute right-0 top-[97px] h-[335px] w-[250px] overflow-hidden rounded-t-[999px] rounded-b-[28px] border-[5.6px] border-white/15 bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_30px_60px_rgba(0,0,0,0.35)]">
                  <Image
                    src="/government-public-health/hero-arch-secondary.webp"
                    alt="Public health stakeholders in discussion"
                    fill
                    sizes="250px"
                    className="object-cover"
                  />
                </div>

                {/* Pill 1 */}
                <div className="absolute right-0 top-[22px] inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
                  <Image
                    src="/government-public-health/icon-badge-mandate.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="h-[15px] w-[15px]"
                  />
                  <span className="text-[12.5px] font-semibold leading-[20.63px] text-[#243B73]">
                    Mandate first
                  </span>
                </div>

                {/* Pill 2 */}
                <div className="absolute bottom-[162px] right-0 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.25)]">
                  <Image
                    src="/government-public-health/icon-badge-norecord.svg"
                    alt=""
                    width={15}
                    height={15}
                    className="h-[15px] w-[15px]"
                  />
                  <span className="text-[12.5px] font-semibold leading-[20.63px] text-[#243B73]">
                    No record access
                  </span>
                </div>

                {/* Floating card: BEFORE ANY EXCHANGE */}
                <div className="absolute bottom-[18px] left-0 w-[438px] rounded-[20px] bg-white/96 p-[18px] text-[#243B73] shadow-[0_30px_60px_rgba(0,0,0,0.3)]">
                  <p className="text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.14em] text-[#7657E8]">
                    BEFORE ANY EXCHANGE
                  </p>
                  <div className="mt-2.5 divide-y divide-[#E3E8F1]">
                    {[
                      {
                        num: "1",
                        title: "Defined purpose",
                        body: "Identify the population and reason for the program.",
                      },
                      {
                        num: "2",
                        title: "Validated authority",
                        body: "Establish the applicable powers and permitted data use.",
                      },
                      {
                        num: "3",
                        title: "Approved participation",
                        body: "Obtain required agreements and decisions before any exchange.",
                      },
                    ].map((step) => (
                      <div
                        key={step.num}
                        className="grid grid-cols-[32px_minmax(0,1fr)] items-start gap-2.5 py-2.5 first:pt-1.5 last:pb-0.5"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#EEEAFE] text-[12px] font-bold text-[#7657E8]">
                          {step.num}
                        </span>
                        <div>
                          <p className="text-[13.5px] font-bold leading-[22.27px] text-[#243B73]">
                            {step.title}
                          </p>
                          <p className="text-[12.5px] leading-[20.63px] text-[#5B6678]">
                            {step.body}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile card */}
              <div className="space-y-4 sm:hidden">
                <div className="relative h-[260px] w-full overflow-hidden rounded-t-[160px] rounded-b-[24px] border-4 border-white/15 shadow-lg">
                  <Image
                    src="/government-public-health/hero-arch-main.webp"
                    alt="Public-sector and healthcare professionals discussing a program plan"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>

                <div className="rounded-[20px] bg-white p-4 text-[#243B73] shadow-lg">
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#7657E8]">
                    BEFORE ANY EXCHANGE
                  </p>
                  <div className="mt-2 divide-y divide-[#E3E8F1]">
                    {[
                      {
                        num: "1",
                        title: "Defined purpose",
                        body: "Identify the population and reason for the program.",
                      },
                      {
                        num: "2",
                        title: "Validated authority",
                        body: "Establish the applicable powers and permitted data use.",
                      },
                      {
                        num: "3",
                        title: "Approved participation",
                        body: "Obtain required agreements and decisions before any exchange.",
                      },
                    ].map((step) => (
                      <div key={step.num} className="flex gap-2.5 py-2">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#EEEAFE] text-[12px] font-bold text-[#7657E8]">
                          {step.num}
                        </span>
                        <div>
                          <p className="text-[13px] font-bold text-[#243B73]">
                            {step.title}
                          </p>
                          <p className="text-[12px] text-[#5B6678]">
                            {step.body}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Jump to row */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-5">
            <span className="pr-2 text-[12px] font-semibold uppercase leading-[19.8px] tracking-[0.12em] text-[#9DABD6]">
              Jump to
            </span>
            {JUMP_LINKS.map((item) => (
              <SmoothHashLink
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/25 bg-white/6 px-4 py-2 text-[13.5px] font-medium leading-[22.27px] text-white transition-colors hover:bg-white/15"
              >
                {item.label}
              </SmoothHashLink>
            ))}
          </div>
        </div>
      </section>

      {/* 3-column boundary strip */}
      <div className="border-b border-[#E3E8F1] bg-[#F6F9FC]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[#E3E8F1] md:grid-cols-3 md:divide-x md:divide-y-0">
          {BOUNDARY_STRIP.map((item) => (
            <div
              key={item.text}
              className="flex items-center gap-3 px-6 py-5 lg:px-[50px]"
            >
              <Image
                src={item.icon}
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <span className="text-[14px] font-medium leading-[23.1px] text-[#243B73]">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
