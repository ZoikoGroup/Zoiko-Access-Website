"use client";

import { useState, type RefObject } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, Info } from "lucide-react";
import ReferralWordsAside from "./ReferralWordsAside";
import ResultCard from "./ResultCard";
import { AUDIENCES, CONTENT_TYPES, PAGE_SIZE, REFERRAL_RESULTS } from "./results";
import { CONTAINER, POPPINS, revealHeading } from "./shared";

interface FilterSelectProps {
  id: string;
  label: string;
  allLabel: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

function FilterSelect({ id, label, allLabel, options, value, onChange }: FilterSelectProps) {
  return (
    <div className="w-full sm:w-[220px]">
      <label htmlFor={id} className="text-[13.5px] font-semibold leading-[22px] text-[#16245A]">
        {label}
      </label>
      <div className="relative mt-[3px]">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-[46px] w-full cursor-pointer appearance-none rounded-[14px] border border-[#D5D9E8] bg-white pl-[14px] pr-[36px] text-[15px] text-[#16245A] outline-none focus-visible:border-[#7657E8] focus-visible:ring-2 focus-visible:ring-[#7657E8]/25"
        >
          <option value="">{allLabel}</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-[13px] top-[15px] h-[16px] w-[16px] text-[#16245A]"
          strokeWidth={2}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

const PAGE_BUTTON =
  "inline-flex h-[46px] cursor-pointer items-center gap-[10px] rounded-full border border-[#D5D9E8] bg-white px-[18px] text-[14.5px] font-semibold text-[#16245A] transition-colors hover:border-[#7657E8] disabled:cursor-not-allowed disabled:border-[#E6E8F2] disabled:text-[#8A90A6]";

interface SearchResultsProps {
  hasResults: boolean;
  headingRef: RefObject<HTMLHeadingElement | null>;
}

export default function SearchResults({ hasResults, headingRef }: SearchResultsProps) {
  const [audience, setAudience] = useState("");
  const [contentType, setContentType] = useState("");
  const [page, setPage] = useState(1);

  const matches = hasResults
    ? REFERRAL_RESULTS.filter(
        (result) =>
          (!audience || result.audiences.some((item) => item === audience)) &&
          (!contentType || result.type === contentType)
      )
    : [];
  const pageCount = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const visible = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const clearFilters = () => {
    setAudience("");
    setContentType("");
    setPage(1);
  };
  const goToPage = (next: number) => {
    setPage(next);
    revealHeading(headingRef.current);
  };

  return (
    <div
      className={`${CONTAINER} grid grid-cols-1 gap-[40px] pb-[44px] pt-[40px] lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_412px] xl:gap-[48px]`}
    >
      <section aria-labelledby="results-title">
        <div className="flex flex-wrap items-center justify-between gap-[10px] border-b border-[#ECEDF3] pb-[16px]">
          <h2
            id="results-title"
            ref={headingRef}
            tabIndex={-1}
            className={`${POPPINS} scroll-mt-[90px] text-[29px] font-bold leading-[1.15] tracking-[-0.04em] text-[#16245A] outline-none sm:text-[35px] lg:scroll-mt-[139px]`}
          >
            {hasResults ? "Results for referrals" : "No published results"}
          </h2>
          <p
            role="status"
            className="rounded-full bg-[#F2EDFE] px-[12px] py-[5px] text-[13.5px] font-semibold leading-[21px] text-[#2B2560]"
          >
            {matches.length} specimen help {matches.length === 1 ? "result" : "results"} · page{" "}
            {page} of {pageCount}
          </p>
        </div>

        {hasResults ? (
          <>
            <p className="mt-[12px] text-[14px] leading-[23px] text-[#667085]">
              Public educational guidance. Availability of services and actions
              varies by location and authorization.
            </p>
            <div className="mt-[14px] flex items-start gap-[13px] rounded-[16px] border border-[#F3E1AE] bg-[#FFF7E3] px-[17px] py-[14px] text-[14.5px] leading-[23px] text-[#6B4A0B]">
              <Info className="mt-[1px] h-[20px] w-[20px] shrink-0 text-[#B7791F]" strokeWidth={1.8} aria-hidden="true" />
              <p>
                <strong className="font-semibold">Specimen results.</strong>{" "}
                These cards show proposed referral intents from the editorial
                registry. None is an approved, published article yet, so titles
                are not linked and review details are unassigned.
              </p>
            </div>

            <div className="mt-[15px] flex flex-wrap items-end gap-[12px]">
              <FilterSelect
                id="help-search-audience"
                label="Audience"
                allLabel="All audiences"
                options={AUDIENCES}
                value={audience}
                onChange={(value) => {
                  setAudience(value);
                  setPage(1);
                }}
              />
              <FilterSelect
                id="help-search-type"
                label="Content type"
                allLabel="All content"
                options={CONTENT_TYPES}
                value={contentType}
                onChange={(value) => {
                  setContentType(value);
                  setPage(1);
                }}
              />
              <button
                type="button"
                onClick={clearFilters}
                className="h-[46px] cursor-pointer rounded-[14px] border border-[#D5D9E8] bg-white px-[18px] text-[14px] font-semibold text-[#16245A] transition-colors hover:border-[#7657E8]"
              >
                Clear filters
              </button>
            </div>

            {visible.length > 0 ? (
              <ul className="mt-[22px] space-y-[17px]">
                {visible.map((result) => (
                  <ResultCard key={result.code} result={result} />
                ))}
              </ul>
            ) : (
              <p className="mt-[22px] rounded-[22px] border border-dashed border-[#D5D9E8] p-[24px] text-[15px] leading-[25px] text-[#4A5270]">
                No results match these filters. Clear the filters to see every
                result.
              </p>
            )}

            <nav aria-label="Results pages" className="mt-[27px] flex items-center justify-between gap-[10px]">
              <button type="button" disabled={page === 1} onClick={() => goToPage(page - 1)} className={PAGE_BUTTON}>
                <ArrowLeft className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
                Previous
              </button>
              <p className="text-[14px] font-semibold text-[#16245A]">
                Page {page} of {pageCount}
              </p>
              <button type="button" disabled={page === pageCount} onClick={() => goToPage(page + 1)} className={PAGE_BUTTON}>
                Next
                <ArrowRight className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
              </button>
            </nav>
          </>
        ) : (
          <p className="mt-[22px] rounded-[22px] border border-dashed border-[#D5D9E8] p-[24px] text-[15px] leading-[25px] text-[#4A5270]">
            There is no public help for that search yet. Referrals is the only
            topic available to search at the moment.
          </p>
        )}

        <Link
          href="/help-center"
          className="mt-[26px] inline-flex items-center gap-[10px] text-[15px] font-semibold leading-[25px] text-[#4267D5] hover:underline"
        >
          <ArrowLeft className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden="true" />
          Back to Help Center
        </Link>
      </section>

      <ReferralWordsAside />
    </div>
  );
}
