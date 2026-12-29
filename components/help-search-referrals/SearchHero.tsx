"use client";

import { useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { ASSETS, CONTAINER, POPPINS } from "./shared";

const UPCOMING = ["Permissions", "Records", "Accessibility"];

interface SearchHeroProps {
  isReferrals: boolean;
  onSearch: (query: string) => void;
}

export default function SearchHero({ isReferrals, onSearch }: SearchHeroProps) {
  const [query, setQuery] = useState("referrals");

  return (
    <section aria-labelledby="help-search-title" className="relative isolate overflow-hidden">
      <Image
        src={`${ASSETS}/hero-wave-bg.webp`}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className={`${CONTAINER} flex flex-col items-center pb-[60px] pt-[56px] lg:pb-[90px] lg:pt-[81px]`}>
        <p className="inline-flex items-center gap-[9px] rounded-full border border-[#E6E8F2] bg-white px-[15px] py-[8px] text-[13px] font-semibold leading-[20px] text-[#16245A]">
          <Search className="h-[13px] w-[13px] text-[#7657E8]" strokeWidth={2.2} aria-hidden="true" />
          Help Center search
        </p>
        <h1
          id="help-search-title"
          className={`${POPPINS} mt-[14px] text-center text-[50px] font-bold leading-[1.15] tracking-[-0.05em] text-[#16245A] sm:text-[72px]`}
        >
          Help search
        </h1>
        <p className="mt-[12px] max-w-[620px] text-center text-[17px] leading-[29px] text-[#3D4666] sm:text-[18.5px]">
          Find reviewed public guidance about using Zoiko Access. This search
          does not look up your personal referral or appointment.
        </p>

        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            onSearch(query);
          }}
          className="mt-[28px] w-full max-w-[818px]"
        >
          <label
            htmlFor="help-search-query"
            className="ml-[5px] text-[14px] font-semibold leading-[24px] text-[#16245A]"
          >
            Search public help topics
          </label>
          <div className="mt-[5px] flex h-[70px] items-center gap-[12px] rounded-full bg-white pl-[24px] pr-[8px] shadow-[0_24px_48px_-16px_rgba(22,36,90,0.35)] focus-within:ring-2 focus-within:ring-[#7657E8]">
            <Search className="h-[19px] w-[19px] shrink-0 text-[#4A5270]" strokeWidth={2} aria-hidden="true" />
            <input
              id="help-search-query"
              type="search"
              required
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-describedby="help-search-hint"
              autoComplete="off"
              className="h-full min-w-0 flex-1 bg-transparent text-[17px] text-[#16245A] outline-none"
            />
            <button
              type="submit"
              className="h-[54px] shrink-0 cursor-pointer rounded-full bg-gradient-to-r from-[#7657E8] to-[#4267D5] px-[22px] text-[16px] font-semibold text-white transition-opacity hover:opacity-90 sm:px-[30px]"
            >
              Search
            </button>
          </div>
          <p id="help-search-hint" className="ml-[5px] mt-[11px] text-[13px] leading-[20px] text-[#565E7C]">
            Use general topic words only. Do not enter names, referral IDs,
            symptoms or health details.
          </p>
        </form>

        <div className="mt-[30px] flex max-w-[720px] flex-wrap items-center justify-center gap-[8px]">
          <p id="suggested-searches" className="mr-[4px] text-[14px] font-semibold text-[#565E7C]">
            Suggested searches
          </p>
          <ul aria-labelledby="suggested-searches" className="contents">
            <li>
              <button
                type="button"
                aria-pressed={isReferrals}
                onClick={() => {
                  setQuery("referrals");
                  onSearch("referrals");
                }}
                className={`flex h-[40px] cursor-pointer items-center gap-[7px] rounded-full border px-[15px] text-[14.5px] font-semibold ${
                  isReferrals
                    ? "border-[#16245A] bg-[#16245A] text-white"
                    : "border-[#D5D9E8] bg-white text-[#16245A] hover:border-[#7657E8]"
                }`}
              >
                <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-[#7CE8BE]" />
                Referrals
              </button>
            </li>
            {UPCOMING.map((label) => (
              <li
                key={label}
                className="flex h-[40px] items-center gap-[7px] rounded-full border border-dashed border-[#D5D9E8] bg-white px-[16px] text-[14.5px] font-semibold text-[#6B728A]"
              >
                {label}
                <span className="text-[12px] font-medium">· not yet published</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
