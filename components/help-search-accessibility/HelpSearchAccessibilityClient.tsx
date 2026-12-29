"use client";

import { useMemo, useState } from "react";
import { AccessibilityHero } from "./AccessibilityHero";
import { AccessibilityRelatedGuidance } from "./AccessibilityRelatedGuidance";
import { AccessibilityResultsSection } from "./AccessibilityResultsSection";
import { AccessibilityToolbar } from "./AccessibilityToolbar";
import { AccessNeedsExplorer } from "./AccessNeedsExplorer";
import {
  ACCESSIBILITY_SPECIMEN_ITEMS,
  AccessibilityAudienceOption,
  AccessibilityContentFilter,
  TOTAL_ACCESSIBILITY_RESULTS,
  TextScale,
} from "./data";

const DEFAULT_QUERY = "accessibility";

export function HelpSearchAccessibilityClient() {
  const [inputValue, setInputValue] = useState(DEFAULT_QUERY);
  const [activeQuery, setActiveQuery] = useState(DEFAULT_QUERY);
  const [audience, setAudience] =
    useState<AccessibilityAudienceOption>("All audiences");
  const [contentType, setContentType] =
    useState<AccessibilityContentFilter>("All content");
  const [selectedId, setSelectedId] = useState("AC-01");
  const [currentPage, setCurrentPage] = useState(1);
  const [textScale, setTextScale] = useState<TextScale>("standard");
  const [pauseMotion, setPauseMotion] = useState(false);

  const normalizedQuery = activeQuery.trim().toLowerCase();
  const isDefaultAccessibilityView =
    (normalizedQuery === "" || normalizedQuery === "accessibility") &&
    audience === "All audiences" &&
    contentType === "All content";

  const filteredItems = useMemo(() => {
    return ACCESSIBILITY_SPECIMEN_ITEMS.filter((item) => {
      if (audience !== "All audiences") {
        const matchesAudience =
          item.allAudiences || item.audienceTags.includes(audience);
        if (!matchesAudience) return false;
      }

      if (contentType !== "All content" && item.contentType !== contentType) {
        return false;
      }

      if (normalizedQuery !== "" && normalizedQuery !== "accessibility") {
        const haystack =
          `${item.id} ${item.title} ${item.description} ${item.topicGroup} ${item.contentType} ${item.audience}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) {
          return false;
        }
      }

      return true;
    });
  }, [audience, contentType, normalizedQuery]);

  const selectedItem =
    filteredItems.find((item) => item.id === selectedId) ??
    filteredItems[0] ??
    null;

  const totalPages = isDefaultAccessibilityView ? 2 : 1;

  const headingLabel = normalizedQuery
    ? `Results for ${activeQuery.trim()}`
    : "Results for accessibility";

  const countLabel = isDefaultAccessibilityView
    ? `${TOTAL_ACCESSIBILITY_RESULTS} specimen help results · page ${currentPage} of ${totalPages}`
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

  function handleAudienceChange(value: AccessibilityAudienceOption) {
    setAudience(value);
    setCurrentPage(1);
  }

  function handleContentTypeChange(value: AccessibilityContentFilter) {
    setContentType(value);
    setCurrentPage(1);
  }

  function handleClearFilters() {
    setInputValue(DEFAULT_QUERY);
    setActiveQuery(DEFAULT_QUERY);
    setAudience("All audiences");
    setContentType("All content");
    setSelectedId("AC-01");
    setCurrentPage(1);
  }

  return (
    <>
      <AccessibilityHero
        inputValue={inputValue}
        onInputChange={handleInputChange}
        onSearchSubmit={handleSearchSubmit}
        onResetAccessibility={handleClearFilters}
        pauseMotion={pauseMotion}
      />

      <AccessibilityToolbar
        textScale={textScale}
        onTextScaleChange={setTextScale}
        pauseMotion={pauseMotion}
        onToggleMotion={() => setPauseMotion((prev) => !prev)}
      />

      <AccessibilityResultsSection
        items={filteredItems}
        selectedItem={selectedItem}
        onSelectItem={setSelectedId}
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
        textScale={textScale}
        pauseMotion={pauseMotion}
      />

      <AccessNeedsExplorer pauseMotion={pauseMotion} />

      <AccessibilityRelatedGuidance />
    </>
  );
}
