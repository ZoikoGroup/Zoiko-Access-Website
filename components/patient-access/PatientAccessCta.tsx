import Image from "next/image";
import SmoothHashLink from "@/components/shared/SmoothHashLink";
import { fontPoppins } from "./fonts";

export default function PatientAccessCta() {
  return (
    <section
      className={`overflow-hidden rounded-[32px] bg-[#1A2B57] shadow-[0_24px_56px_rgba(26,43,87,0.18)] ${fontPoppins}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="relative min-h-[240px] bg-[#243B73] lg:min-h-[320px]">
          <Image
            src="/patient-access/cta-scheduling-ownership.webp"
            alt="Healthcare staff reviewing scheduling ownership"
            fill
            sizes="(max-width: 1024px) 100vw, 360px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
          <h2 className="text-[26px] font-bold leading-[1.25] tracking-[-0.02em] text-white sm:text-[30px]">
            Start with scheduling responsibility and readiness.
          </h2>
          <p className="mt-3.5 max-w-[560px] text-[14.5px] leading-[1.65] text-[#CBD6F4]">
            Understand the source schedule, ownership and requirements before
            assessing a possible institutional workflow.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <SmoothHashLink
              href="#readiness"
              className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 text-[13.5px] font-semibold text-[#1A2B57] transition-colors hover:bg-[#EDF2FD]"
            >
              <span>Review institutional readiness</span>
              <Image
                src="/patient-access/icon-cta-arrow.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </SmoothHashLink>

            <SmoothHashLink
              href="#coordination-model"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
            >
              Return to the scheduling journey
            </SmoothHashLink>
          </div>
        </div>
      </div>
    </section>
  );
}
