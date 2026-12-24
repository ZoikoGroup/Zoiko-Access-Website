"use client";

import Image from "next/image";
import { useState } from "react";
import { READONLY_ROLES } from "./data";

const LOCATIONS = [
  "Global (no location selected)",
  "United States (informational overview)",
  "United Kingdom (informational overview)",
  "European Union (informational overview)",
];

export default function ReadOnlyLocationSection() {
  const [selected, setSelected] = useState(LOCATIONS[0]);

  return (
    <section
      id="location"
      className="w-full bg-white border-t border-[#E3E8F1] pt-[56px] md:pt-[68px] pb-[56px] md:pb-0"
    >
      <div className="mx-auto max-w-[1360px] px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_320px_1fr] xl:grid-cols-[410px_350px_1fr] gap-10 lg:gap-[40px] items-stretch">
          {/* Column 1: Header + Subtitle */}
          <div className="flex flex-col lg:pb-[64px]">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[11.5px] font-bold leading-[18px] tracking-[0.14em] text-[#7657E8] whitespace-nowrap">
                R14 · ROLE, LOCATION &amp; CONTACT
              </span>
              <span className="h-[1px] flex-1 max-w-[72px] bg-[#E3E8F1]" />
            </div>
            <h2 className="text-[30px] md:text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-[#243B73] mb-4 xl:whitespace-nowrap">
              This public
              <br className="hidden xl:inline" /> information page is
              <br className="hidden xl:inline" /> read-only.
            </h2>
            <p className="text-[15px] font-normal leading-[24px] text-[#5B6678] xl:whitespace-nowrap">
              The care location can help explain local context,
              <br className="hidden xl:inline" /> but it does not establish
              eligibility, a referral
              <br className="hidden xl:inline" /> destination, permission or an
              operating service.
            </p>
          </div>

          {/* Column 2: Care Location Selector Card */}
          <div className="bg-white border border-[#E3E8F1] rounded-[16px] lg:rounded-b-none lg:border-b-0 p-[22px] lg:pb-[56px] flex flex-col gap-4">
            <label
              htmlFor="rir-care-location"
              className="text-[13px] font-bold leading-[20px] text-[#243B73]"
            >
              Choose a care location
            </label>
            <div className="relative">
              <select
                id="rir-care-location"
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="w-full appearance-none bg-white border border-[#E3E8F1] rounded-[10px] pl-3.5 pr-9 py-2.5 text-[14px] font-normal text-black focus:outline-none focus:ring-2 focus:ring-[#4267D5]/30 focus:border-[#4267D5]"
              >
                {LOCATIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <Image
                src="/referral-intake-routing/icons/caret.svg"
                alt=""
                width={10}
                height={6}
                className="w-[10px] h-[6px] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
              />
            </div>

            <div className="bg-[#F5F7FC] border-l-[3.5px] border-l-[#7657E8] rounded-r-[12px] p-4">
              <div className="text-[13.5px] font-bold leading-[21px] text-[#243B73] mb-1">
                Informational overview
              </div>
              <p className="text-[13px] font-normal leading-[20.5px] text-[#273444]">
                No referral submission, review,
                <br className="hidden xl:inline" /> tracking or booking is
                enabled on
                <br className="hidden xl:inline" /> this page. A verified
                institutional
                <br className="hidden xl:inline" /> contact is not available for
                this
                <br className="hidden xl:inline" /> context.
              </p>
            </div>
          </div>

          {/* Column 3: Clean Borderless Role Divider List */}
          <div className="flex flex-col lg:pb-[64px]">
            <div className="divide-y divide-[#E3E8F1] border-b border-[#E3E8F1]">
              {READONLY_ROLES.map((item) => (
                <div
                  key={item.role}
                  className="py-4 grid grid-cols-1 sm:grid-cols-[145px_1fr] gap-1 sm:gap-5"
                >
                  <h3 className="text-[13px] font-bold leading-[19.5px] text-[#243B73]">
                    {item.role}
                  </h3>
                  <p className="text-[13px] font-normal leading-[20px] text-[#5B6678]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
