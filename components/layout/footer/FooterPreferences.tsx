"use client";

import { useId } from "react";
import { ChevronDown, Globe, MapPin } from "lucide-react";
import {
  CARE_LOCATIONS,
  SITE_LANGUAGES,
  useSitePreferences,
} from "../SitePreferencesContext";

const FIELD =
  "w-full cursor-pointer appearance-none rounded-lg border border-[#DCE3EE] bg-white py-4 pl-10 pr-10 text-left text-[15px] text-[#1F2937] focus:border-[#4267D5] focus:outline-none";

export default function FooterPreferences() {
  const locationId = useId();
  const languageId = useId();
  const { location, setLocation, language, setLanguage } = useSitePreferences();

  return (
    <div className="border-b border-[#E3E8F0] bg-[#F4F7FB]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
          <div className="sm:w-[320px]">
            <label
              htmlFor={locationId}
              className="block text-[13px] font-semibold text-[#1F2937]"
            >
              Care location
            </label>
            <div className="relative mt-2">
              <MapPin
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4267D5]"
                aria-hidden="true"
              />
              <select
                id={locationId}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className={FIELD}
              >
                <option value="">Choose care location</option>
                {CARE_LOCATIONS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="sm:w-[320px]">
            <label
              htmlFor={languageId}
              className="block text-[13px] font-semibold text-[#1F2937]"
            >
              Language
            </label>
            <div className="relative mt-2">
              <Globe
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4267D5]"
                aria-hidden="true"
              />
              <select
                id={languageId}
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className={FIELD}
              >
                {SITE_LANGUAGES.map((item) => (
                  <option key={item.code} value={item.label}>
                    {item.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div className="max-w-[640px] lg:pr-4">
          <p className="text-[14px] font-semibold text-[#1F2937]">
            Global informational preview
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-[#4B5563]">
            No live healthcare services are connected. Location is a preference,
            not permission or clinical eligibility.
          </p>
        </div>
      </div>
    </div>
  );
}
