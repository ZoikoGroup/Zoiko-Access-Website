"use client";

import Image from "next/image";
import { useState } from "react";

const LOCATION_OPTIONS = [
  "Global (no location selected)",
  "United States (informational overview)",
  "United Kingdom (informational overview)",
  "European Union (informational overview)",
];

export default function CareLocationSection() {
  const [selected, setSelected] = useState(LOCATION_OPTIONS[0]);

  return (
    <section className="w-full bg-white py-[72px] md:py-[88px]">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Copy + Rounded Landscape Photo BELOW it (matching Figma) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#4267D5] shrink-0" />
              <span className="text-[11.5px] font-semibold leading-[18.4px] tracking-[0.14em] uppercase text-[#4267D5]">
                Care location
              </span>
            </div>
            <h2 className="text-[28px] md:text-[34px] font-bold leading-[40.8px] tracking-[-0.02em] text-[#243B73] mb-3.5">
              Availability is local and
              <br />
              workflow-specific.
            </h2>
            <p className="text-[16px] font-normal leading-[25.6px] text-[#5B6678] mb-7 xl:whitespace-nowrap">
              Choose a care location to understand informational context.
              Location
              <br className="hidden lg:inline" /> selection does not establish
              eligibility, clinical authority, integration or
              <br className="hidden lg:inline" /> institutional contact
              readiness.
            </p>
            <div className="relative h-[260px] sm:h-[320px] w-full rounded-[16px] overflow-hidden shadow-[0px_14px_30px_-14px_rgba(36,59,115,0.2)]">
              <Image
                src="/healthcare-coordination-workflows/care-location.webp"
                alt="Regional healthcare facility location context"
                fill
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Standalone White Selector Card (matching Figma) */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-[16px] p-6 sm:p-[28px] border border-[#E3E8F1] flex flex-col gap-4 shadow-[0px_14px_34px_-18px_rgba(36,59,115,0.14)]">
              <label
                htmlFor="care-location-select"
                className="text-[13px] font-semibold leading-[20.8px] text-[#243B73]"
              >
                Choose a care location
              </label>

              <div className="relative">
                <select
                  id="care-location-select"
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)}
                  className="w-full appearance-none bg-white border border-[#E3E8F1] rounded-[10px] pl-3.5 pr-9 py-2.5 text-[14.5px] font-normal text-[#273444] focus:outline-none focus:ring-2 focus:ring-[#4267D5]/30 focus:border-[#4267D5]"
                >
                  {LOCATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <Image
                  src="/healthcare-coordination-workflows/icons/location-pin.svg"
                  alt=""
                  width={10}
                  height={6}
                  className="w-[10px] h-[6px] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                />
              </div>

              <div className="bg-[#F6F9FC] border border-[#E3E8F1] rounded-[10px] p-4">
                <div className="text-[14px] font-bold leading-[22.4px] text-[#243B73] mb-1">
                  Informational overview
                </div>
                <p className="text-[14px] font-normal leading-[22.4px] text-[#273444]">
                  No healthcare workflow can be initiated on this page.
                  Institutional inquiries are not available through this page
                  for the selected location.
                </p>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="w-[14px] h-[14px] mt-[3px] shrink-0 text-[#5B6678]"
                >
                  <circle
                    cx="7"
                    cy="7"
                    r="5.6"
                    stroke="currentColor"
                    strokeWidth="1.15"
                  />
                  <path
                    d="M7 6.3v3.3M7 4.4h.006"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="text-[13px] font-normal leading-[20.8px] text-[#5B6678]">
                  Care location, institutional jurisdiction, account location,
                  partner readiness and data residency are separate. No IP
                  inference or automatic redirect.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
