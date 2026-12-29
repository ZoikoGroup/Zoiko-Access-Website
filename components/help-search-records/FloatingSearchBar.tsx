"use client";

import Image from "next/image";
import { FormEvent } from "react";
import { RECORDS_SUGGESTED_SEARCHES } from "./data";
import { fontInter } from "./fonts";

interface FloatingSearchBarProps {
  inputValue: string;
  onInputChange: (value: string) => void;
  onSearchSubmit: () => void;
  onResetRecords: () => void;
}

export function FloatingSearchBar({
  inputValue,
  onInputChange,
  onSearchSubmit,
  onResetRecords,
}: FloatingSearchBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchSubmit();
  }

  return (
    <div
      className={`${fontInter} relative z-10 mx-auto -mt-14 w-full max-w-[1440px] px-4 sm:px-6 lg:-mt-[93px] lg:px-[50px]`}
    >
      <div className="grid grid-cols-1 gap-7 rounded-[28px] border border-[#e7e3da] bg-white px-5 py-6 shadow-[0px_40px_40px_rgba(22,36,90,0.16)] sm:px-[30px] sm:py-[28px] lg:grid-cols-[703fr_541fr] lg:gap-[34px]">
        <form
          onSubmit={handleSubmit}
          role="search"
          aria-label="Search public help topics"
        >
          <label
            htmlFor="records-search-input"
            className="block pl-1 text-[14px] font-semibold text-[#16245a]"
          >
            Search public help topics
          </label>

          <div className="mt-2 flex items-center gap-[10px] rounded-[16px] bg-[#f6f4ee] py-[6px] pl-[18px] pr-[6px]">
            <Image
              src="/help-search-records/icon-search.svg"
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px] shrink-0"
            />
            <input
              id="records-search-input"
              type="search"
              value={inputValue}
              onChange={(e) => onInputChange(e.target.value)}
              placeholder="Search public help topics (e.g. records, retention, copy)"
              className="h-[46px] min-w-0 flex-1 bg-transparent text-[16px] text-[#16245a] placeholder:text-[#8a92ac] focus:outline-none sm:h-[54px] sm:text-[17px]"
            />
            <button
              type="submit"
              className="min-h-[46px] shrink-0 cursor-pointer rounded-[12px] bg-[#16245a] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#1e3175] sm:min-h-[54px] sm:px-[30px] sm:text-[16px]"
            >
              Search
            </button>
          </div>

          <p className="mt-[10px] pl-1 text-[13px] leading-[20.8px] text-[#6a7390]/85">
            Use general topic words only. Do not enter names, patient IDs,
            record numbers, dates of birth, test results, symptoms or health
            details.
          </p>
        </form>

        <nav aria-label="Suggested searches">
          <p className="text-[14px] font-semibold text-[#16245a]">
            Suggested searches
          </p>

          <div className="mt-[12px] flex flex-wrap items-center gap-2">
            {RECORDS_SUGGESTED_SEARCHES.map((item) =>
              item.published ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={onResetRecords}
                  className="inline-flex min-h-[40px] cursor-pointer items-center rounded-full bg-[#7657e8] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#6444db]"
                >
                  {item.label}
                </button>
              ) : (
                <span
                  key={item.label}
                  aria-disabled="true"
                  title="Topic not yet published"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-dashed border-[#cfc7b8] px-4 text-[14px] font-semibold text-[#8a92ac]"
                >
                  <span>{item.label}</span>
                  <span className="text-[11.5px] font-medium">
                    · not yet published
                  </span>
                </span>
              ),
            )}
          </div>
        </nav>
      </div>
    </div>
  );
}
