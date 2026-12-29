"use client";

import Image from "next/image";
import { useState } from "react";
import { SpecimenResultItem } from "./data";
import { fontInter, fontMono, fontPoppins } from "./fonts";

interface ResultsTableProps {
  items: SpecimenResultItem[];
  headingLabel: string;
  countLabel: string;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onClearFilters: () => void;
}

export function ResultsTable({
  items,
  headingLabel,
  countLabel,
  currentPage,
  totalPages,
  onPageChange,
  onClearFilters,
}: ResultsTableProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  function toggleDetails(id: string) {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <div className={`${fontInter} min-w-0 w-full`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          className={`${fontPoppins} text-[28px] font-bold leading-[1.1] tracking-[-1.08px] text-[#16245a] sm:text-[36px]`}
        >
          {headingLabel}
        </h2>
        <p className={`${fontMono} text-[13.5px] font-bold text-[#7657e8]`}>
          {countLabel}
        </p>
      </div>

      <p className="mt-[6px] text-[14px] leading-[22.4px] text-[#6a7390]">
        Public educational guidance. Availability of services and actions varies
        by location and authorization.
      </p>

      <div className="mt-[18px] overflow-hidden rounded-[20px] border border-[#e3e8f2] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="bg-[#16245a] text-[12.5px] font-semibold uppercase tracking-[0.75px] text-white">
                <th className="w-[70px] px-4 py-[14px]">ID</th>
                <th className="min-w-[380px] px-4 py-[14px]">Help topic</th>
                <th className="w-[149px] px-4 py-[14px]">Type</th>
                <th className="w-[136px] px-4 py-[14px]">Audience</th>
                <th className="w-[167px] px-4 py-[14px]">Status</th>
              </tr>
            </thead>
            <tbody>
              {currentPage === 1 && items.length > 0 ? (
                items.map((item, idx) => {
                  const isStriped = idx % 2 === 1;
                  const isExpanded = Boolean(expandedIds[item.id]);
                  const isPublicGuidance =
                    item.contentType === "Public guidance";

                  return (
                    <tr
                      key={item.id}
                      className={`align-top border-t border-[#e3e8f2] ${
                        isStriped ? "bg-[#fafbfe]" : "bg-white"
                      }`}
                    >
                      <td className="px-4 py-[18px]">
                        <span
                          className={`${fontMono} text-[12.5px] font-bold text-[#7657e8]`}
                        >
                          {item.id}
                        </span>
                      </td>

                      <td className="px-4 py-[18px]">
                        <h3
                          className={`${fontPoppins} text-[16.5px] font-semibold leading-[22.275px] text-[#16245a]`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[14.5px] leading-[23.2px] text-[#4a5470]">
                          {item.description}
                        </p>

                        <div className="mt-2">
                          <button
                            type="button"
                            onClick={() => toggleDetails(item.id)}
                            aria-expanded={isExpanded}
                            className="inline-flex min-h-[32px] cursor-pointer items-center gap-[6px] text-[13px] font-semibold text-[#4267d5] transition-opacity hover:opacity-80"
                          >
                            <Image
                              src="/help-search-permissions/icon-scope-toggle.svg"
                              alt=""
                              width={22}
                              height={22}
                              className={`h-[22px] w-[22px] shrink-0 transition-transform ${
                                isExpanded ? "rotate-90" : ""
                              }`}
                            />
                            <span>Scope and review details</span>
                          </button>

                          {isExpanded && (
                            <div className="mt-2 space-y-2 pb-1">
                              <div className="flex flex-wrap gap-2">
                                <span className="inline-flex items-center gap-[6px] rounded-full border border-[#e3e8f2] bg-white px-[10px] py-[5px] text-[12.5px] leading-[20px] text-[#4a5470]">
                                  <Image
                                    src="/help-search-permissions/icon-meta-audience.svg"
                                    alt=""
                                    width={13}
                                    height={13}
                                    className="h-[13px] w-[13px] shrink-0"
                                  />
                                  <span>{item.audience}</span>
                                </span>

                                <span className="inline-flex items-center gap-[6px] rounded-full border border-[#e3e8f2] bg-white px-[10px] py-[5px] text-[12.5px] leading-[20px] text-[#4a5470]">
                                  <Image
                                    src="/help-search-permissions/icon-meta-country.svg"
                                    alt=""
                                    width={13}
                                    height={13}
                                    className="h-[13px] w-[13px] shrink-0"
                                  />
                                  <span>{item.countryScope}</span>
                                </span>

                                <span className="inline-flex items-center gap-[6px] rounded-full border border-[#e3e8f2] bg-white px-[10px] py-[5px] text-[12.5px] leading-[20px] text-[#4a5470]">
                                  <Image
                                    src="/help-search-permissions/icon-meta-date.svg"
                                    alt=""
                                    width={13}
                                    height={13}
                                    className="h-[13px] w-[13px] shrink-0"
                                  />
                                  <span>{item.reviewDate}</span>
                                </span>

                                <span className="inline-flex items-center gap-[6px] rounded-full border border-[#e3e8f2] bg-white px-[10px] py-[5px] text-[12.5px] leading-[20px] text-[#4a5470]">
                                  <Image
                                    src="/help-search-permissions/icon-meta-owner.svg"
                                    alt=""
                                    width={13}
                                    height={13}
                                    className="h-[13px] w-[13px] shrink-0"
                                  />
                                  <span>{item.owner}</span>
                                </span>
                              </div>

                              <p className="flex items-center gap-[6px] text-[13px] leading-[20.8px] text-[#4a5470] opacity-80">
                                <Image
                                  src="/help-search-permissions/icon-meta-info.svg"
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
                          )}
                        </div>
                      </td>

                      <td className="px-4 py-[18px]">
                        <span
                          className={`inline-block whitespace-nowrap rounded-[8px] px-[10px] py-[4px] text-[12.5px] font-semibold leading-normal ${
                            isPublicGuidance
                              ? "bg-[#eaf0ff] text-[#4267d5]"
                              : "bg-[#f3effe] text-[#7657e8]"
                          }`}
                        >
                          {item.contentType}
                        </span>
                        <p className="mt-1.5 whitespace-nowrap text-[12.083px] leading-[19.333px] text-[#8a92ac]">
                          {item.topicTag}
                        </p>
                      </td>

                      <td className="px-4 py-[18px]">
                        <p className="text-[13.5px] leading-[21.6px] text-[#4a5470]">
                          {item.audience}
                        </p>
                      </td>

                      <td className="px-4 py-[18px]">
                        <span className="inline-flex items-center gap-[6px] whitespace-nowrap rounded-full bg-[#fff5d6] px-[10px] py-[5px] text-[12px] font-semibold text-[#8a6a12]">
                          <span className="h-[7px] w-[7px] rounded-full bg-[#e0a800]" />
                          <span>{item.status}</span>
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr className="border-t border-[#e3e8f2]">
                  <td colSpan={5} className="px-6 py-12 text-center">
                    {currentPage > 1 ? (
                      <div className="mx-auto max-w-[520px] space-y-3">
                        <p
                          className={`${fontPoppins} text-[16px] font-semibold text-[#16245a]`}
                        >
                          Remaining specimen registry items (PM-11 – PM-12) are
                          awaiting editorial formatting
                        </p>
                        <p className="text-[14px] leading-[22px] text-[#4a5470]">
                          No additional published specimen cards are available
                          on page {currentPage} yet. Return to page 1 to review
                          the active specimen results (PM-01 – PM-10).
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
                          className={`${fontPoppins} text-[16px] font-semibold text-[#16245a]`}
                        >
                          No specimen topics match those filters
                        </p>
                        <p className="text-[14px] leading-[22px] text-[#4a5470]">
                          Try broadening your topic keywords or clearing active
                          audience and content filters.
                        </p>
                        <button
                          type="button"
                          onClick={onClearFilters}
                          className="mt-2 inline-flex min-h-[42px] cursor-pointer items-center rounded-full border border-[#d6dceb] bg-white px-5 text-[14px] font-semibold text-[#16245a] transition-colors hover:bg-[#eef2fa]"
                        >
                          Reset filters
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <nav
        aria-label="Results pages"
        className="flex items-center justify-between pt-[26px]"
      >
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#d6dceb] bg-white px-[18px] text-[14.5px] font-semibold text-[#16245a] transition-colors hover:bg-[#f6f9fc] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Image
            src="/help-search-permissions/icon-pagination-prev.svg"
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
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#d6dceb] bg-white px-[18px] text-[14.5px] font-semibold text-[#16245a] transition-colors hover:bg-[#f6f9fc] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span>Next</span>
          <Image
            src="/help-search-permissions/icon-pagination-next.svg"
            alt=""
            width={22}
            height={22}
            className="h-[22px] w-[22px] shrink-0"
          />
        </button>
      </nav>
    </div>
  );
}
