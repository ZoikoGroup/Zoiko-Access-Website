"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AUDIENCE_OPTIONS,
  AudienceOption,
  CONTENT_TYPE_OPTIONS,
  ContentFilterOption,
} from "./data";
import { fontInter } from "./fonts";

interface RefineSidebarProps {
  audience: AudienceOption;
  contentType: ContentFilterOption;
  onAudienceChange: (value: AudienceOption) => void;
  onContentTypeChange: (value: ContentFilterOption) => void;
  onClearFilters: () => void;
}

export function RefineSidebar({
  audience,
  contentType,
  onAudienceChange,
  onContentTypeChange,
  onClearFilters,
}: RefineSidebarProps) {
  return (
    <aside
      className={`${fontInter} flex w-full flex-col gap-[14px]`}
      aria-label="Refine results and context"
    >
      <div className="rounded-[18px] border border-[#e3e8f2] bg-[#f6f9fc] p-[20px]">
        <h2 className="text-[15px] font-bold uppercase tracking-[1.2px] text-[#6a7390]">
          Refine results
        </h2>

        <div className="mt-3 flex flex-col gap-3">
          <div>
            <label
              htmlFor="audience-filter"
              className="block text-[13px] font-semibold text-[#16245a]"
            >
              Audience
            </label>
            <div className="relative mt-[6px]">
              <select
                id="audience-filter"
                value={audience}
                onChange={(e) =>
                  onAudienceChange(e.target.value as AudienceOption)
                }
                className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d6dceb] bg-white pl-[14px] pr-10 text-[15px] text-[#16245a] focus:border-[#7657e8] focus:outline-none"
              >
                {AUDIENCE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
                <Image
                  src="/help-search-permissions/icon-dropdown-caret.webp"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 object-contain"
                />
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="content-type-filter"
              className="block text-[13px] font-semibold text-[#16245a]"
            >
              Content type
            </label>
            <div className="relative mt-[6px]">
              <select
                id="content-type-filter"
                value={contentType}
                onChange={(e) =>
                  onContentTypeChange(e.target.value as ContentFilterOption)
                }
                className="min-h-[46px] w-full appearance-none rounded-[12px] border border-[#d6dceb] bg-white pl-[14px] pr-10 text-[15px] text-[#16245a] focus:border-[#7657e8] focus:outline-none"
              >
                {CONTENT_TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
                <Image
                  src="/help-search-permissions/icon-dropdown-caret.webp"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 object-contain"
                />
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClearFilters}
            className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-[#d6dceb] bg-white px-[18px] text-[14px] font-semibold text-[#16245a] transition-colors hover:bg-[#eef2fa]"
          >
            Clear filters
          </button>
        </div>
      </div>

      <div className="rounded-[18px] border border-[#f3dfa6] bg-[#fff8e6] p-[20px]">
        <p className="pb-1 text-[13.5px] font-bold leading-[21.6px] text-[#6b4e00]">
          Specimen results
        </p>
        <p className="text-[13.5px] leading-[21.6px] text-[#6b4e00]">
          These cards show proposed intents from the editorial registry. None is
          an approved, published article yet, so titles are not linked, review
          details are unassigned and audience tags are illustrative.
        </p>
      </div>

      <Link
        href="/help-center"
        className="flex min-h-[54px] w-full items-center justify-between gap-[10px] rounded-[18px] bg-[#16245a] px-[20px] py-[16px] text-[15px] font-semibold text-white transition-colors hover:bg-[#1e3175]"
      >
        <span>Back to Help Center</span>
        <Image
          src="/help-search-permissions/icon-sidebar-back.svg"
          alt=""
          width={22}
          height={22}
          className="h-[22px] w-[22px] shrink-0"
        />
      </Link>
    </aside>
  );
}
