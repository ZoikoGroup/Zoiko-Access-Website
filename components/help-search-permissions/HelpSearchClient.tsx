"use client";

import { useMemo, useState } from "react";
import {
  AudienceOption,
  ContentFilterOption,
  SPECIMEN_RESULTS,
  TOTAL_REGISTRY_RESULTS,
} from "./data";
import { HeroSearch } from "./HeroSearch";
import { NotAPathBanner } from "./NotAPathBanner";
import { PermissionConceptsTable } from "./PermissionConceptsTable";
import { RefineSidebar } from "./RefineSidebar";
import { RelatedGuidance } from "./RelatedGuidance";
import { ResultsTable } from "./ResultsTable";

const DEFAULT_QUERY = "permissions";

export function HelpSearchClient() {
  const [inputValue, setInputValue] = useState(DEFAULT_QUERY);
  const [activeQuery, setActiveQuery] = useState(DEFAULT_QUERY);
  const [audience, setAudience] = useState<AudienceOption>("All audiences");
  const [contentType, setContentType] =
    useState<ContentFilterOption>("All content");
  const [currentPage, setCurrentPage] = useState(1);

  const normalizedQuery = activeQuery.trim().toLowerCase();
  const isDefaultPermissionsView =
    (normalizedQuery === "" || normalizedQuery === "permissions") &&
    audience === "All audiences" &&
    contentType === "All content";

  const filteredItems = useMemo(() => {
    return SPECIMEN_RESULTS.filter((item) => {
      if (audience !== "All audiences") {
        const matchesAudience =
          item.allAudiences || item.audienceTags.includes(audience);
        if (!matchesAudience) return false;
      }

      if (contentType !== "All content" && item.contentType !== contentType) {
        return false;
      }

      if (normalizedQuery !== "" && normalizedQuery !== "permissions") {
        const haystack =
          `${item.id} ${item.title} ${item.description} ${item.topicTag} ${item.contentType} ${item.audience}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [audience, contentType, normalizedQuery]);

  const totalPages = isDefaultPermissionsView ? 2 : 1;

  const headingLabel = normalizedQuery
    ? `Results for ${activeQuery.trim()}`
    : "Results for permissions";

  const countLabel = isDefaultPermissionsView
    ? `${TOTAL_REGISTRY_RESULTS} specimen help results · page ${currentPage} of ${totalPages}`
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

  function handleAudienceChange(value: AudienceOption) {
    setAudience(value);
    setCurrentPage(1);
  }

  function handleContentTypeChange(value: ContentFilterOption) {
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
      <HeroSearch
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onSearchSubmit={handleSearchSubmit}
        onResetPermissions={handleClearFilters}
      />

      <NotAPathBanner />

      <section
        className="w-full bg-white py-[50px]"
        aria-label="Help search specimen results"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[50px]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)] xl:gap-[40px]">
            <RefineSidebar
              audience={audience}
              contentType={contentType}
              onAudienceChange={handleAudienceChange}
              onContentTypeChange={handleContentTypeChange}
              onClearFilters={handleClearFilters}
            />

            <ResultsTable
              items={filteredItems}
              headingLabel={headingLabel}
              countLabel={countLabel}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              onClearFilters={handleClearFilters}
            />
          </div>
        </div>
      </section>

      <PermissionConceptsTable />

      <RelatedGuidance />
    </>
  );
}
