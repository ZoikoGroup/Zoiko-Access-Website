"use client";

import { useRef, useState } from "react";
import { isReferralSearch } from "./results";
import { revealHeading } from "./shared";
import SearchHero from "./SearchHero";
import SearchResults from "./SearchResults";

export default function HelpSearch() {
  const [hasResults, setHasResults] = useState(true);
  // Changing the key gives each new search fresh filters and page 1.
  const [searchId, setSearchId] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const search = (query: string) => {
    setHasResults(isReferralSearch(query));
    setSearchId((id) => id + 1);
    requestAnimationFrame(() => revealHeading(headingRef.current));
  };

  return (
    <>
      <SearchHero isReferrals={hasResults} onSearch={search} />
      <SearchResults key={searchId} hasResults={hasResults} headingRef={headingRef} />
    </>
  );
}
