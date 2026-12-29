"use client";

import type { FormEvent } from "react";
import { Search } from "lucide-react";
import { CONTAINER, POPPINS } from "./shared";
import { useTopicFilter } from "./TopicFilterContext";
import { AUDIENCES, HELP_TOPICS } from "./topics";

const AUDIENCE_OPTIONS = [{ id: null, label: "All topics" }, ...AUDIENCES];

export default function FindTopicPanel() {
  const { query, setQuery, audience, setAudience, reset, results } = useTopicFilter();

  const showResults = (event: FormEvent) => {
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("browse-topics")
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <section
      id="find-topic"
      aria-labelledby="find-topic-title"
      className={`${CONTAINER} scroll-mt-[84px] lg:scroll-mt-[133px]`}
    >
      <form
        role="search"
        onSubmit={showResults}
        className="rounded-[28px] border border-[#E6E8F2] bg-white px-[20px] py-[28px] shadow-[0_32px_64px_-20px_rgba(22,36,90,0.25)] sm:px-[32px] sm:pb-[30px] sm:pt-[32px]"
      >
        <h2
          id="find-topic-title"
          className={`${POPPINS} text-[26px] font-bold leading-[39px] tracking-[-0.02em] text-[#16245A]`}
        >
          Find a topic
        </h2>

        <div className="mt-[14px] flex flex-col gap-[12px] sm:flex-row sm:items-end">
          <div className="flex-1">
            <label
              htmlFor="help-topic-query"
              className="text-[14.5px] font-semibold leading-[24px] text-[#16245A]"
            >
              Filter help topics
            </label>
            <div className="mt-[8px] flex h-[58px] items-center gap-[13px] rounded-[16px] border border-[#E6E8F2] bg-[#F6F9FC] px-[18px] focus-within:border-[#7657E8] focus-within:ring-2 focus-within:ring-[#7657E8]/25">
              <Search
                className="h-[19px] w-[19px] shrink-0 text-[#4A5270]"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                id="help-topic-query"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Enter a topic name, such as referrals or permissions"
                aria-describedby="help-topic-hint"
                autoComplete="off"
                className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#16245A] outline-none placeholder:text-[#667085]"
              />
            </div>
            <p id="help-topic-hint" className="mt-[8px] text-[13px] leading-[20px] text-[#667085]">
              Use general topic words only. Do not enter health details, account
              information or passwords.
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="h-[58px] shrink-0 cursor-pointer rounded-[16px] border border-[#E6E8F2] bg-white px-[20px] text-[14.5px] font-semibold text-[#16245A] transition-colors hover:border-[#B9A8F6]"
          >
            Show all topics
          </button>
        </div>

        <div role="group" aria-labelledby="help-audience-label" className="mt-[20px]">
          <p
            id="help-audience-label"
            className="text-[14.5px] font-semibold leading-[24px] text-[#16245A]"
          >
            Filter by audience (optional)
          </p>
          <div className="mt-[10px] flex flex-wrap gap-[7px]">
            {AUDIENCE_OPTIONS.map((option) => {
              const isActive = audience === option.id;
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setAudience(option.id)}
                  className={`h-[44px] cursor-pointer rounded-full border px-[18px] text-[14px] font-semibold transition-colors ${
                    isActive
                      ? "border-[#16245A] bg-[#16245A] text-white"
                      : "border-[#E6E8F2] bg-white text-[#4A5270] hover:border-[#B9A8F6]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-[14px] flex flex-wrap items-center justify-between gap-x-[16px] gap-y-[6px] text-[13px] leading-[20px]">
          <p className="text-[#667085]">
            This filter changes the topics shown, not your permissions or
            eligibility.
          </p>
          <p role="status" className="font-semibold text-[#16245A]">
            Showing {results.length} of {HELP_TOPICS.length} topics.
          </p>
        </div>
      </form>
    </section>
  );
}
