"use client";

import { useState } from "react";
import Image from "next/image";
import { CARE_LOCATIONS } from "@/components/layout/SitePreferencesContext";
import { fontPoppins } from "./fonts";
import { NumberedSectionHeader } from "./ui";

const CONTEXT_BULLETS = [
  {
    icon: "/patient-access/icon-context-b1.svg",
    text: "Care rules, referral requirements and proxy permissions are governed locally.",
  },
  {
    icon: "/patient-access/icon-context-b2.svg",
    text: "Selecting a care location provides context only — not partner status or live scheduling.",
  },
  {
    icon: "/patient-access/icon-context-b3.svg",
    text: "Institutional contact and service readiness are verified outside this informational view.",
  },
];

export default function LocalContext() {
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  return (
    <section id="local-context" className={`scroll-mt-24 ${fontPoppins}`}>
      <NumberedSectionHeader
        number="13"
        eyebrow="Local context"
        title="Understand the local context."
        lead="Select a care location for informational context. The choice does not establish available appointments, a permitted request route, local partner status, personal eligibility or commercial contact readiness."
      />

      <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#E3E8F1] bg-white shadow-[0_12px_28px_rgba(36,59,115,0.04)] lg:grid-cols-2">
        <div
          className="flex flex-col justify-between p-7 sm:p-8"
          style={{
            background: "linear-gradient(160deg, #F5F2FF 0%, #EAF0FD 100%)",
          }}
        >
          <div>
            <label
              htmlFor="patient-access-location-select"
              className="block text-[13px] font-bold text-[#243B73]"
            >
              Choose a care location
            </label>

            <div className="relative mt-3">
              <select
                id="patient-access-location-select"
                value={selectedLocation}
                onChange={(event) => setSelectedLocation(event.target.value)}
                className="w-full appearance-none rounded-[14px] border border-[#D4DCEF] bg-white py-3.5 pl-4 pr-11 text-[14px] font-medium text-[#243B73] shadow-sm transition-colors focus:border-[#4267D5] focus:outline-none"
              >
                <option value="">Global (no location selected)</option>
                {CARE_LOCATIONS.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
              <Image
                src="/patient-access/icon-context-caret.svg"
                alt=""
                width={18}
                height={18}
                className="pointer-events-none absolute right-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2"
              />
            </div>
          </div>

          <p className="mt-5 text-[12.5px] leading-[1.6] text-[#526285]">
            No guessed location, eligibility or authorization. Contact
            availability is verified separately.
          </p>
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-8">
          <div className="rounded-[16px] border border-[#E5ECF7] bg-[#F6F9FC] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[14px] font-bold text-[#243B73]">
                Informational overview
              </p>
              {selectedLocation ? (
                <span className="rounded-full bg-[#EAF0FD] px-3 py-0.5 text-[11.5px] font-semibold text-[#3655B3]">
                  {selectedLocation}
                </span>
              ) : null}
            </div>
            <p className="mt-2 text-[13.5px] leading-[1.6] text-[#4E5D7C]">
              No appointment service is enabled on this page. An institutional
              contact route is not verified for this context — continue reviewing
              readiness.
            </p>
          </div>

          <ul className="mt-5 space-y-3">
            {CONTEXT_BULLETS.map((item) => (
              <li key={item.text} className="flex items-start gap-3">
                <Image
                  src={item.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="mt-0.5 h-5 w-5 shrink-0"
                />
                <span className="text-[13px] leading-[1.55] text-[#4E5D7C]">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
