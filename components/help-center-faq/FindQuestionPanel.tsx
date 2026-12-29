"use client";

import { Search } from "lucide-react";
import { useFaqFilter } from "./FaqFilterContext";
import { HELP_CATEGORIES, QUESTION_COUNT } from "./questions";
import { POPPINS } from "./shared";

const OPTIONS = [
  { id: null, label: "All questions", count: QUESTION_COUNT },
  ...HELP_CATEGORIES.map((category) => ({
    id: category.id,
    label: category.title,
    count: category.questions.length,
  })),
];

export default function FindQuestionPanel() {
  const { query, setQuery, categoryId, setCategoryId, reset, results } = useFaqFilter();
  const shown = results.reduce((total, category) => total + category.questions.length, 0);

  return (
    <form
      role="search"
      aria-labelledby="find-question-title"
      onSubmit={(event) => event.preventDefault()}
      className="rounded-[28px] border border-[#E6E8F2] bg-[#F6F9FC] p-[24px] lg:[@media(min-height:830px)]:sticky lg:[@media(min-height:830px)]:top-[133px]"
    >
      <h2
        id="find-question-title"
        className={`${POPPINS} text-[20px] font-semibold leading-[30px] text-[#16245A]`}
      >
        Find a question
      </h2>
      <label
        htmlFor="help-faq-query"
        className="mt-[14px] block text-[14px] font-semibold leading-[24px] text-[#16245A]"
      >
        Filter help questions
      </label>
      <div className="mt-[8px] flex h-[52px] items-center gap-[11px] rounded-[16px] border border-[#E0E3EF] bg-white px-[16px] focus-within:border-[#7657E8] focus-within:ring-2 focus-within:ring-[#7657E8]/25">
        <Search className="h-[16px] w-[16px] shrink-0 text-[#4A5270]" strokeWidth={2} aria-hidden="true" />
        <input
          id="help-faq-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Enter a topic word"
          aria-describedby="help-faq-hint"
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#16245A] outline-none placeholder:text-[#667085]"
        />
      </div>
      <p id="help-faq-hint" className="mt-[7px] text-[12.5px] leading-[20px] text-[#667085]">
        Use general topic words only. Do not enter health details, identifiers
        or passwords.
      </p>

      <div role="group" aria-labelledby="help-faq-category-label">
        <p
          id="help-faq-category-label"
          className="mt-[14px] text-[14px] font-semibold leading-[24px] text-[#16245A]"
        >
          Filter by category
        </p>
        <div className="mt-[8px] flex flex-col">
          {OPTIONS.map((option) => {
            const isActive = categoryId === option.id;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setCategoryId(option.id)}
                className={`flex h-[44px] cursor-pointer items-center justify-between gap-[10px] rounded-[13px] px-[14px] text-left text-[14.5px] transition-colors ${
                  isActive
                    ? "bg-[#16245A] font-semibold text-white"
                    : "text-[#4A5270] hover:bg-white"
                }`}
              >
                {option.label}
                <span
                  className={`rounded-full border px-[9px] text-[12px] font-semibold leading-[19px] ${
                    isActive
                      ? "border-transparent bg-white/20"
                      : "border-[#E6E8F2] bg-white text-[#667085]"
                  }`}
                >
                  {option.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-[16px] border-t border-[#E0E3EF] pt-[14px]">
        <p role="status" className="text-[13.5px] leading-[22px] text-[#4A5270]">
          Showing {shown} of {QUESTION_COUNT} questions.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-[9px] h-[40px] cursor-pointer rounded-[12px] border border-[#E0E3EF] bg-white px-[14px] text-[13.5px] font-semibold text-[#16245A] transition-colors hover:border-[#B9A8F6]"
        >
          Reset filters
        </button>
      </div>
    </form>
  );
}
