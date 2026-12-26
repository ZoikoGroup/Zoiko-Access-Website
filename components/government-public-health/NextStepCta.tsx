import Image from "next/image";
import Link from "next/link";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

export default function NextStepCta() {
  return (
    <section className={`bg-white py-12 lg:py-16 ${fontPoppins}`}>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="relative overflow-hidden rounded-[36px] bg-[linear-gradient(120deg,#1B2A55_0%,#3B3398_100%)] p-8 sm:p-12 lg:p-[60px]">
          <Image
            src="/government-public-health/card-public-health.webp"
            alt=""
            fill
            sizes="1340px"
            className="object-cover opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,42,85,0.95)_0%,rgba(39,45,110,0.75)_50%,rgba(47,48,128,0.65)_75%,rgba(59,51,152,0.55)_100%)]"
          />

          <div className="relative z-10 max-w-[640px]">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex rounded-[8px] bg-[#7657E8] px-2.5 py-0.5 text-[12px] font-black uppercase leading-[19.8px] tracking-[0.04em] text-white">
                A17
              </span>
              <span className="text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.14em] text-[#C7B8FF]">
                Next step
              </span>
            </div>

            <h2 className="mt-3.5 text-[32px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[42px] lg:text-[48px] lg:leading-[52.8px]">
              Explore governed public programs.
            </h2>

            <p className="mt-3.5 text-[15.5px] leading-[27.23px] text-[#D5DCF5] sm:text-[16.5px]">
              Assess the responsibilities, evidence and decisions that would be
              needed before a program can operate. Start with the program
              implementation overview.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/organizations-program-implementation"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-[14px] font-semibold leading-none text-[#243B73] transition-colors hover:bg-[#EDF2FD]"
              >
                <span>Explore program implementation</span>
                <Image
                  src="/government-public-health/icon-cta-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4"
                />
              </Link>

              <SmoothHashLink
                href="#governance"
                className="inline-flex items-center rounded-full border border-white/50 bg-white/8 px-6 py-4 text-[14px] font-semibold leading-none text-white transition-colors hover:bg-white/16"
              >
                Review governance again
              </SmoothHashLink>
            </div>

            <p className="mt-6 text-[12.5px] leading-[20.63px] text-[#A9B6E6]">
              A business discussion link appears only when a separately
              verified, staffed route is published. No form, email or booking
              here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
