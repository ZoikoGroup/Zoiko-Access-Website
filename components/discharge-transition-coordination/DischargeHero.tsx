import Image from "next/image";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

export default function DischargeHero() {
  return (
    <>
      <section className="relative isolate w-full overflow-hidden bg-white">
        <Image
          src="/discharge-transition-coordination/hero-bg-section.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="pointer-events-none -z-10 object-cover opacity-50"
          aria-hidden="true"
        />

        <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-2">
          {/* Left Column */}
          <div className="flex flex-col justify-center px-6 py-12 sm:px-10 lg:py-16 lg:pl-[61px] lg:pr-14">
            <p
              className={`${fontPoppins} pb-5 text-[12px] font-semibold uppercase leading-[19.8px] tracking-[0.18em] text-[#7657E8]`}
            >
              Hospitals &amp; Clinics / Care Operations
            </p>

            <h1
              className={`${fontPoppins} max-w-[540px] pb-6 text-[38px] font-extrabold leading-[1.08] tracking-[-0.02em] text-[#243B73] sm:text-[50px] lg:text-[60px] lg:leading-[63px]`}
            >
              Clearer handoffs after{" "}
              <span className="text-[#4267D5]">hospital discharge.</span>
            </h1>

            <p
              className={`${fontPoppins} max-w-[540px] pb-7 text-[16px] font-normal leading-[1.65] text-[#5B6678] lg:text-[17px] lg:leading-[28.05px]`}
            >
              Explore how authorized care organizations can coordinate a
              transition, distinguish receipt from acceptance, and establish the
              next responsible owner. Clinical decisions remain with the
              responsible professionals. This page explains the approach; it does
              not authorize discharge, arrange care or track a patient.
            </p>

            <div className="flex flex-wrap items-center gap-4 lg:gap-[22px]">
              <SmoothHashLink
                href="#readiness"
                className={`${fontPoppins} inline-flex items-center justify-center rounded-[6px] border-[1.6px] border-[#243B73] bg-white px-6 py-4 text-[14px] font-semibold leading-[14px] text-[#243B73] transition-colors hover:bg-[#F4F6FB]`}
              >
                Review institutional readiness
              </SmoothHashLink>
              <SmoothHashLink
                href="#stages"
                className={`${fontPoppins} inline-flex items-center justify-center gap-2 rounded-[6px] border-[1.6px] border-transparent bg-[#243B73] px-6 py-4 text-[14px] font-semibold leading-[14px] text-white transition-opacity hover:opacity-90`}
              >
                <span>Explore the handoff process</span>
                <Image
                  src="/discharge-transition-coordination/icon-hero-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
              </SmoothHashLink>
            </div>
          </div>

          {/* Right Column */}
          <div className="relative min-h-[380px] w-full overflow-hidden bg-[linear-gradient(135deg,#C9D6F7_0%,#DCD3FC_100%)] lg:min-h-[672px] lg:rounded-bl-[120px]">
            <Image
              src="/discharge-transition-coordination/hero-handoff-meeting.webp"
              alt="Care staff in a handoff meeting"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />

            <div className="absolute inset-x-4 bottom-4 z-10 flex items-center gap-3.5 rounded-[14px] bg-white/95 px-5 py-4 shadow-[0_20px_40px_rgba(0,0,0,0.18)] backdrop-blur-sm sm:inset-x-8 sm:bottom-8">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#7657E8]">
                <Image
                  src="/discharge-transition-coordination/icon-hero-notice.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
              </div>
              <p
                className={`${fontPoppins} text-[14px] font-medium leading-[22px] text-[#243B73] sm:text-[14.5px] sm:leading-[23.92px]`}
              >
                A handoff notice is not proof that another service has accepted
                care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Notice Bar */}
      <div className="w-full bg-[#243B73]">
        <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-6 py-4">
          <Image
            src="/discharge-transition-coordination/icon-emergency-alert.svg"
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
            className="shrink-0"
          />
          <p
            className={`${fontPoppins} text-[13.5px] font-normal leading-[22px] text-[#DCE3FA] sm:text-[14px] sm:leading-[23.1px]`}
          >
            For questions about your own discharge or treatment, use your
            responsible healthcare team&apos;s approved channels. For
            emergencies, use local emergency services.
          </p>
        </div>
      </div>
    </>
  );
}
