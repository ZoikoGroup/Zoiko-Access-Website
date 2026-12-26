import Image from "next/image";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

const KEY_SECTIONS = [
  { label: "Claim tiers", number: "01", href: "#claims" },
  { label: "Architecture", number: "02", href: "#architecture" },
  { label: "Readiness", number: "07", href: "#readiness" },
  { label: "Adoption phases", number: "08", href: "#phases" },
] as const;

export default function HeroSection() {
  return (
    <section
      className={`relative w-full overflow-hidden bg-[linear-gradient(180deg,#F4F7FF_0%,#FFFFFF_85%)] ${fontPoppins}`}
    >
      {/* Subtle blueprint + contour backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(66, 103, 213, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(66, 103, 213, 0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "url('/technology-adoption/hero-bg-grid.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-10 pb-14 sm:px-8 lg:px-[50px] lg:pt-12 lg:pb-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,630px)_minmax(0,1fr)]">
          {/* Left column */}
          <div>
            <div className="inline-flex items-center gap-3 border border-[#243B73] bg-white/80 px-3 py-1.5">
              <span className="h-2 w-2 shrink-0 bg-[#7657E8]" aria-hidden="true" />
              <span className="text-[11.5px] font-semibold uppercase leading-[19.8px] tracking-[0.14em] text-[#243B73] sm:text-[12px]">
                Hospitals &amp; Clinics / Technology &amp; Adoption
              </span>
            </div>

            <h1 className="mt-5 text-[42px] font-extrabold leading-[1.03] tracking-[-0.02em] text-[#243B73] sm:text-[56px] xl:text-[70px] xl:leading-[72.1px]">
              Technology designed around{" "}
              <span className="text-[#7657E8]">institutional authority.</span>
            </h1>

            <p className="mt-5 max-w-[600px] text-[16px] leading-[1.65] text-[#5B6678] sm:text-[17px] sm:leading-[28.05px]">
              Explore how permissioned coordination is intended to work
              alongside source systems, and what your organization should
              evaluate before considering adoption. Clinical records, scheduling
              and clinical decisions remain with the responsible sources.
            </p>

            {/* Two callout strips */}
            <div className="mt-6 max-w-[600px] space-y-2.5">
              <div className="flex items-start gap-3 border border-[#E3E8F1] border-l-4 border-l-[#4267D5] bg-white px-3.5 py-3">
                <Image
                  src="/technology-adoption/icon-notice-info.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="mt-0.5 h-[17px] w-[17px] shrink-0"
                />
                <p className="text-[13.5px] leading-[1.65] text-[#273444] sm:text-[14px]">
                  No live EHR connection is verified for public listing on this
                  page. Specific connections require approved scope and
                  evidence.
                </p>
              </div>

              <div className="flex items-start gap-3 border border-[#E3E8F1] border-l-4 border-l-[#E3A23A] bg-white px-3.5 py-3">
                <Image
                  src="/technology-adoption/icon-notice-warning.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="mt-0.5 h-[17px] w-[17px] shrink-0"
                />
                <p className="text-[13.5px] leading-[1.65] text-[#273444] sm:text-[14px]">
                  Educational overview. Enterprise onboarding is not open
                  through this page.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <SmoothHashLink
                href="#architecture"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#4267D5] px-6 py-4 text-[14px] font-semibold leading-none text-white shadow-[6px_6px_0_0_#C7B8FF] transition-colors hover:bg-[#3556BA]"
              >
                <span>Explore the integration model</span>
                <Image
                  src="/technology-adoption/icon-btn-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0"
                />
              </SmoothHashLink>

              <SmoothHashLink
                href="#readiness"
                className="inline-flex items-center rounded-[4px] border border-[#243B73] bg-white px-6 py-4 text-[14px] font-semibold leading-none text-[#243B73] transition-colors hover:bg-[#F5F7FC]"
              >
                Review institutional readiness
              </SmoothHashLink>
            </div>
          </div>

          {/* Right column: Circular visual collage */}
          <div className="relative mx-auto flex w-full max-w-[660px] flex-col items-center lg:h-[600px]">
            {/* Desktop orbital collage matching Figma */}
            <div className="relative hidden h-[600px] w-full max-w-[660px] sm:block">
              {/* Dashed orbit ring */}
              <div
                aria-hidden="true"
                className="absolute left-[40px] -top-[10px] h-[520px] w-[520px] rounded-full border border-dashed border-[#CFC4FB]"
              />

              {/* Center large circle */}
              <div className="absolute left-[92px] top-[40px] h-[400px] w-[400px] overflow-hidden rounded-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_40px_80px_rgba(36,59,115,0.2),0_0_0_14px_#FFFFFF,0_0_0_15px_#CFC4FB]">
                <Image
                  src="/technology-adoption/hero-main-review.webp"
                  alt="Institutional team reviewing a technology plan"
                  fill
                  priority
                  sizes="400px"
                  className="object-cover"
                />
              </div>

              {/* Top-right secondary circle */}
              <div className="absolute right-0 top-0 h-[200px] w-[200px] overflow-hidden rounded-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_20px_40px_rgba(36,59,115,0.15),0_0_0_10px_#FFFFFF,0_0_0_11px_#C8D3F2]">
                <Image
                  src="/technology-adoption/circle-architecture.webp"
                  alt="Architecture collaboration"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>

              {/* Bottom-left secondary circle */}
              <div className="absolute bottom-[30px] left-0 h-[170px] w-[170px] overflow-hidden rounded-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_20px_40px_rgba(36,59,115,0.15),0_0_0_10px_#FFFFFF,0_0_0_11px_#C8D3F2]">
                <Image
                  src="/technology-adoption/hero-sub-clinicians.webp"
                  alt="Clinician communication"
                  fill
                  sizes="170px"
                  className="object-cover"
                />
              </div>

              {/* Floating badge 1: No live connection */}
              <div className="absolute -left-2 top-[110px] w-[184px] border border-[#243B73] bg-white px-3.5 py-2.5 shadow-[5px_5px_0_0_#DCD3FC]">
                <span
                  aria-hidden="true"
                  className="absolute -right-[52px] top-[31px] hidden w-[52px] border-t border-dashed border-[#243B73] lg:block"
                />
                <p className="text-[13px] font-bold leading-[21.45px] text-[#243B73]">
                  No live connection
                </p>
                <p className="text-[12.5px] leading-[20.63px] text-[#273444]">
                  Verified for public listing
                </p>
              </div>

              {/* Floating badge 2: Source of record */}
              <div className="absolute right-0 top-[250px] w-[220px] border border-[#243B73] bg-white px-3.5 py-2.5 shadow-[5px_5px_0_0_#DCD3FC]">
                <span
                  aria-hidden="true"
                  className="absolute -left-[60px] top-[42px] hidden w-[60px] border-t border-dashed border-[#243B73] lg:block"
                />
                <p className="text-[13px] font-bold leading-[21.45px] text-[#243B73]">
                  Source of record
                </p>
                <p className="text-[12.5px] leading-[20.63px] text-[#273444]">
                  Stays with the responsible system
                </p>
              </div>

              {/* Floating badge 3: Clinical decisions */}
              <div className="absolute bottom-[18px] left-[210px] w-[198px] border border-[#243B73] bg-white px-3.5 py-2.5 shadow-[5px_5px_0_0_#DCD3FC]">
                <span
                  aria-hidden="true"
                  className="absolute -top-[46px] left-[96px] h-[46px] border-l border-dashed border-[#243B73]"
                />
                <p className="text-[13px] font-bold leading-[21.45px] text-[#243B73]">
                  Clinical decisions
                </p>
                <p className="text-[12.5px] leading-[20.63px] text-[#273444]">
                  Remain with professionals
                </p>
              </div>
            </div>

            {/* Mobile simplified photo + 3 cards */}
            <div className="w-full space-y-4 sm:hidden">
              <div className="relative mx-auto h-[240px] w-[240px] overflow-hidden rounded-full bg-[linear-gradient(160deg,#C9D6F7_0%,#DCD3FC_100%)] shadow-[0_24px_50px_rgba(36,59,115,0.18),0_0_0_10px_#FFFFFF,0_0_0_11px_#CFC4FB]">
                <Image
                  src="/technology-adoption/hero-main-review.webp"
                  alt="Institutional team reviewing a technology plan"
                  fill
                  priority
                  sizes="240px"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {[
                  {
                    title: "No live connection",
                    sub: "Verified for public listing",
                  },
                  {
                    title: "Source of record",
                    sub: "Stays with the responsible system",
                  },
                  {
                    title: "Clinical decisions",
                    sub: "Remain with professionals",
                  },
                ].map((badge) => (
                  <div
                    key={badge.title}
                    className="border border-[#243B73] bg-white px-3.5 py-2.5 shadow-[4px_4px_0_0_#DCD3FC]"
                  >
                    <p className="text-[13px] font-bold text-[#243B73]">
                      {badge.title}
                    </p>
                    <p className="text-[12.5px] text-[#273444]">{badge.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom key sections strip */}
      <nav
        aria-label="Key sections"
        className="relative w-full border-y border-[#243B73] bg-[#243B73]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4">
          {KEY_SECTIONS.map((item) => (
            <SmoothHashLink
              key={item.href}
              href={item.href}
              className="flex items-center justify-between border-r border-white/15 px-6 py-4 text-white transition-colors last:border-r-0 hover:bg-white/10 lg:px-[50px]"
            >
              <span className="text-[14px] font-medium leading-[23.1px]">
                {item.label}
              </span>
              <span className="text-[11px] font-medium tracking-[0.1em] text-[#A9B6E6]">
                {item.number}
              </span>
            </SmoothHashLink>
          ))}
        </div>
      </nav>
    </section>
  );
}
