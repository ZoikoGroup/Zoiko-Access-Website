"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { filterTopics, type Topic } from "./topics";

interface TopicSearchValue {
  query: string;
  setQuery: (query: string) => void;
  results: Topic[];
}

const TopicSearchContext = createContext<TopicSearchValue | null>(null);

/** Shares the search bar's query with the topics grid further down the page. */
export function TopicSearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const value = useMemo(
    () => ({ query, setQuery, results: filterTopics(query) }),
    [query]
  );
  return <TopicSearchContext value={value}>{children}</TopicSearchContext>;
}

export function useTopicSearch() {
  const value = useContext(TopicSearchContext);
  if (!value) throw new Error("useTopicSearch must be used in TopicSearchProvider");
  return value;
}
