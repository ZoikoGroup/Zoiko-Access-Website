import Image from "next/image";
import {
  BlueprintCorners,
  HERO_GRADIENT_TEXT,
  IgArrow,
  SectionCodeBadge,
} from "./shared";

export default function GuidanceHero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#CFDAF5] bg-[#1E1D64]">
      <Image
        src="/implementation-guidance/ig-hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center pointer-events-none"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px] pt-[56px] lg:pt-[68px] pb-[70px] lg:pb-[84px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-[48px] lg:gap-[60px] items-center">
          <div>
            <SectionCodeBadge code="IG" label="Implementation guide" dark />

            <h1 className="mt-[20px] font-[family-name:var(--font-poppins)] text-[42px] sm:text-[54px] xl:text-[66px] font-bold leading-[1.02] tracking-[-0.045em] text-white">
              Healthcare
              <br />
              integration
              <br />
              <span style={HERO_GRADIENT_TEXT}>
                implementation
                <br />
                guidance
              </span>
            </h1>

            <p className="mt-[24px] max-w-[620px] text-[16.5px] lg:text-[18.5px] leading-[29.6px] text-white/95">
              Understand the decisions, responsibilities and evidence needed to
              <br className="hidden lg:block" /> assess, design, validate and
              operate a governed healthcare
              <br className="hidden lg:block" /> connection. Each actual
              integration requires approved scope,
              <br className="hidden lg:block" /> authority, technical readiness
              and a separate release decision.
            </p>

            <div className="relative mt-[24px] max-w-[620px] rounded-[14px] border border-[#CFDAF5] bg-white px-[18px] py-[16px]">
              <BlueprintCorners />
              <div className="flex items-start gap-[14px]">
                <Image
                  src="/implementation-guidance/icons/hero-warn.svg"
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="mt-[2px] h-[22px] w-[22px] shrink-0"
                />
                <p className="text-[14.5px] leading-[23.2px] text-[#44506B]">
                  <strong className="font-bold text-[#0E1A3D]">
                    Informational only.
                  </strong>{" "}
                  This guide does not provide project approval, a live API,
                  <br className="hidden sm:block" /> test credentials, clinical
                  records or a guaranteed implementation schedule.
                </p>
              </div>
            </div>

            <div className="mt-[28px] flex flex-wrap items-center gap-[14px]">
              <a
                href="#assessment"
                className="inline-flex h-[52px] items-center gap-[10px] rounded-[10px] border-[1.6px] border-[#1D4ED8] bg-[#1D4ED8] px-[22px] text-[15px] font-semibold text-white shadow-[6px_6px_0px_0px_rgba(11,42,111,1)] transition-transform hover:-translate-y-[1px]"
              >
                <span>Review the requirements</span>
                <IgArrow />
              </a>
              <a
                href="#readiness"
                className="inline-flex h-[52px] items-center rounded-[10px] border-[1.6px] border-[#1D4ED8] bg-white px-[22px] text-[15px] font-semibold text-[#1D4ED8] transition-transform hover:-translate-y-[1px]"
              >
                Readiness checklist
              </a>
            </div>

            <p className="mt-[18px] font-[family-name:var(--font-jetbrains-mono)] text-[12.5px] font-medium text-[#A3B1CF]">
              <span className="mr-[6px]">■</span>
              <span className="text-white">
                Status: informational guidance · review owner and date not
                verified
              </span>
            </p>
          </div>

          {/* Right Annotated Blueprint Frame */}
          <div className="relative mx-auto w-full max-w-[674px] pt-[34px] pb-[54px] pr-[34px] pl-[16px]">
            <div className="absolute left-[54px] right-[68px] top-[8px] border-b-[0.8px] border-[#1D4ED8] pb-[4px] text-center">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-[#1D4ED8]">
                scope · authority · readiness
              </span>
              <span className="absolute left-0 top-[13.4px] h-[11px] w-[1.5px] bg-[#1D4ED8]" />
              <span className="absolute right-0 top-[12.6px] h-[11px] w-[1.5px] bg-[#1D4ED8]" />
            </div>

            <div className="pointer-events-none absolute left-[33px] top-[35px] h-[455px] w-[55px] border-r-[0.8px] border-[#1D4ED8]" />

            <div
              className="relative h-[300px] sm:h-[400px] lg:h-[455.4px] w-full overflow-hidden rounded-[10px] border-[1.6px] border-[#1D4ED8]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(29, 78, 216, 1) 0%, rgba(11, 42, 111, 1) 100%)",
              }}
            >
              <Image
                src="/implementation-guidance/ig-hero-fig.webp"
                alt="Conceptual plan review illustration"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 624px"
                className="object-cover"
              />
            </div>

            <div className="absolute left-[20px] top-[152px] z-10 inline-flex items-center gap-[8px] rounded-[8px] border-[0.8px] border-[#1D4ED8] bg-white px-[12px] py-[8px] shadow-[4px_4px_0px_0px_rgba(29,78,216,0.18)]">
              <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#F06A35] font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-white">
                1
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#0E1A3D]">
                assess
              </span>
            </div>

            <div className="absolute right-[10px] top-[283px] z-10 inline-flex items-center gap-[8px] rounded-[8px] border-[0.8px] border-[#1D4ED8] bg-white px-[12px] py-[8px] shadow-[4px_4px_0px_0px_rgba(29,78,216,0.18)]">
              <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#F06A35] font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-white">
                2
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#0E1A3D]">
                validate
              </span>
            </div>

            <div className="absolute left-[192px] top-[490px] z-10 inline-flex items-center gap-[8px] rounded-[8px] border-[0.8px] border-[#1D4ED8] bg-white px-[12px] py-[8px] shadow-[4px_4px_0px_0px_rgba(29,78,216,0.18)]">
              <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#F06A35] font-[family-name:var(--font-jetbrains-mono)] text-[11px] font-semibold text-white">
                3
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[12px] font-semibold text-[#0E1A3D]">
                release gate
              </span>
            </div>

            <p className="absolute left-[54px] top-[532px] font-[family-name:var(--font-jetbrains-mono)] text-[11.5px] font-medium text-white">
              fig. 1 — conceptual plan review; no live dashboard
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
