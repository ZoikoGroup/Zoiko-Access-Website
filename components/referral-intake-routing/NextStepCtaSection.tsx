import Link from "next/link";

export default function NextStepCtaSection() {
  return (
    <section
      className="w-full py-[80px] md:py-[96px]"
      style={{
        background:
          "radial-gradient(ellipse 65% 85% at 50% 100%, rgba(235, 229, 254, 0.85) 0%, rgba(246, 243, 255, 0.45) 45%, rgba(255, 255, 255, 1) 75%)",
      }}
    >
      <div className="mx-auto max-w-[1000px] px-6 text-center flex flex-col items-center">
        {/* Eyebrow Pill with Dot */}
        <div className="inline-flex items-center gap-2 bg-white border border-[#DDD4FD] rounded-full px-4 py-1.5 mb-6 shadow-[0px_4px_14px_-6px_rgba(118,87,232,0.2)]">
          <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#7657E8] shrink-0" />
          <span className="text-[11.5px] font-semibold leading-[16px] tracking-[0.08em] text-[#7657E8]">
            NEXT STEP
          </span>
        </div>

        <h2 className="text-[32px] sm:text-[42px] md:text-[46px] font-extrabold leading-[1.12] md:leading-[52px] tracking-[-0.025em] text-[#243B73] mb-4 lg:whitespace-nowrap">
          Explore the institutional approach
          <br className="hidden lg:inline" /> to referral coordination.
        </h2>

        <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] max-w-[660px] mb-8">
          Review ownership, permitted exchange, and the requirements for
          trustworthy
          <br className="hidden md:inline" /> intake before evaluating
          participation.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/hospitals-clinics"
            className="inline-flex items-center gap-2 bg-[#4267D5] hover:bg-[#3658be] transition-colors text-white text-[14px] font-semibold leading-[14px] px-[24px] py-[15px] rounded-[8px] whitespace-nowrap shadow-[0px_8px_20px_-6px_rgba(66,103,213,0.45)]"
          >
            Explore Hospitals &amp; Clinics
            <svg
              width="15"
              height="15"
              viewBox="0 0 16 16"
              fill="none"
              className="w-[15px] h-[15px] shrink-0"
            >
              <path
                d="M3.333 8h9.334M8.667 4l4 4-4 4"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
          <Link
            href="#evidence"
            className="inline-flex items-center justify-center bg-white hover:bg-[#F5F7FF] transition-colors border border-[#E3E8F1] text-[#243B73] text-[14px] font-semibold leading-[14px] px-[24px] py-[15px] rounded-[8px] whitespace-nowrap"
          >
            Return to evidence glossary
          </Link>
        </div>
      </div>
    </section>
  );
}
