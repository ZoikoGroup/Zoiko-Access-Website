"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { Search } from "lucide-react";
import { MONO } from "./shared";
import { useTopicSearch } from "./TopicSearchContext";

export default function TopicSearchBar() {
  const { query, setQuery, results } = useTopicSearch();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
      if (
        event.target instanceof Element &&
        event.target.closest("input, textarea, select, [contenteditable]")
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const showResults = (event: FormEvent) => {
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById("topics")
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="flow-root w-full bg-white px-5 pb-[46px] sm:px-8 lg:px-[50px]">
      <form
        role="search"
        onSubmit={showResults}
        className="relative z-10 mx-auto -mt-[38px] w-full max-w-[1340px] rounded-[18px] border border-[#ECEDF3] bg-white p-[14px] shadow-[0_24px_48px_-12px_rgba(15,18,34,0.18)]"
      >
        <div className="flex h-[54px] items-center gap-[13px] rounded-[12px] border border-[#ECEDF3] bg-[#FBFBFD] px-[15px] focus-within:border-[#6D4AFF] focus-within:ring-2 focus-within:ring-[#6D4AFF]/25">
          <Search
            className="h-[20px] w-[20px] shrink-0 text-[#6B7190]"
            strokeWidth={1.8}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics or published references"
            aria-label="Search topics or published references"
            aria-describedby="topic-search-hint"
            aria-keyshortcuts="/"
            autoComplete="off"
            className="h-full min-w-0 flex-1 bg-transparent text-[16px] text-[#0F1222] outline-none placeholder:text-[#6B7190]"
          />
          <kbd
            aria-hidden="true"
            className={`${MONO} hidden h-[23px] w-[23px] items-center justify-center rounded-[6px] border border-[#E4E6EE] bg-white text-[12px] text-[#4A5068] sm:flex`}
          >
            /
          </kbd>
        </div>
        <div className="mt-[12px] flex flex-wrap items-center justify-between gap-x-[16px] gap-y-[4px] px-[4px] text-[13px] leading-[21px]">
          <p id="topic-search-hint" className="text-[#6B7190]">
            Use technical topic names. Do not enter patient details, credentials
            or confidential information.
          </p>
          <p role="status" className="font-semibold text-[#0F1222]">
            {results.length} {results.length === 1 ? "topic" : "topics"}
          </p>
        </div>
      </form>
    </div>
  );
}
