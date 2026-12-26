"use client";

import { useState } from "react";
import Image from "next/image";
import { CARE_LOCATIONS } from "@/components/layout/SitePreferencesContext";
import { fontPoppins } from "./fonts";
import { SheetHeader, blueprintGridStyle } from "./ui";

const GATE_ROWS = [
  {
    code: "PX · stale / unknown",
    detail:
      "Current local capability could not be verified. Continue with general information.",
    subnote: "Never converted into a positive claim.",
  },
  {
    code: "O0 · onboarding",
    detail: "Enterprise onboarding is not open through this page.",
    subnote: "Descriptive informational link only.",
  },
  {
    code: "O1 · approved program",
    detail:
      "Only if separately authorized; links to a distinct approved destination.",
    subnote: "No direct submission here.",
  },
  {
    code: "C0 · inquiry",
    detail:
      "A staffed institutional inquiry route is not verified for this context.",
    subnote: "Default state.",
  },
  {
    code: "C1 · business guidance",
    detail:
      "Only with staffed scope, approved notice, coverage and current route.",
    subnote: "Destination revalidates.",
  },
  {
    code: "Contact data",
    detail: "No fields on this page.",
    subnote: "Never clinical details, attachments or credentials.",
  },
] as const;

export default function DecisionGates() {
  const [selectedLocation, setSelectedLocation] = useState<string>("");

  return (
    <section
      id="gates"
      style={blueprintGridStyle}
      className={`scroll-mt-28 border-t border-[#E3E8F1] py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SheetHeader
          sheetNumber="11"
          badge="GATES"
          title="Capability, enrollment and contact are independent gates."
          lead="Each gate fails closed on missing, conflicting or expired evidence. C1 does not imply O1, and O1 does not imply connector operation."
          imageSrc="/technology-adoption/circle-gates.webp"
          imageAlt="Fail-closed decision gates"
          imageSide="left"
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,546px)_minmax(0,1fr)]">
          {/* Left selector + status notice */}
          <div>
            <label
              htmlFor="tech-adoption-location"
              className="block pb-2 text-[14px] font-semibold leading-[23.1px] text-[#243B73]"
            >
              Care location (context only)
            </label>

            <div className="relative">
              <select
                id="tech-adoption-location"
                value={selectedLocation}
                onChange={(event) => setSelectedLocation(event.target.value)}
                className="h-[51px] w-full appearance-none border border-[#243B73] bg-white pl-4 pr-10 text-[15px] text-black focus:outline-none"
              >
                <option value="">Global (no location selected)</option>
                {CARE_LOCATIONS.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>

              <Image
                src="/technology-adoption/icon-caret-down.svg"
                alt=""
                width={10}
                height={6}
                className="pointer-events-none absolute right-3.5 top-1/2 h-1.5 w-2.5 -translate-y-1/2"
              />
            </div>

            <div className="mt-3.5 border-l-4 border-l-[#7657E8] bg-[#F7F5FF] p-4">
              <p className="text-[14px] font-bold leading-[23.1px] text-[#243B73]">
                {selectedLocation ? `${selectedLocation} P0` : "Global P0"}
              </p>
              <p className="mt-1 text-[14px] leading-[23.1px] text-[#273444]">
                Informational overview. No connection, enrollment or clinical
                action is enabled on this page.
              </p>
            </div>
          </div>

          {/* Right fail-closed gates list */}
          <div className="border border-[#243B73] bg-white">
            {GATE_ROWS.map((gate, index) => (
              <div
                key={gate.code}
                className={`grid grid-cols-1 gap-3 px-[18px] py-3.5 sm:grid-cols-[48px_150px_minmax(0,1fr)] sm:items-center sm:gap-4 ${
                  index < GATE_ROWS.length - 1 ? "border-b border-[#E3E8F1]" : ""
                }`}
              >
                {/* Static fail-closed off switch matching Figma */}
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-[26px] w-12 shrink-0 items-center rounded-full bg-[#D5DCEB]"
                >
                  <span className="ml-[3px] h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.2)]" />
                </span>

                <p className="text-[13.5px] font-bold leading-[22.27px] text-[#243B73]">
                  {gate.code}
                </p>

                <div>
                  <p className="text-[13.5px] leading-[22.27px] text-[#273444]">
                    {gate.detail}
                  </p>
                  <p className="text-[12px] leading-[19.8px] text-[#5B6678]">
                    {gate.subnote}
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
