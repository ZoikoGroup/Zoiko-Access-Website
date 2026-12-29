"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon, EyebrowLine, TRUST_HEADING_ACCENT } from "./shared";

const OPTIONS = [
  "Global",
  "United States",
  "United Kingdom",
  "European Union",
  "Canada",
  "Australia",
  "Other region",
];

const STATUSES = [
  {
    dot: "#A0A6BA",
    title: "Global informational",
    body: "General guidance is available. No local operational capability is confirmed.",
  },
  {
    dot: "#7657E8",
    title: "Guidance published",
    body: "A reviewed educational page is reachable; not service availability.",
  },
  {
    dot: "#7657E8",
    title: "Discovery approved",
    body: "Shown only with current evidence of approved service discovery for exact scope.",
  },
  {
    dot: "#7657E8",
    title: "Requests approved",
    body: "Shown only when specific request capability is confirmed; no booking guarantee.",
  },
  {
    dot: "#D89A2B",
    title: "Temporarily unavailable",
    body: "A previously approved capability is withheld or suspended.",
  },
  {
    dot: "#E0553E",
    title: "Unknown / no evidence",
    body: "No verified operational availability for this context.",
  },
];

export default function AvailabilitySection() {
  const [region, setRegion] = useState("Global");

  return (
    <section
      id="availability"
      className="pb-[90px] lg:pb-[110px] scroll-mt-[90px]"
    >
      <EyebrowLine>Local availability</EyebrowLine>
      <h2 className="mt-[12px] max-w-[900px] font-[family-name:var(--font-poppins)] text-[34px] sm:text-[42px] lg:text-[50px] font-bold leading-[1.04] tracking-[-0.04em] text-[#14183A]">
        Availability is{" "}
        <span style={TRUST_HEADING_ACCENT}>local and specific</span>
      </h2>
      <p className="mt-[16px] max-w-[760px] text-[16px] lg:text-[17.5px] leading-[28px] text-[#5A6080]">
        A country choice helps you find applicable published information. It
        does not reveal your
        <br className="hidden xl:inline" /> identity, establish eligibility or
        authorize a healthcare action.
      </p>

      <div className="mt-[34px] grid grid-cols-1 lg:grid-cols-[434fr_586fr] gap-[24px] items-start">
        <div className="rounded-[30px] bg-[#14183A] p-[28px]">
          <h3 className="font-[family-name:var(--font-poppins)] text-[21px] font-semibold leading-[30px] text-white">
            Context
          </h3>
          <p className="mt-[8px] text-[14px] leading-[22.4px] text-[#C9CDE6]">
            Optional. Coarse country or region only — no GPS, address or health
            data.
          </p>

          <label
            htmlFor="ts-availability-region"
            className="mt-[18px] block text-[14.5px] font-semibold leading-[23.2px] text-white"
          >
            Country or region (optional)
          </label>

          <div className="mt-[8px] flex gap-[10px]">
            <div className="relative flex-1">
              <select
                id="ts-availability-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="h-[52px] w-full appearance-none rounded-[16px] border border-white/25 bg-[#22275A] pl-[18px] pr-[40px] text-[15px] text-white outline-none focus:border-[#7FE3C9]"
              >
                {OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#14183A]">
                    {opt}
                  </option>
                ))}
              </select>
              <Image
                src="/trust-safety-and-accountability/icons/caret-dark.svg"
                alt=""
                width={10}
                height={6}
                unoptimized
                aria-hidden="true"
                className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 h-[6px] w-[10px]"
              />
            </div>
            <button
              type="button"
              onClick={() => setRegion("Global")}
              className="h-[52px] rounded-[16px] border border-white/25 px-[18px] text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Reset
            </button>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="mt-[20px] rounded-[16px] bg-white/[0.07] p-[16px]"
          >
            <p className="pb-[2px] text-[14px] font-bold leading-[22.4px] text-[#7FE3C9]">
              Global informational
            </p>
            <p className="text-[14px] leading-[22.4px] text-[#E1E4F4]">
              General guidance is available. No local operational capability is
              confirmed by this page.
            </p>
          </div>

          <div className="mt-[16px]">
            <Link
              href="/locations-availability"
              className="inline-flex h-[40px] items-center gap-[8px] text-[16px] font-semibold leading-[25.6px] text-[#7FE3C9] hover:opacity-85 transition-opacity"
            >
              <span className="underline">
                Understand locations and availability
              </span>
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
          {STATUSES.map((st) => (
            <div
              key={st.title}
              className="flex flex-col gap-[6px] rounded-[20px] border border-white bg-white px-[20px] py-[18px]"
            >
              <div className="flex items-center gap-[8px]">
                <span
                  aria-hidden="true"
                  className="h-[10px] w-[10px] shrink-0 rounded-[5px]"
                  style={{ backgroundColor: st.dot }}
                />
                <h3 className="font-[family-name:var(--font-poppins)] text-[15px] font-semibold leading-[22.5px] text-[#14183A]">
                  {st.title}
                </h3>
              </div>
              <p className="text-[13.5px] leading-[25.6px] text-[#4A5068]">
                {st.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
