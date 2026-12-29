import Image from "next/image";
import { ApiArrow, EyebrowPill, HERO_OVERVIEW_GRADIENT } from "./shared";

export default function ApiOverview() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle at 15% 10%, rgba(15, 163, 127, 0.14) 0%, rgba(15, 163, 127, 0) 60%), radial-gradient(circle at 90% 0%, rgba(67, 56, 202, 0.14) 0%, rgba(67, 56, 202, 0) 60%), linear-gradient(180deg, rgba(247, 251, 255, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="relative w-full">
        <Image
          src="/healthcare-api-interoperability-principles/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px] pt-[36px]">
          <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
            <EyebrowPill label="Partners & Developers" />

            <h1 className="mt-[18px] font-[family-name:var(--font-poppins)] text-[44px] sm:text-[62px] lg:text-[80px] font-bold leading-[1] tracking-[-0.05em] text-[#16213E]">
              API &amp; interoperability
              <br />
              <span style={HERO_OVERVIEW_GRADIENT}>overview</span>
            </h1>

            <p className="mt-[24px] max-w-[780px] text-[16.5px] sm:text-[18.5px] lg:text-[19.5px] leading-[1.6] text-[#3D4766]">
              Understand the principles and governance for connecting healthcare
              systems with Zoiko Access. Actual interfaces depend on approved
              partners, technical readiness, lawful permissions and market
              activation.
            </p>

            <div className="mt-[32px]">
              <a
                href="#principles"
                className="inline-flex h-[56px] items-center gap-[10px] rounded-[18px] px-[28px] text-[15.5px] font-semibold text-white shadow-[0px_16px_36px_0px_rgba(15,163,127,0.35)] transition-transform hover:-translate-y-[1px]"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(94, 15, 163, 1) 0%, rgba(73, 11, 143, 1) 100%)",
                }}
              >
                <span>Explore integration principles</span>
                <ApiArrow />
              </a>
            </div>
          </div>

          <div className="mt-[56px]">
            <div
              className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full overflow-hidden rounded-t-[40px]"
              style={{
                backgroundImage:
                  "linear-gradient(150deg, rgba(79, 15, 163, 1) 0%, rgba(67, 56, 202, 1) 100%)",
              }}
            >
              <Image
                src="/healthcare-api-interoperability-principles/hero-diagram-bg.webp"
                alt="Connected healthcare systems visual"
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1340px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(22, 33, 62, 0.15) 0%, rgba(22, 33, 62, 0.55) 100%)",
                }}
              />

              <div className="absolute inset-0 hidden sm:block">
                <Image
                  src="/healthcare-api-interoperability-principles/icons/hero-hub-diagram.svg"
                  alt="Hub diagram connecting EHR, Laboratory, Imaging, Pharmacy, Payer, and Scheduling"
                  fill
                  priority
                  unoptimized
                  className="object-contain object-center"
                />
              </div>

              <div className="absolute bottom-[20px] sm:bottom-[36px] left-1/2 z-10 w-[calc(100%-32px)] max-w-[880px] -translate-x-1/2 rounded-[28px] bg-white/[0.88] px-[22px] sm:px-[26px] py-[18px] sm:py-[22px] shadow-[0px_24px_50px_0px_rgba(22,33,62,0.25)] backdrop-blur-[16px]">
                <div className="flex items-start sm:items-center gap-[16px] sm:gap-[18px]">
                  <span className="flex h-[52px] w-[52px] sm:h-[56px] sm:w-[56px] shrink-0 items-center justify-center rounded-[18px] bg-[#F1EFFF]">
                    <Image
                      src="/healthcare-api-interoperability-principles/icons/hero-status.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="h-[22px] w-[22px]"
                    />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-[family-name:var(--font-poppins)] text-[18px] sm:text-[19px] font-semibold leading-[26px] text-[#16213E]">
                      What is available today?
                    </h2>
                    <p className="mt-[2px] text-[13.5px] sm:text-[14.5px] leading-[22px] text-[#4C5672]">
                      Interface availability depends on approved scope, market
                      and release state. No status is shown without verified
                      evidence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
