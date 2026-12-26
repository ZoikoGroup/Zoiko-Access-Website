"use client";

import { useState } from "react";
import Image from "next/image";
import { CARE_LOCATIONS } from "@/components/layout/SitePreferencesContext";
import { fontPoppins } from "./fonts";
import { SectionBannerHeader, constellationBgStyle } from "./ui";

const STATUS_DEFINITIONS = [
  {
    badge: "Unknown",
    badgeClass: "border-[#5B6678] text-[#5B6678]",
    detail:
      "No current approved program information is verified for this selection. Continue exploring the general model.",
    note: "Global default.",
  },
  {
    badge: "Under assessment",
    badgeClass: "border-[#A86A12] text-[#A86A12]",
    detail:
      "A specifically identified program is being evaluated. This does not establish active services.",
    note: "Requires approved assessment statement and expiry.",
  },
  {
    badge: "Authorized pilot",
    badgeClass: "border-[#4267D5] text-[#4267D5]",
    detail:
      "A limited pilot is authorized for the described scope. This does not establish operation, access or enrollment.",
    note: "Requires approved pilot scope and valid dates.",
  },
  {
    badge: "Operational",
    badgeClass: "border-[#1F7A5A] text-[#1F7A5A]",
    detail: "An approved program is operational within the stated scope only.",
    note: "Requires independent release evidence, valid scope and current review.",
  },
  {
    badge: "Suspended / withdrawn",
    badgeClass: "border-[#B93A34] text-[#B93A34]",
    detail:
      "Current program information cannot be verified. Positive states suppressed; no enrollment link.",
    note: "Reason preserved internally for owner review.",
  },
] as const;

const SCOPE_CARDS = [
  {
    title: "Program + source",
    description: "Approved public name, accountable source and evidence link.",
  },
  {
    title: "Geography",
    description:
      "Subnational scope exactly as approved; no full-country inference.",
  },
  {
    title: "Population / service",
    description: "Non-identifying cohort and services; explicit limits.",
  },
  {
    title: "Validity",
    description: "Last reviewed and valid-through; suppressed when stale.",
  },
  {
    title: "Contact",
    description:
      "Independent staffed business route only; never deduced from status.",
  },
] as const;

export default function ProgramStatus() {
  const [selectedJurisdiction, setSelectedJurisdiction] = useState<string>("");

  return (
    <section
      id="program-status"
      style={constellationBgStyle}
      className={`scroll-mt-24 py-12 lg:py-[50px] ${fontPoppins}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[50px]">
        <SectionBannerHeader
          code="A10"
          eyebrow="Program status"
          title="Check the scope of published program information."
          lead="Choose a jurisdiction to review available public information. Your preference is not a determination of eligibility, authority or service availability."
          imageSrc="/government-public-health/hero-backdrop.webp"
          imageAlt="Program status publication review"
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,596px)_minmax(0,1fr)]">
          {/* Left selector card */}
          <div className="rounded-[24px] border border-[#E3E8F1] bg-white p-7 shadow-[0_14px_34px_rgba(36,59,115,0.06)]">
            <label
              htmlFor="gph-jurisdiction-select"
              className="block text-[14px] font-semibold leading-[23.1px] text-[#243B73]"
            >
              Jurisdiction (optional)
            </label>

            <div className="mt-2 flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
              <div className="relative min-w-0 flex-1">
                <select
                  id="gph-jurisdiction-select"
                  value={selectedJurisdiction}
                  onChange={(event) =>
                    setSelectedJurisdiction(event.target.value)
                  }
                  className="h-[50px] w-full appearance-none rounded-[12px] border border-[#CBD3E2] bg-white pl-4 pr-10 text-[15px] text-black focus:border-[#4267D5] focus:outline-none"
                >
                  <option value="">Global informational view</option>
                  {CARE_LOCATIONS.map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
                <Image
                  src="/government-public-health/icon-caret-down.svg"
                  alt=""
                  width={10}
                  height={6}
                  className="pointer-events-none absolute right-3.5 top-1/2 h-1.5 w-2.5 -translate-y-1/2"
                />
              </div>

              <button
                type="button"
                onClick={() => setSelectedJurisdiction("")}
                className="cursor-pointer rounded-full border border-[#CBD3E2] bg-white px-6 py-4 text-[14px] font-semibold leading-none text-[#243B73] transition-colors hover:bg-[#F6F9FC]"
              >
                Reset
              </button>
            </div>

            <div className="mt-4 rounded-[16px] border border-[#E3E8F1] bg-[#F6F9FC] p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E3E8F1] bg-white px-2.5 py-1 text-[12px] font-bold text-[#5B6678]">
                  <span
                    className="h-2 w-2 rounded-full bg-[#9AA6C0]"
                    aria-hidden="true"
                  />
                  Unknown
                </span>
                {selectedJurisdiction ? (
                  <span className="text-[12px] font-medium text-[#5B6678]">
                    {selectedJurisdiction}
                  </span>
                ) : null}
              </div>

              <p className="mt-3 text-[14px] leading-[23.1px] text-[#273444]">
                No current approved program information is verified for this
                selection. Continue exploring the general model.
              </p>
            </div>

            <p className="mt-3.5 text-[12.5px] leading-[20.63px] text-[#5B6678]">
              Coarse preference only — no GPS, address, demographic or health
              inputs. Distinct from identity, tenant, lawful authority and
              permission.
            </p>
          </div>

          {/* Right status list */}
          <div className="space-y-2.5">
            {STATUS_DEFINITIONS.map((item) => (
              <div
                key={item.badge}
                className="grid grid-cols-1 items-start gap-3 rounded-[16px] border border-[#E3E8F1] bg-white px-[18px] py-4 sm:grid-cols-[152px_minmax(0,1fr)] sm:gap-4"
              >
                <span
                  className={`inline-flex items-center justify-center rounded-[8px] border-[1.6px] px-2.5 py-1.5 text-center text-[11.5px] font-bold uppercase leading-[16px] tracking-[0.06em] ${item.badgeClass}`}
                >
                  {item.badge}
                </span>

                <div>
                  <p className="text-[13.5px] leading-[22.27px] text-[#273444]">
                    {item.detail}
                  </p>
                  <p className="mt-1 text-[12px] leading-[19.8px] text-[#5B6678]">
                    {item.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5 dashed scope cards */}
        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {SCOPE_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-[14px] border border-dashed border-[#CFC4FB] bg-white p-3.5"
            >
              <p className="text-[13.5px] font-bold leading-[22.27px] text-[#243B73]">
                {card.title}
              </p>
              <p className="mt-1 text-[12.5px] leading-[20.63px] text-[#5B6678]">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-3.5 text-[13px] leading-[21.45px] text-[#5B6678]">
          Scope fields shown only when approved. No map, geolocation prompt or
          enrollment action.
        </p>
      </div>
    </section>
  );
}
