import Image from "next/image";
import Link from "next/link";

export default function FinalCtaSection() {
  return (
    <section className="w-full bg-white py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-[1320px] px-6 flex flex-col gap-6">
        {/* Main Gradient CTA Banner */}
        <div
          className="rounded-[22px] p-8 md:p-[48px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-[0px_18px_40px_-18px_rgba(66,103,213,0.45)]"
          style={{
            background:
              "linear-gradient(100deg, rgba(66, 103, 213, 1) 0%, rgba(90, 87, 227, 1) 60%, rgba(118, 87, 232, 1) 100%)",
          }}
        >
          <div className="max-w-[600px]">
            <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-white mb-2.5">
              Start with the workflow that fits
              <br className="hidden sm:inline" /> your team.
            </h2>
            <p className="text-[15px] font-normal leading-[24px] text-[#E1E6FB]">
              Continue to local evaluation, or return to the six workflow
              examples.
            </p>
          </div>
          {/* Stacked Buttons (white CTA on top, translucent below) */}
          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <Link
              href="#institutional-readiness"
              className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F7FF] transition-colors text-[#4267D5] text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px]"
            >
              Review institutional evaluation
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                className="w-[15px] h-[15px] shrink-0"
              >
                <path
                  d="M3.333 8h9.334M8.667 4l4 4-4 4"
                  stroke="#4267D5"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link
              href="#workflow-explorer"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 transition-colors border border-white/30 text-white text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px]"
            >
              Return to workflow examples
            </Link>
          </div>
        </div>

        {/* 2 Audience Cards (stacked vertically inside each white card) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-[#E3E8F1] rounded-[16px] p-[28px] flex flex-col gap-3 shadow-[0px_8px_24px_-16px_rgba(36,59,115,0.12)]">
            <h3 className="text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-[#243B73]">
              For hospitals &amp; clinic networks
            </h3>
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#5B6678] flex-1">
              Understand how coordination could work across sites while each
              <br className="hidden lg:inline" /> keeps local control.
            </p>
            <Link
              href="/hospitals-clinics"
              className="inline-flex self-start items-center gap-2 bg-[#4267D5] hover:bg-[#3658be] transition-colors text-white text-[13px] font-semibold leading-[13px] px-[18px] py-[12px] rounded-[8px] mt-1"
            >
              Institutional Coordination
              <Image
                src="/healthcare-coordination-workflows/icons/arrow-right-sm.svg"
                alt=""
                width={14}
                height={14}
                className="w-[14px] h-[14px]"
              />
            </Link>
          </div>

          <div className="bg-white border border-[#E3E8F1] rounded-[16px] p-[28px] flex flex-col gap-3 shadow-[0px_8px_24px_-16px_rgba(36,59,115,0.12)]">
            <h3 className="text-[18px] font-semibold leading-[24.3px] tracking-[-0.02em] text-[#243B73]">
              Looking for care?
            </h3>
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#5B6678] flex-1">
              This page is for organizations. Explore patient information or
              <br className="hidden lg:inline" /> appropriate local services.
            </p>
            <Link
              href="/for-patients"
              className="inline-flex self-start items-center gap-2 bg-white hover:bg-[#F5F7FF] transition-colors border border-[#C8D3F2] text-[#4267D5] text-[13px] font-semibold leading-[13px] px-[18px] py-[12px] rounded-[8px] mt-1"
            >
              Patient information
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                className="w-[14px] h-[14px] shrink-0"
              >
                <path
                  d="M3.333 8h9.334M8.667 4l4 4-4 4"
                  stroke="#4267D5"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
