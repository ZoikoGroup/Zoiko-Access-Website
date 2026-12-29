"use client";

import { useMemo, useState } from "react";
import {
  RECORD_SPECIMEN_CARDS,
  RecordAudienceOption,
  RecordContentFilter,
  TOTAL_RECORD_REGISTRY_COUNT,
} from "./data";
import { FloatingSearchBar } from "./FloatingSearchBar";
import { RecordConceptsSection } from "./RecordConceptsSection";
import { RecordsHero } from "./RecordsHero";
import { RecordsRelatedGuidance } from "./RecordsRelatedGuidance";
import { RecordsResultsSection } from "./RecordsResultsSection";

const DEFAULT_QUERY = "records";

export function HelpSearchRecordsClient() {
  const [inputValue, setInputValue] = useState(DEFAULT_QUERY);
  const [activeQuery, setActiveQuery] = useState(DEFAULT_QUERY);
  const [audience, setAudience] =
    useState<RecordAudienceOption>("All audiences");
  const [contentType, setContentType] =
    useState<RecordContentFilter>("All content");
  const [currentPage, setCurrentPage] = useState(1);

  const normalizedQuery = activeQuery.trim().toLowerCase();
  const isDefaultRecordsView =
    (normalizedQuery === "" || normalizedQuery === "records") &&
    audience === "All audiences" &&
    contentType === "All content";

  const filteredItems = useMemo(() => {
    return RECORD_SPECIMEN_CARDS.filter((item) => {
      if (audience !== "All audiences") {
        const matchesAudience =
          item.allAudiences || item.audienceTags.includes(audience);
        if (!matchesAudience) return false;
      }

      if (contentType !== "All content" && item.contentType !== contentType) {
        return false;
      }

      if (normalizedQuery !== "" && normalizedQuery !== "records") {
        const haystack =
          `${item.id} ${item.title} ${item.description} ${item.eyebrow} ${item.contentType} ${item.audience}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [audience, contentType, normalizedQuery]);

  const totalPages = isDefaultRecordsView ? 2 : 1;

  const headingLabel = normalizedQuery
    ? `Results for ${activeQuery.trim()}`
    : "Results for records";

  const countLabel = isDefaultRecordsView
    ? `${TOTAL_RECORD_REGISTRY_COUNT} specimen help results · page ${currentPage} of ${totalPages}`
    : `${filteredItems.length} specimen help ${
        filteredItems.length === 1 ? "result" : "results"
      } · page ${currentPage} of ${totalPages}`;

  function handleSearchSubmit() {
    setActiveQuery(inputValue);
    setCurrentPage(1);
  }

  function handleInputChange(value: string) {
    setInputValue(value);
    setActiveQuery(value);
    setCurrentPage(1);
  }

  function handleAudienceChange(value: RecordAudienceOption) {
    setAudience(value);
    setCurrentPage(1);
  }

  function handleContentTypeChange(value: RecordContentFilter) {
    setContentType(value);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setInputValue(DEFAULT_QUERY);
    setActiveQuery(DEFAULT_QUERY);
    setAudience("All audiences");
    setContentType("All content");
    setCurrentPage(1);
  }

  return (
    <>
      <RecordsHero />

      <FloatingSearchBar
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onSearchSubmit={handleSearchSubmit}
        onResetRecords={handleClearFilters}
      />

      <RecordsResultsSection
        items={filteredItems}
        headingLabel={headingLabel}
        countLabel={countLabel}
        audience={audience}
        contentType={contentType}
        currentPage={currentPage}
        totalPages={totalPages}
        onAudienceChange={handleAudienceChange}
        onContentTypeChange={handleContentTypeChange}
        onClearFilters={handleClearFilters}
        onPageChange={setCurrentPage}
      />

      <RecordConceptsSection />

      <RecordsRelatedGuidance />
    </>
  );
}
