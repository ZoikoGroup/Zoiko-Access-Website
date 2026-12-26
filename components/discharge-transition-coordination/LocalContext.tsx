"use client";

import { useState } from "react";
import Image from "next/image";
import { CARE_LOCATIONS } from "@/components/layout/SitePreferencesContext";
import { fontPoppins } from "./fonts";
import {
  containerClass,
  FigureCard,
  SectionEyebrow,
  SectionHeading,
  SectionLead,
} from "./ui";

const BULLETS = [
  {
    icon: "/discharge-transition-coordination/icon-t14-bullet-1.svg",
    text: "If local information can't be verified, the page shows general information only.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t14-bullet-2.svg",
    text: "Business guidance appears only while a staffed, scoped route is current.",
  },
  {
    icon: "/discharge-transition-coordination/icon-t14-bullet-3.svg",
    text: "Patients, caregivers and support services: education only — no role permission or clinical contact inferred.",
  },
] as const;

export default function LocalContext() {
  const [selectedLocation, setSelectedLocation] = useState("");

  return (
    <section
      id="context"
      className="w-full scroll-mt-32 bg-white py-14 lg:py-[56px]"
    >
      <div
        className={`${containerClass} grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,722fr)_minmax(0,550fr)] lg:gap-14`}
      >
        <div className="flex flex-col items-start">
          <SectionEyebrow>T14 · LOCAL CONTEXT</SectionEyebrow>
          <SectionHeading>This page stays read-only everywhere.</SectionHeading>
          <SectionLead>
            A care location can explain local context. It does not establish
            coverage, permissions or a care service.
          </SectionLead>

          <div className="mt-8 w-full rounded-[20px] border border-[#E3E8F1] bg-white p-[26px]">
            <label
              htmlFor="discharge-local-context-select"
              className={`${fontPoppins} block pb-2 text-[13.5px] font-semibold leading-[22.27px] text-[#243B73]`}
            >
              Choose a care location
            </label>

            <div className="relative">
              <select
                id="discharge-local-context-select"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className={`${fontPoppins} h-[52px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#CBD3E2] bg-white pl-[18px] pr-10 text-[16px] font-normal text-black focus:border-[#4267D5] focus:outline-none`}
              >
                <option value="">Global (no location selected)</option>
                {CARE_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              <Image
                src="/discharge-transition-coordination/icon-t14-caret.svg"
                alt=""
                width={10}
                height={6}
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
              />
            </div>

            <div className="mt-4 rounded-[12px] bg-[#EEEAFE] p-4">
              <p
                className={`${fontPoppins} text-[14px] font-bold leading-[23.1px] text-[#243B73]`}
              >
                {selectedLocation
                  ? `Informational overview — ${selectedLocation}`
                  : "Informational overview"}
              </p>
              <p
                className={`${fontPoppins} pt-1 text-[14px] font-normal leading-[23.1px] text-[#273444]`}
              >
                This page does not provide discharge clearance, care transfer,
                tracking or appointment booking. An institutional contact route
                is not verified for{" "}
                {selectedLocation ? selectedLocation : "this context"}.
              </p>
            </div>

            <ul className="mt-4 flex flex-col gap-2">
              {BULLETS.map((item) => (
                <li key={item.text} className="flex items-start gap-2.5">
                  <Image
                    src={item.icon}
                    alt=""
                    width={15}
                    height={15}
                    aria-hidden="true"
                    className="mt-[3px] shrink-0"
                  />
                  <span
                    className={`${fontPoppins} text-[13px] font-normal leading-[21.45px] text-[#5B6678]`}
                  >
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <FigureCard
          src="/discharge-transition-coordination/t14-local-context.webp"
          alt="Context, not coverage"
          caption="Context, not coverage"
        />
      </div>
    </section>
  );
}
