"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { filterHelpTopics, type Audience, type HelpTopic } from "./topics";

interface TopicFilterValue {
  query: string;
  setQuery: (query: string) => void;
  audience: Audience | null;
  setAudience: (audience: Audience | null) => void;
  reset: () => void;
  results: HelpTopic[];
}

const TopicFilterContext = createContext<TopicFilterValue | null>(null);

/** Shares the "Find a topic" filters with the topic cards and summaries. */
export function TopicFilterProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [audience, setAudience] = useState<Audience | null>(null);
  const value = useMemo(
    () => ({
      query,
      setQuery,
      audience,
      setAudience,
      reset: () => {
        setQuery("");
        setAudience(null);
      },
      results: filterHelpTopics(query, audience),
    }),
    [query, audience]
  );
  return <TopicFilterContext value={value}>{children}</TopicFilterContext>;
}

export function useTopicFilter() {
  const value = useContext(TopicFilterContext);
  if (!value) throw new Error("useTopicFilter must be used in TopicFilterProvider");
  return value;
}
