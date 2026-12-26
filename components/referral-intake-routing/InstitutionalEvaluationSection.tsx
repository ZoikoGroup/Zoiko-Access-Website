"use client";

import Image from "next/image";
import Link from "next/link";
import { EVALUATION_CHECKLIST } from "./data";

export default function InstitutionalEvaluationSection() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <section
      id="readiness"
      className="w-full bg-[#F6F9FC] border-t border-[#CFC4FB]/50 py-[56px] md:py-[68px]"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[490px_1fr] gap-10 lg:gap-[56px] items-start">
          {/* Left Column: Header + Subtitle + Landscape Photo */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R13 · INSTITUTIONAL EVALUATION
              </span>
              <span className="h-[1px] flex-1 max-w-[72px] bg-[#CBD3E2]" />
            </div>
            <h2 className="text-[30px] md:text-[36px] xl:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-4 xl:whitespace-nowrap">
              Assess whether accountable
              <br className="hidden xl:inline" /> referral intake fits your
              <br className="hidden xl:inline" /> organization.
            </h2>
            <p className="text-[15px] font-normal leading-[24px] text-[#5B6678] mb-7 xl:whitespace-nowrap">
              Use these questions to guide internal review. Participation and
              capability
              <br className="hidden xl:inline" /> depend on local authorization,
              verified routes and the participating
              <br className="hidden xl:inline" /> organizations. This is not a
              readiness score or a service application.
            </p>
            <div className="relative h-[250px] sm:h-[290px] w-full rounded-[18px] overflow-hidden shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.18)]">
              <Image
                src="/referral-intake-routing/rir-evaluation.webp"
                alt="Institutional readiness review"
                fill
                sizes="(max-width: 1024px) 100vw, 490px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Column: 2-Column 9-Item Checklist + Footnote + Continue Card */}
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {EVALUATION_CHECKLIST.map((item) => (
                <label
                  key={item.q}
                  className="bg-white border border-[#E3E8F1] rounded-[12px] px-[18px] py-[16px] flex items-start gap-3.5 cursor-pointer hover:border-[#C8D3F2] transition-colors"
                >
                  <input
                    type="checkbox"
                    className="mt-[3px] w-[17px] h-[17px] rounded-[4px] border-[1.5px] border-[#CBD3E2] accent-[#4267D5] shrink-0 cursor-pointer"
                  />
                  <div>
                    <div className="text-[13.5px] font-bold leading-[20px] text-[#243B73] mb-1">
                      {item.q}
                    </div>
                    <div className="text-[12px] font-normal leading-[18px] text-[#5B6678]">
                      {item.with}
                    </div>
                  </div>
                </label>
              ))}
            </div>

            <p className="text-[12.5px] font-normal leading-[19px] text-[#5B6678] pt-1">
              Ticks are for your own discussion only — nothing is stored, scored
              or sent.
            </p>

            {/* Continue Evaluation Card */}
            <div
              className="rounded-[16px] border border-[#DCD3FC] p-[24px] flex flex-col gap-2.5"
              style={{
                background:
                  "linear-gradient(110deg, #F3F6FE 0%, #ECE9FE 100%)",
              }}
            >
              <h3 className="text-[16px] font-bold leading-[24px] text-[#243B73]">
                Continue your evaluation
              </h3>
              <p className="text-[13.5px] font-normal leading-[21px] text-[#5B6678]">
                Review the institutional overview or print this checklist for
                your teams.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1.5">
                <Link
                  href="/hospitals-clinics"
                  className="inline-flex items-center gap-2 bg-[#4267D5] hover:bg-[#3658be] transition-colors text-white text-[13.5px] font-semibold leading-[14px] px-[20px] py-[13px] rounded-[8px] whitespace-nowrap"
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
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F5F7FF] transition-colors border border-[#E3E8F1] text-[#243B73] text-[13.5px] font-semibold leading-[14px] px-[18px] py-[12px] rounded-[8px] cursor-pointer whitespace-nowrap"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="w-[15px] h-[15px] shrink-0 text-[#5B6678]"
                  >
                    <path
                      d="M4 6V2.667h8V6M4 12H2.667A1.333 1.333 0 011.333 10.667v-3.334A1.333 1.333 0 012.667 6h10.666a1.333 1.333 0 011.334 1.333v3.334A1.333 1.333 0 0113.333 12H12M4 9.333h8v4H4v-4z"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Print
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
