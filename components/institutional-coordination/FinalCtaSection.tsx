import Link from "next/link";

export default function FinalCtaSection() {
  return (
    <section className="w-full bg-white py-[64px] md:py-[80px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div
          className="rounded-[22px] p-8 md:p-[48px] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-[0px_18px_40px_-18px_rgba(66,103,213,0.45)]"
          style={{
            background:
              "linear-gradient(100deg, rgba(66, 103, 213, 1) 0%, rgba(90, 87, 227, 1) 60%, rgba(118, 87, 232, 1) 100%)",
          }}
        >
          <div className="max-w-[600px]">
            <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-white mb-2.5">
              Start with a clear coordination
              <br className="hidden sm:inline" /> model.
            </h2>
            <p className="text-[15px] font-normal leading-[24px] text-[#E1E6FB] xl:whitespace-nowrap">
              Learn how handoffs, source accountability and local approvals
              shape a
              <br className="hidden lg:inline" /> possible institutional
              pathway.
            </p>
          </div>
          {/* Stacked buttons matching Figma */}
          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <Link
              href="#institutional-evaluation"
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
              href="/healthcare-coordination-workflows"
              className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 transition-colors border border-white/30 text-white text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px]"
            >
              Return to workflow examples
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
