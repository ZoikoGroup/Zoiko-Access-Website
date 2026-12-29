"use client";

import Image from "next/image";
import { useState } from "react";
import { GLASS_CARD, GRADIENT_TEXT_LIGHT, PillEyebrow } from "./shared";

const CONTEXT_OPTIONS = [
  "Global information",
  "United States",
  "United Kingdom",
  "European Union",
  "Canada",
  "Australia",
  "Other region",
];

const CHANNELS = [
  {
    icon: "/privacy-permissions/icons/not-1.svg",
    title: "Privacy contact",
    body: "A current privacy contact has not been verified for this context.",
    urgent: false,
  },
  {
    icon: "/privacy-permissions/icons/not-2.svg",
    title: "Rights requests",
    body: "A verified rights-request channel is not published for this context.",
    urgent: false,
  },
  {
    icon: "/privacy-permissions/icons/not-3.svg",
    title: "Public authority",
    body: "A relevant public authority link has not been verified for this context.",
    urgent: false,
  },
  {
    icon: "/privacy-permissions/icons/not-4.svg",
    title: "Help Center",
    body: "General support information — not a rights or complaint intake channel.",
    urgent: false,
  },
  {
    icon: "/privacy-permissions/icons/not-5.svg",
    title: "Urgent care",
    body: "Use appropriate local emergency or clinical services. This page offers no triage.",
    urgent: true,
  },
];

export default function WhereToTakeQuestions() {
  const [region, setRegion] = useState("Global information");

  return (
    <section id="notice-help" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <div className="grid grid-cols-1 lg:grid-cols-[704px_1fr] gap-[20px] lg:gap-[60px] items-end">
          <div>
            <PillEyebrow>Notice &amp; help</PillEyebrow>
            <h2 className="mt-[16px] font-[family-name:var(--font-poppins)] text-[32px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#16245A]">
              Find the applicable <br className="hidden sm:inline" />
              <span style={GRADIENT_TEXT_LIGHT}>privacy notice</span>
            </h2>
          </div>
          <p className="text-[16px] lg:text-[17.5px] leading-[28px] text-[#5B6678] lg:pb-[6px]">
            The correct notice depends on the responsible organization, service
            and applicable rules. A location choice alone does not decide
            applicability.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 lg:grid-cols-2 gap-[24px] items-start">
          <div
            className="flex flex-col rounded-[30px] border p-[24px] sm:p-[30px]"
            style={GLASS_CARD}
          >
            <h3 className="font-[family-name:var(--font-poppins)] text-[22px] font-semibold leading-[30px] text-[#16245A]">
              Notice finder
            </h3>
            <p className="mt-[8px] text-[14.5px] leading-[23.2px] text-[#5B6678]">
              Optional. Choose a country or region for informational context —
              no precise location, account or health details.
            </p>

            <label
              htmlFor="privacy-notice-region"
              className="mt-[18px] text-[14.5px] font-semibold leading-[23.2px] text-[#16245A]"
            >
              Country or region for informational context (optional)
            </label>

            <div className="mt-[8px] flex flex-col sm:flex-row gap-[10px] items-stretch">
              <div className="relative flex-1">
                <select
                  id="privacy-notice-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="h-[52px] w-full appearance-none rounded-[16px] border border-[#D6CCF7] bg-white pl-[18.8px] pr-[44px] text-[15px] text-[#273444] outline-none focus:border-[#7657E8]"
                >
                  {CONTEXT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <Image
                  src="/privacy-permissions/icons/caret.svg"
                  alt=""
                  width={10}
                  height={6}
                  unoptimized
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2 h-[6px] w-[10px]"
                />
              </div>
              <button
                type="button"
                onClick={() => setRegion("Global information")}
                className="h-[52px] rounded-[16px] border border-[#D6CCF7] bg-white px-[20px] text-[14.5px] font-semibold text-[#16245A] transition-colors hover:bg-[#F6F2FF]"
              >
                Reset
              </button>
            </div>

            <div
              role="status"
              aria-live="polite"
              className="mt-[18px] flex items-start gap-[14px] rounded-[20px] border border-[#ECE7FB] bg-white px-[20px] py-[18px]"
            >
              <Image
                src="/privacy-permissions/icons/not-warn.svg"
                alt=""
                width={22}
                height={22}
                unoptimized
                className="mt-[2px] h-[22px] w-[22px] shrink-0"
              />
              <div>
                <p className="pb-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold leading-[23.2px] text-[#16245A]">
                  No current applicable notice has been verified for this
                  context.
                </p>
                <p className="text-[14.5px] leading-[23.2px] text-[#273444]">
                  You can still read this general guide. Verified support
                  information appears only where confirmed.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            {CHANNELS.map((channel) => (
              <div
                key={channel.title}
                className={`grid grid-cols-[48px_1fr] gap-[14px] items-center rounded-[22px] border px-[18px] py-[18px] ${
                  channel.urgent
                    ? "border-[#F3C2B6] bg-[#FFF1EE]"
                    : "border-[#ECE7FB] bg-white"
                }`}
              >
                <div
                  className={`flex h-[48px] w-[48px] items-center justify-center rounded-[14px] ${
                    channel.urgent ? "bg-[#FDECE8]" : "bg-[#F3F5F9]"
                  }`}
                >
                  <Image
                    src={channel.icon}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="h-[22px] w-[22px]"
                  />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-poppins)] text-[15.5px] font-semibold leading-[23px] text-[#16245A]">
                    {channel.title}
                  </h3>
                  <p className="text-[14px] leading-[25.6px] text-[#5B6678]">
                    {channel.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
