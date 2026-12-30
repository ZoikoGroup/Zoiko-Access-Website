"use client";

import Link from "next/link";
import { useState } from "react";
import { AVAILABILITY_STATES } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function AvailabilityStatusSection() {
  const [selectedId, setSelectedId] = useState<string>(AVAILABILITY_STATES[0].id);

  const selectedState =
    AVAILABILITY_STATES.find((state) => state.id === selectedId) ??
    AVAILABILITY_STATES[0];

  return (
    <section
      id="availability-status"
      className={`${fontInter} w-full scroll-mt-20 bg-white py-16 lg:py-[100px]`}
      aria-labelledby="availability-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <p
          className={`${fontMono} text-[12px] font-semibold uppercase tracking-[0.96px] text-[#4267d5]`}
        >
          Market and service availability
        </p>

        <h2
          id="availability-heading"
          className={`${fontPoppins} mt-3 text-[34px] font-bold leading-[1.08] tracking-[-1.1px] text-[#16245a] sm:text-[40px] lg:text-[44px] lg:leading-[47.52px] lg:tracking-[-1.54px]`}
        >
          Check what is available
        </h2>

        <p className="mt-[14px] max-w-[680px] text-[16.5px] leading-[1.6] text-[#4a5470] lg:text-[17px] lg:leading-[27.2px]">
          Availability is shown in plain language, backed by evidence. Location
          never decides it, and no badge implies personal eligibility.
        </p>

        <div className="mt-[34px] grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {/* Left column dark status summary card */}
          <div
            className="flex flex-col items-start rounded-[24px] bg-[#16245a] p-7"
            aria-live="polite"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-[5px]">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: selectedState.dotColor }}
                aria-hidden="true"
              />
              <span className="text-[12px] font-semibold text-white">
                {selectedState.isCurrent
                  ? "Current state for this page"
                  : "Previewing status wording"}
              </span>
            </span>

            <h3
              className={`${fontPoppins} mt-[14px] text-[22px] font-semibold leading-snug text-white`}
            >
              {selectedState.label}
            </h3>

            <p className="mt-2 text-[15px] leading-6 text-[#c9d2ee]">
              {selectedState.guidanceText}
            </p>

            <div className="mt-[18px] flex flex-wrap items-center gap-[10px]">
              <a
                href="#eligibility-limits"
                className="inline-flex min-h-[52px] items-center rounded-full bg-white px-6 text-[15px] font-semibold text-[#16245a] transition-colors hover:bg-[#f4f6fb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Read the guidance
              </a>

              <Link
                href="/help-center"
                className="inline-flex min-h-[52px] items-center rounded-full border-[0.8px] border-white/35 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Back to Help Center
              </Link>
            </div>

            <p className="mt-4 text-[13px] leading-[20.8px] text-[#9aa6cc]">
              No verified payer, laboratory or pharmacy resource is listed yet.
              Verified resources will appear here with their organization and
              scope.
            </p>
          </div>

          {/* Right column list of how availability states are described */}
          <ul
            className="flex flex-col gap-2"
            aria-label="How availability states are described"
          >
            {AVAILABILITY_STATES.map((item) => {
              const isSelected = item.id === selectedState.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className={`grid w-full cursor-pointer grid-cols-1 gap-3 rounded-[14px] border-[0.8px] bg-white px-[18px] py-[14px] text-left transition-shadow sm:grid-cols-[200px_1fr] sm:items-center sm:gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4267d5] ${
                      isSelected
                        ? "border-[#4267d5] shadow-[0_0_0_3px_rgba(66,103,213,0.12)]"
                        : "border-[#e5e8f1] hover:border-[#c9d2ee]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="h-[9px] w-[9px] shrink-0 rounded-full"
                        style={{ backgroundColor: item.dotColor }}
                        aria-hidden="true"
                      />
                      <span className="text-[14px] font-semibold leading-snug text-[#16245a]">
                        {item.label}
                      </span>
                      {item.isCurrent ? (
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.63px] text-[#4267d5]">
                          · current
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-col">
                      <p className="text-[14px] leading-[22.4px] text-[#16245a]">
                        {item.quote}
                      </p>
                      <p className="pt-1 text-[12.5px] leading-5 text-[#6a7390]">
                        {item.summary}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
