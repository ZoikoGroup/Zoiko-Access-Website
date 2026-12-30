"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SUPPORT_STATUS_RULES } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

export function SupportOptionsSection() {
  const [selectedId, setSelectedId] = useState<string>(
    SUPPORT_STATUS_RULES[0].id
  );

  const selectedRule =
    SUPPORT_STATUS_RULES.find((rule) => rule.id === selectedId) ??
    SUPPORT_STATUS_RULES[0];

  return (
    <section
      id="support-options"
      className={`${fontInter} w-full scroll-mt-20 py-12 lg:py-[50px]`}
      style={{
        backgroundImage:
          "linear-gradient(140.74deg, rgb(255, 255, 255) 8.49%, rgb(244, 240, 255) 58.3%, rgb(231, 223, 255) 91.51%)",
      }}
      aria-labelledby="support-options-heading"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {/* Left column: verified support status summary */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2">
              <span
                className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#7657e8]"
                aria-hidden="true"
              />
              <p className="text-[11.5px] font-semibold uppercase tracking-[1.61px] text-[#7657e8]">
                Truthful support status
              </p>
            </div>

            <h2
              id="support-options-heading"
              className={`${fontPoppins} mt-[14px] text-[30px] font-semibold leading-[1.15] tracking-[-0.9px] text-[#16245a] sm:text-[36px] lg:text-[40px] lg:leading-[44.8px] lg:tracking-[-1.2px]`}
            >
              Support options
            </h2>

            <p className="mt-[14px] max-w-[640px] text-[16px] leading-[1.6] text-[#4a5470] lg:text-[16.5px] lg:leading-[26.4px]">
              A support option appears here only when its owner, scope,
              destination and accessibility have been verified.
            </p>

            <div className="mt-[26px] w-full rounded-[24px] border-[0.8px] border-[#e5defd] bg-white p-6 drop-shadow-[0_24px_30px_rgba(118,87,232,0.14)] sm:p-[26px]">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#eef0f6] px-3 py-[5px]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#94a3b8]"
                  aria-hidden="true"
                />
                <span className="text-[12px] font-semibold text-[#4a5470]">
                  Current status
                </span>
              </span>

              <h3
                className={`${fontPoppins} mt-[14px] text-[20px] font-semibold leading-snug text-[#16245a] sm:text-[22px]`}
              >
                No verified support channel is listed
              </h3>

              <p className="mt-2 text-[15px] leading-6 text-[#4a5470]">
                No verified support channel is currently listed for this page.
                Browse public guidance or return to the Help Center.
              </p>

              <div className="mt-[18px] flex flex-wrap items-center gap-[10px]">
                <a
                  href="#accessible-alternatives"
                  className="inline-flex min-h-[50px] items-center rounded-[12px] bg-[#7657e8] px-[22px] text-[15px] font-semibold text-white transition-colors hover:bg-[#6444db] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8]"
                >
                  Browse public guidance
                </a>

                <Link
                  href="/help-center"
                  className="inline-flex min-h-[50px] items-center rounded-[12px] border-[0.8px] border-[#cdbffb] bg-white px-[22px] text-[15px] font-semibold text-[#7657e8] transition-colors hover:bg-[#f7f4ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8]"
                >
                  Back to Help Center
                </Link>
              </div>

              <div className="mt-4 flex items-start gap-2">
                <Image
                  src="/accessibility-and-support/icon-support-shield.svg"
                  alt=""
                  width={16}
                  height={22}
                  className="mt-0.5 h-[22px] w-4 shrink-0"
                />
                <p className="text-[14.5px] leading-6 text-[#6a7390] sm:text-[15px]">
                  We never show an invented phone number, email, chat, hours,
                  response time or accommodation guarantee. There is no contact
                  form on this page.
                </p>
              </div>
            </div>
          </div>

          {/* Right column: interactive support status rules preview */}
          <div className="flex flex-col items-start">
            <h3
              className={`${fontPoppins} text-[17px] font-semibold leading-snug text-[#16245a]`}
            >
              How support status will be shown
            </h3>

            <p className="mt-2 text-[13.5px] leading-[21.6px] text-[#4a5470]">
              Choose a state to see the message a visitor would read. This is a
              preview of the rules, not a live status.
            </p>

            <div
              className="mt-[14px] flex flex-wrap gap-x-2 gap-y-[6px]"
              role="group"
              aria-label="Preview support status states"
            >
              {SUPPORT_STATUS_RULES.map((rule) => {
                const isActive = rule.id === selectedRule.id;
                return (
                  <button
                    key={rule.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedId(rule.id)}
                    className={`min-h-[40px] cursor-pointer rounded-full border-[0.8px] px-[14px] text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7657e8] ${
                      isActive
                        ? "border-[#7657e8] bg-[#7657e8] text-white"
                        : "border-[#d9d1fa] bg-white text-[#16245a] hover:bg-[#f7f4ff]"
                    }`}
                  >
                    {rule.label}
                  </button>
                );
              })}
            </div>

            <div
              className="mt-[14px] w-full rounded-[18px] border-[0.8px] border-[#e6e8f2] bg-white p-5"
              aria-live="polite"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-[9px] w-[9px] shrink-0 rounded-full"
                  style={{ backgroundColor: selectedRule.dotColor }}
                  aria-hidden="true"
                />
                <span className="text-[12px] font-semibold text-[#4a5470]">
                  {selectedRule.label}
                </span>
              </div>

              <p className="mt-[10px] text-[15px] leading-6 text-[#16245a]">
                {selectedRule.message}
              </p>

              <p className="mt-[10px] text-[12.5px] leading-5 text-[#6a7390]">
                {selectedRule.when}
              </p>

              <p
                className={`${fontMono} mt-[6px] text-[11px] font-semibold text-[#a49bc9]`}
              >
                PREVIEW — NOT A LIVE STATUS
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
