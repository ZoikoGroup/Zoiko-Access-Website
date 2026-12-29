"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ACCESSIBILITY_AUDIENCE_OPTIONS,
  ACCESSIBILITY_CONTENT_OPTIONS,
  AccessibilityAudienceOption,
  AccessibilityContentFilter,
  AccessibilitySpecimenItem,
  TextScale,
} from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

interface AccessibilityResultsSectionProps {
  items: AccessibilitySpecimenItem[];
  selectedItem: AccessibilitySpecimenItem | null;
  onSelectItem: (id: string) => void;
  headingLabel: string;
  countLabel: string;
  audience: AccessibilityAudienceOption;
  contentType: AccessibilityContentFilter;
  currentPage: number;
  totalPages: number;
  onAudienceChange: (value: AccessibilityAudienceOption) => void;
  onContentTypeChange: (value: AccessibilityContentFilter) => void;
  onClearFilters: () => void;
  onPageChange: (page: number) => void;
  textScale: TextScale;
  pauseMotion: boolean;
}

function getPreviewCopyScale(scale: TextScale): {
  title: string;
  body: string;
  rowTitle: string;
} {
  switch (scale) {
    case "large":
      return {
        title: "text-[28px] sm:text-[34px] leading-[1.18]",
        body: "text-[18.5px] sm:text-[19.5px] leading-[31px]",
        rowTitle: "text-[17.5px] sm:text-[18px] leading-[24px]",
      };
    case "largest":
      return {
        title: "text-[31px] sm:text-[38px] leading-[1.16]",
        body: "text-[20px] sm:text-[21.5px] leading-[34px]",
        rowTitle: "text-[18.5px] sm:text-[19.5px] leading-[26px]",
      };
    case "standard":
    default:
      return {
        title: "text-[26px] sm:text-[30.4px] leading-[34.96px]",
        body: "text-[16.5px] sm:text-[17.6px] leading-[29.04px]",
        rowTitle: "text-[15.5px] sm:text-[16.64px] leading-[21.632px]",
      };
  }
}

export function AccessibilityResultsSection({
  items,
  selectedItem,
  onSelectItem,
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
  textScale,
  pauseMotion,
}: AccessibilityResultsSectionProps) {
  const scaleStyles = getPreviewCopyScale(textScale);
  const showPageItems = currentPage === 1 && items.length > 0;
  const activePreview = selectedItem ?? items[0] ?? null;

  return (
    <section
      className={`${fontInter} w-full bg-white pb-[70px] pt-[50px] lg:pb-[90px]`}
      aria-label="Help search specimen results"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2
            className={`${fontPoppins} text-[36px] font-extrabold leading-none tracking-[-0.045em] text-[#0c0482] sm:text-[46px] lg:text-[54px] lg:leading-[54px]`}
          >
            {headingLabel}
          </h2>

          <span className="rounded-[10px] bg-[#936afc] px-[14px] py-[9px] text-[14px] font-bold text-white">
            {countLabel}
          </span>
        </div>

        <p className="mt-[10px] text-[15px] leading-[24px] text-[#2e3550]">
          Public educational guidance. Availability of services and actions
          varies by location and authorization.
        </p>

        <div className="mt-3 rounded-r-[12px] border-l-4 border-[#e0a800] bg-[#fff8e6] px-4 py-3">
          <p className="text-[14px] leading-[22.4px] text-[#5c4300]">
            <strong className="font-bold">Specimen results.</strong> These cards
            show proposed intents from the editorial registry. None is an
            approved, published article yet, so titles are not linked, review
            details are unassigned and audience tags are illustrative.
            Accessibility articles must state their actually tested scope and
            known limitations before publication.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-end gap-5 lg:gap-[28px]">
          <fieldset>
            <legend className="pb-2 text-[13px] font-semibold text-[#0c0482]">
              Audience
            </legend>
            <div className="flex flex-wrap overflow-hidden rounded-[12px] border-[1.6px] border-[#0c0482]">
              {ACCESSIBILITY_AUDIENCE_OPTIONS.map((option, idx) => {
                const selected = audience === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onAudienceChange(option)}
                    className={`min-h-[42px] cursor-pointer px-[14px] text-[13.5px] font-semibold ${
                      idx > 0 ? "border-l-[1.6px] border-[#0c0482]" : ""
                    } ${
                      selected
                        ? "bg-[#0c0482] text-white"
                        : "bg-white text-[#0c0482] hover:bg-[#f3effe]"
                    } ${pauseMotion ? "" : "transition-colors"}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="pb-2 text-[13px] font-semibold text-[#0c0482]">
              Content type
            </legend>
            <div className="flex flex-wrap overflow-hidden rounded-[12px] border-[1.6px] border-[#0c0482]">
              {ACCESSIBILITY_CONTENT_OPTIONS.map((option, idx) => {
                const selected = contentType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onContentTypeChange(option)}
                    className={`min-h-[42px] cursor-pointer px-[14px] text-[13.5px] font-semibold ${
                      idx > 0 ? "border-l-[1.6px] border-[#0c0482]" : ""
                    } ${
                      selected
                        ? "bg-[#0c0482] text-white"
                        : "bg-white text-[#0c0482] hover:bg-[#f3effe]"
                    } ${pauseMotion ? "" : "transition-colors"}`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={onClearFilters}
            className={`inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-[12px] bg-[#936afc] px-4 text-[13.5px] font-semibold text-[#0c0482] hover:bg-[#8255f5] ${
              pauseMotion ? "" : "transition-colors"
            }`}
          >
            Clear filters
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-7 lg:grid-cols-[623.2fr_688.8fr]">
          <div>
            {showPageItems ? (
              <ul className="space-y-2">
                {items.map((item) => {
                  const isActive = activePreview?.id === item.id;

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-current={isActive ? "true" : undefined}
                        onClick={() => onSelectItem(item.id)}
                        className={`grid w-full cursor-pointer grid-cols-[62px_minmax(0,1fr)_28px] items-center gap-[14px] rounded-[16px] border-[1.6px] px-4 py-[14px] text-left ${
                          isActive
                            ? "border-[#0c0482] bg-[#0c0482]"
                            : "border-[#e3e8f2] bg-white hover:border-[#936afc]"
                        } ${pauseMotion ? "" : "transition-colors"}`}
                      >
                        <span
                          className={`${fontMono} flex h-[26.8px] items-center justify-center rounded-[8px] text-[12.48px] font-bold ${
                            isActive
                              ? "bg-[#936afc] text-[#0c0482]"
                              : "bg-[#f3effe] text-[#7657e8]"
                          }`}
                        >
                          {item.id}
                        </span>

                        <span
                          className={`${fontPoppins} ${scaleStyles.rowTitle} font-semibold ${
                            isActive ? "text-white" : "text-[#0c0482]"
                          }`}
                        >
                          {item.title}
                        </span>

                        <span
                          aria-hidden="true"
                          className={`text-right text-[16px] ${
                            isActive
                              ? "text-[#936afc]"
                              : "text-[#0c0482] opacity-50"
                          }`}
                        >
                          →
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="rounded-[20px] border-[1.6px] border-[#e3e8f2] bg-white px-6 py-10 text-center">
                {currentPage > 1 ? (
                  <div className="mx-auto max-w-[460px] space-y-3">
                    <p
                      className={`${fontPoppins} text-[16px] font-semibold text-[#0c0482]`}
                    >
                      Remaining specimen registry items (AC-11 – AC-12) are
                      awaiting tested scope assignment
                    </p>
                    <p className="text-[14px] leading-[22px] text-[#2e3550]">
                      Return to page 1 to inspect the active specimen list
                      (AC-01 – AC-10).
                    </p>
                    <button
                      type="button"
                      onClick={() => onPageChange(1)}
                      className="mt-2 inline-flex min-h-[42px] cursor-pointer items-center rounded-full bg-[#0c0482] px-5 text-[14px] font-semibold text-white"
                    >
                      Back to page 1
                    </button>
                  </div>
                ) : (
                  <div className="mx-auto max-w-[440px] space-y-3">
                    <p
                      className={`${fontPoppins} text-[16px] font-semibold text-[#0c0482]`}
                    >
                      No specimen topics match those filters
                    </p>
                    <p className="text-[14px] leading-[22px] text-[#2e3550]">
                      Try broadening your topic keywords or clearing active
                      filters.
                    </p>
                    <button
                      type="button"
                      onClick={onClearFilters}
                      className="mt-2 inline-flex min-h-[42px] cursor-pointer items-center rounded-[12px] bg-[#936afc] px-5 text-[14px] font-semibold text-[#0c0482]"
                    >
                      Reset filters
                    </button>
                  </div>
                )}
              </div>
            )}

            <nav
              aria-label="Results pages"
              className="flex items-center justify-between pt-[26px]"
            >
              <button
                type="button"
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage <= 1}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#d6dceb] bg-white px-[18px] text-[14.5px] font-semibold text-[#16245a] hover:bg-[#f3effe] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Image
                  src="/help-search-accessibility/icon-pagination-prev.svg"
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
                onClick={() =>
                  onPageChange(Math.min(totalPages, currentPage + 1))
                }
                disabled={currentPage >= totalPages}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#d6dceb] bg-white px-[18px] text-[14.5px] font-semibold text-[#16245a] hover:bg-[#f3effe] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <span>Next</span>
                <Image
                  src="/help-search-accessibility/icon-pagination-next.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] shrink-0"
                />
              </button>
            </nav>

            <div className="pt-[26px]">
              <Link
                href="/help-center"
                className="inline-flex items-center text-[15px] font-bold text-[#0c0482] underline underline-offset-4 hover:text-[#7657e8]"
              >
                Back to Help Center
              </Link>
            </div>
          </div>

          <div
            aria-live="polite"
            className="min-h-[420px] rounded-[26px] bg-[#f3effe] p-6 sm:p-[30px]"
          >
            {activePreview ? (
              <>
                <div className="flex size-[72px] items-center justify-center rounded-[22px] bg-[#0c0482]">
                  <Image
                    src="/help-search-accessibility/icon-preview-ac01.svg"
                    alt=""
                    width={34}
                    height={34}
                    className="h-[34px] w-[34px]"
                  />
                </div>

                <div className="mt-[18px] flex flex-wrap gap-2">
                  {[
                    activePreview.id,
                    activePreview.contentType,
                    activePreview.topicGroup,
                    activePreview.intentTier,
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[8px] bg-white px-[10px] py-[5px] text-[12.48px] font-bold uppercase tracking-[0.4992px] text-[#7657e8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3
                  className={`${fontPoppins} ${scaleStyles.title} mt-[14px] font-extrabold tracking-[-0.608px] text-[#0c0482]`}
                >
                  {activePreview.title}
                </h3>

                <p className={`mt-3 ${scaleStyles.body} text-[#2e3550]`}>
                  {activePreview.description}
                </p>

                <div className="mt-[18px] flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[5px] text-[12.8px] leading-[20.48px] text-[#2e3550]">
                    <Image
                      src="/help-search-accessibility/icon-meta-audience.svg"
                      alt=""
                      width={13}
                      height={13}
                      className="h-[13px] w-[13px] shrink-0"
                    />
                    <span>{activePreview.audience}</span>
                  </span>

                  <span className="inline-flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[5px] text-[12.8px] leading-[20.48px] text-[#2e3550]">
                    <Image
                      src="/help-search-accessibility/icon-meta-country.svg"
                      alt=""
                      width={13}
                      height={13}
                      className="h-[13px] w-[13px] shrink-0"
                    />
                    <span>{activePreview.countryScope}</span>
                  </span>

                  <span className="inline-flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[5px] text-[12.8px] leading-[20.48px] text-[#2e3550]">
                    <Image
                      src="/help-search-accessibility/icon-meta-date.svg"
                      alt=""
                      width={13}
                      height={13}
                      className="h-[13px] w-[13px] shrink-0"
                    />
                    <span>{activePreview.reviewDate}</span>
                  </span>

                  <span className="inline-flex items-center gap-[6px] rounded-full bg-white px-[10px] py-[5px] text-[12.8px] leading-[20.48px] text-[#2e3550]">
                    <Image
                      src="/help-search-accessibility/icon-meta-owner.svg"
                      alt=""
                      width={13}
                      height={13}
                      className="h-[13px] w-[13px] shrink-0"
                    />
                    <span>{activePreview.owner}</span>
                  </span>
                </div>

                <p className="mt-4 flex items-center gap-[6px] text-[13.12px] leading-[20.992px] text-[#5b6380]">
                  <Image
                    src="/help-search-accessibility/icon-meta-info.svg"
                    alt=""
                    width={14}
                    height={22}
                    className="h-[22px] w-[14px] shrink-0"
                  />
                  <span>
                    Article not yet published — specimen card, no destination
                    link.
                  </span>
                </p>
              </>
            ) : (
              <p className="text-[15px] text-[#2e3550]">
                Select a specimen card from the list or adjust your filters to
                preview its scope details.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
