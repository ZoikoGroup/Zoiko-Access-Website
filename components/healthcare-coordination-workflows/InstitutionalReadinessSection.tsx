"use client";

import Image from "next/image";
import Link from "next/link";
import { READINESS_QUESTIONS } from "./data";

export default function InstitutionalReadinessSection() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <section
      id="institutional-readiness"
      className="w-full py-[72px] md:py-[88px]"
      style={{
        background:
          "linear-gradient(100deg, rgba(247, 248, 253, 1) 0%, rgba(241, 238, 254, 1) 55%, rgba(227, 219, 253, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1320px] px-6">
        {/* Heading sits above the 2-column grid so sidebar aligns with checklist */}
        <div className="max-w-[640px] mb-8">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
            <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
              Institutional readiness
            </span>
          </div>
          <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
            Assess your organization&apos;s
            <br />
            workflow needs.
          </h2>
          <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] xl:whitespace-nowrap">
            Review these questions with the teams responsible for the workflow.
            This is not a
            <br className="hidden lg:inline" /> score, approval, intake or
            contract.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Checklist (empty rounded checkboxes matching Figma) */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {READINESS_QUESTIONS.map((item) => (
              <label
                key={item.question}
                className="bg-white border border-[#E3E8F1] rounded-[12px] p-[18px] flex items-start gap-3.5 shadow-[0px_4px_14px_-10px_rgba(36,59,115,0.1)] cursor-pointer hover:border-[#C8D3F2] transition-colors"
              >
                <input
                  type="checkbox"
                  className="mt-[3px] w-[18px] h-[18px] rounded-[5px] border-[1.5px] border-[#C8D3F2] accent-[#4267D5] shrink-0 cursor-pointer"
                />
                <div className="flex flex-col">
                  <div className="text-[14.5px] font-semibold leading-[23.2px] text-[#243B73]">
                    {item.question}
                  </div>
                  <div className="text-[12.5px] font-normal leading-[22px] text-[#5B6678] mt-0.5">
                    {item.reviewWith}
                  </div>
                </div>
              </label>
            ))}
          </div>

          {/* Right Gradient Sidebar Card (auto-width buttons + printer icon) */}
          <div className="lg:col-span-5 flex">
            <div
              className="rounded-[20px] p-[32px] text-white flex flex-col justify-center w-full shadow-[0px_18px_40px_-16px_rgba(66,103,213,0.45)]"
              style={{
                background:
                  "linear-gradient(160deg, rgba(66, 103, 213, 1) 0%, rgba(91, 79, 224, 1) 100%)",
              }}
            >
              <span className="w-[46px] h-[46px] rounded-[12px] bg-white/15 flex items-center justify-center mb-5">
                <Image
                  src="/healthcare-coordination-workflows/icons/readiness-icon.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] brightness-0 invert"
                />
              </span>
              <h3 className="text-[22px] font-bold leading-[30px] tracking-[-0.02em] text-white mb-3">
                Continue reviewing workflow
                <br className="hidden lg:inline" /> requirements
              </h3>
              <p className="text-[14.5px] font-normal leading-[23.2px] text-[#DFE5FB] mb-7 xl:whitespace-nowrap">
                Use the checklist with your teams. Verified
                <br className="hidden lg:inline" /> institutional inquiry
                guidance is linked only
                <br className="hidden lg:inline" /> where it has been
                independently confirmed; an
                <br className="hidden lg:inline" /> inquiry is not approval or
                contracting.
              </p>

              <div className="flex flex-col items-start gap-3">
                <Link
                  href="/clinical-partnerships-contact"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#F5F7FF] transition-colors text-[#4267D5] text-[14px] font-semibold leading-[14px] px-[22px] py-[14px] rounded-[8px]"
                >
                  Read inquiry guidance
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
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors border border-white/25 text-white text-[14px] font-semibold leading-[14px] px-[22px] py-[13px] rounded-[8px] cursor-pointer"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="w-[15px] h-[15px] shrink-0"
                  >
                    <path
                      d="M4.5 6V2.5h7V6M4.5 11.5H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1h-1.5M4.5 9.5h7v4h-7v-4Z"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Print checklist
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
