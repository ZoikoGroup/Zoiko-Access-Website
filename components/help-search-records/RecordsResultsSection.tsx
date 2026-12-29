"use client";

import Image from "next/image";
import Link from "next/link";
import {
  RECORD_AUDIENCE_OPTIONS,
  RECORD_CONTENT_OPTIONS,
  RecordAudienceOption,
  RecordContentFilter,
  RecordSpecimenCard,
} from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

interface RecordsResultsSectionProps {
  items: RecordSpecimenCard[];
  headingLabel: string;
  countLabel: string;
  audience: RecordAudienceOption;
  contentType: RecordContentFilter;
  currentPage: number;
  totalPages: number;
  onAudienceChange: (value: RecordAudienceOption) => void;
  onContentTypeChange: (value: RecordContentFilter) => void;
  onClearFilters: () => void;
  onPageChange: (page: number) => void;
}

function getCardThemeClasses(theme: RecordSpecimenCard["theme"]): string {
  switch (theme) {
    case "lavender":
      return "bg-[#f3effe] border-[#e2d9fc]";
    case "dark-navy":
      return "bg-[#16245a] border-[#16245a]";
    case "periwinkle":
      return "bg-[#eaf0ff] border-[#d6e1fb]";
    case "white":
    default:
      return "bg-white border-[#e7e3da]";
  }
}

export function RecordsResultsSection({
  items,
  headingLabel,
  countLabel,
  audience,
  contentType,
  currentPage,
  totalPages,
  onAudienceChange,
  onContentTypeChange,
  onClearFilters,
  onPageChange,
}: RecordsResultsSectionProps) {
  const showPageItems = currentPage === 1 && items.length > 0;

  return (
    <section
      className={`${fontInter} w-full bg-[#fffdf8] pb-[90px] pt-[56px] lg:pt-[70px]`}
      aria-label="Help search specimen results"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            className={`${fontPoppins} text-[34px] font-bold leading-none tracking-[-0.045em] text-[#16245a] sm:text-[42px] lg:text-[50px] lg:leading-[50px]`}
          >
            {headingLabel}
          </h2>

          <span className="rounded-full border border-[#16245a] px-[14px] py-2 text-[14px] font-semibold text-[#16245a]">
            {countLabel}
          </span>
        </div>

        <p className="mt-[10px] text-[14.5px] leading-[23.2px] text-[#6a7390]">
          Public educational guidance. Availability of services and actions
          varies by location and authorization.
        </p>

        <div className="mt-[14px] flex items-start gap-[10px]">
          <Image
            src="/help-search-records/icon-specimen-info.svg"
            alt=""
            width={22}
            height={22}
            className="mt-0.5 h-[22px] w-[22px] shrink-0"
          />
          <p className="text-[13.5px] leading-[21.6px] text-[#6b4e00]">
            <strong className="font-bold">Specimen results.</strong> These cards
            show proposed intents from the editorial registry. None is an
            approved, published article yet, so titles are not linked, review
            details are unassigned and audience tags are illustrative.
          </p>
        </div>

        <div className="mt-[22px] flex flex-col gap-6 rounded-[20px] border border-[#e7e3da] bg-white px-[20px] py-[18px]">
          <fieldset>
            <legend className="pb-2 text-[13px] font-semibold text-[#16245a]">
              Audience
            </legend>
            <div className="flex flex-wrap gap-[6px]">
              {RECORD_AUDIENCE_OPTIONS.map((option) => {
                const selected = audience === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onAudienceChange(option)}
                    aria-pressed={selected}
                    className={`min-h-[40px] cursor-pointer rounded-full px-[14px] text-[13.5px] font-semibold transition-colors ${
                      selected
                        ? "bg-[#16245a] text-white"
                        : "bg-[#f6f4ee] text-[#4a5470] hover:bg-[#ebe7dc]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="pb-2 text-[13px] font-semibold text-[#16245a]">
              Content type
            </legend>
            <div className="flex flex-wrap gap-[6px]">
              {RECORD_CONTENT_OPTIONS.map((option) => {
                const selected = contentType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onContentTypeChange(option)}
                    aria-pressed={selected}
                    className={`min-h-[40px] cursor-pointer rounded-full px-[14px] text-[13.5px] font-semibold transition-colors ${
                      selected
                        ? "bg-[#16245a] text-white"
                        : "bg-[#f6f4ee] text-[#4a5470] hover:bg-[#ebe7dc]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-full border border-[#16245a] px-4 text-[13.5px] font-semibold text-[#16245a] transition-colors hover:bg-[#f6f4ee]"
            >
              Clear filters
            </button>
          </div>
        </div>

        <div className="mt-[26px]">
          {showPageItems ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {items.map((card) => {
                if (card.theme === "featured-hero") {
                  return (
                    <article
                      key={card.id}
                      className="relative flex min-h-[480px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#16245a] md:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[702px]"
                      style={{
                        backgroundImage:
                          "linear-gradient(155deg, rgb(118, 87, 232) 7.7%, rgb(22, 36, 90) 92.3%)",
                      }}
                    >
                      <Image
                        src="/help-search-records/featured-records-hero.webp"
                        alt=""
                        fill
                        className="pointer-events-none object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 888px"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          backgroundImage:
                            "linear-gradient(180deg, rgba(22, 36, 90, 0.1) 20%, rgba(17, 28, 72, 0.21) 27.5%, rgba(16, 25, 66, 0.31) 35%, rgba(15, 23, 61, 0.53) 50%, rgba(14, 22, 58, 0.95) 80%)",
                        }}
                      />

                      <div className="relative z-10 flex flex-col p-6 sm:p-[30px]">
                        <span
                          className={`${fontMono} text-[13px] font-bold text-[#b7a6ff]`}
                        >
                          {card.id}
                        </span>
                        <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.72px] text-[#c9d2ee]">
                          {card.eyebrow}
                        </p>
                        <h3
                          className={`${fontPoppins} mt-2 text-[26px] font-semibold leading-[1.25] tracking-[-0.02em] text-white sm:text-[34px] sm:leading-[43.52px]`}
                        >
                          {card.title}
                        </h3>
                        <p className="mt-2 max-w-[620px] text-[15.5px] leading-[25px] text-[#dde3f7] sm:text-[16.5px] sm:leading-[26.4px]">
                          {card.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="inline-flex items-center gap-[6px] rounded-full bg-white/14 px-[10px] py-[5px] text-[12.5px] leading-[20px] text-white">
                            <Image
                              src="/help-search-records/icon-dark-audience.svg"
                              alt=""
                              width={13}
                              height={13}
                              className="h-[13px] w-[13px] shrink-0"
                            />
                            <span>{card.audience}</span>
                          </span>
                          <span className="inline-flex items-center gap-[6px] rounded-full bg-white/14 px-[10px] py-[5px] text-[12.5px] leading-[20px] text-white">
                            <Image
                              src="/help-search-records/icon-dark-country.svg"
                              alt=""
                              width={13}
                              height={13}
                              className="h-[13px] w-[13px] shrink-0"
                            />
                            <span>{card.countryScope}</span>
                          </span>
                          <span className="inline-flex items-center gap-[6px] rounded-full bg-white/14 px-[10px] py-[5px] text-[12.5px] leading-[20px] text-white">
                            <Image
                              src="/help-search-records/icon-dark-date.svg"
                              alt=""
                              width={13}
                              height={13}
                              className="h-[13px] w-[13px] shrink-0"
                            />
                            <span>{card.reviewDate}</span>
                          </span>
                          <span className="inline-flex items-center gap-[6px] rounded-full bg-white/14 px-[10px] py-[5px] text-[12.5px] leading-[20px] text-white">
                            <Image
                              src="/help-search-records/icon-dark-owner.svg"
                              alt=""
                              width={13}
                              height={13}
                              className="h-[13px] w-[13px] shrink-0"
                            />
                            <span>{card.owner}</span>
                          </span>
                        </div>

                        <p className="mt-4 flex items-center gap-[6px] text-[13px] leading-[20.8px] text-[#c9d2ee] opacity-80">
                          <Image
                            src="/help-search-records/icon-card-unpublished-info.svg"
                            alt=""
                            width={14}
                            height={22}
                            className="h-[22px] w-[14px] shrink-0"
                          />
                          <span>
                            Article not yet published — specimen card, no
                            destination link.
                          </span>
                        </p>
                      </div>
                    </article>
                  );
                }

                const isDark = card.theme === "dark-navy";
                const metaPrefix = isDark ? "icon-rc05" : "icon-meta";

                return (
                  <article
                    key={card.id}
                    className={`relative flex min-h-[250px] flex-col rounded-[24px] border p-6 ${getCardThemeClasses(
                      card.theme,
                    )}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className={`${fontMono} text-[13px] font-bold ${
                            isDark ? "text-[#b7a6ff]" : "text-[#7657e8]"
                          }`}
                        >
                          {card.id}
                        </span>
                        <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.72px] text-[#8a92ac]">
                          {card.eyebrow}
                        </p>
                      </div>

                      {card.cardIcon && (
                        <div
                          className={`flex size-[46px] shrink-0 items-center justify-center rounded-[14px] ${
                            isDark ? "bg-white/10" : "bg-[#7657e8]/12"
                          }`}
                        >
                          <Image
                            src={card.cardIcon}
                            alt=""
                            width={22}
                            height={22}
                            className="h-[22px] w-[22px]"
                          />
                        </div>
                      )}
                    </div>

                    <h3
                      className={`${fontPoppins} mt-2 text-[21px] font-semibold leading-[26.88px] ${
                        isDark ? "text-white" : "text-[#16245a]"
                      }`}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={`mt-2 text-[15px] leading-[24px] ${
                        isDark ? "text-[#c9d2ee]" : "text-[#4a5470]"
                      }`}
                    >
                      {card.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <div
                        className={`flex flex-wrap gap-x-3.5 gap-y-1.5 text-[12px] leading-[19.2px] ${
                          isDark ? "text-[#dde3f7]" : "text-[#4a5470]"
                        }`}
                      >
                        <span className="inline-flex items-center gap-[6px]">
                          <Image
                            src={`/help-search-records/${metaPrefix}-audience.svg`}
                            alt=""
                            width={13}
                            height={13}
                            className="h-[13px] w-[13px] shrink-0"
                          />
                          <span>{card.audience}</span>
                        </span>
                        <span className="inline-flex items-center gap-[6px]">
                          <Image
                            src={`/help-search-records/${metaPrefix}-country.svg`}
                            alt=""
                            width={13}
                            height={13}
                            className="h-[13px] w-[13px] shrink-0"
                          />
                          <span>{card.countryScope}</span>
                        </span>
                        <span className="inline-flex items-center gap-[6px]">
                          <Image
                            src={`/help-search-records/${metaPrefix}-date.svg`}
                            alt=""
                            width={13}
                            height={13}
                            className="h-[13px] w-[13px] shrink-0"
                          />
                          <span>{card.reviewDate}</span>
                        </span>
                        <span className="inline-flex items-center gap-[6px]">
                          <Image
                            src={`/help-search-records/${metaPrefix}-owner.svg`}
                            alt=""
                            width={13}
                            height={13}
                            className="h-[13px] w-[13px] shrink-0"
                          />
                          <span>{card.owner}</span>
                        </span>
                      </div>

                      <p
                        className={`mt-2.5 flex items-start gap-[6px] text-[13px] leading-[20.8px] opacity-80 ${
                          isDark ? "text-[#aeb8da]" : "text-[#8a92ac]"
                        }`}
                      >
                        <Image
                          src="/help-search-records/icon-card-unpublished-info.svg"
                          alt=""
                          width={14}
                          height={22}
                          className="mt-0.5 h-[22px] w-[14px] shrink-0"
                        />
                        <span>
                          Article not yet published — specimen card, no
                          destination link.
                        </span>
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-[24px] border border-[#e7e3da] bg-white px-6 py-12 text-center">
              {currentPage > 1 ? (
                <div className="mx-auto max-w-[520px] space-y-3">
                  <p
                    className={`${fontPoppins} text-[17px] font-semibold text-[#16245a]`}
                  >
                    Remaining specimen registry items (RC-11 – RC-12) are
                    awaiting editorial formatting
                  </p>
                  <p className="text-[14px] leading-[22px] text-[#4a5470]">
                    No additional published specimen cards are available on page{" "}
                    {currentPage} yet. Return to page 1 to review the active
                    specimen cards (RC-01 – RC-10).
                  </p>
                  <button
                    type="button"
                    onClick={() => onPageChange(1)}
                    className="mt-2 inline-flex min-h-[42px] cursor-pointer items-center rounded-full bg-[#16245a] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1e3175]"
                  >
                    Back to page 1
                  </button>
                </div>
              ) : (
                <div className="mx-auto max-w-[460px] space-y-3">
                  <p
                    className={`${fontPoppins} text-[17px] font-semibold text-[#16245a]`}
                  >
                    No specimen topics match those filters
                  </p>
                  <p className="text-[14px] leading-[22px] text-[#4a5470]">
                    Try broadening your search terms or clearing active audience
                    and content filters.
                  </p>
                  <button
                    type="button"
                    onClick={onClearFilters}
                    className="mt-2 inline-flex min-h-[42px] cursor-pointer items-center rounded-full border border-[#16245a] bg-white px-5 text-[14px] font-semibold text-[#16245a] transition-colors hover:bg-[#f6f4ee]"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <nav
          aria-label="Results pages"
          className="flex items-center justify-between pt-[26px]"
        >
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage <= 1}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#d6dceb] bg-white px-[18px] text-[14.5px] font-semibold text-[#16245a] transition-colors hover:bg-[#f6f4ee] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Image
              src="/help-search-records/icon-pagination-prev.svg"
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px] shrink-0 rotate-180"
            />
            <span>Previous</span>
          </button>

          <span className="text-[14px] font-semibold text-[#243b73]">
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage >= totalPages}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#d6dceb] bg-white px-[18px] text-[14.5px] font-semibold text-[#16245a] transition-colors hover:bg-[#f6f4ee] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <Image
              src="/help-search-records/icon-pagination-next.svg"
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px] shrink-0"
            />
          </button>
        </nav>

        <div className="pt-7">
          <Link
            href="/help-center"
            className="inline-flex items-center gap-2 border-b-[1.6px] border-[#7657e8] pb-[2px] text-[15px] font-semibold text-[#16245a] transition-colors hover:text-[#7657e8]"
          >
            <span>Back to Help Center</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
