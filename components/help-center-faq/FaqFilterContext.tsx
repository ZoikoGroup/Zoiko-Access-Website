"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { filterHelpCategories, type HelpCategory } from "./questions";

interface FaqFilterValue {
  query: string;
  setQuery: (query: string) => void;
  categoryId: string | null;
  setCategoryId: (categoryId: string | null) => void;
  reset: () => void;
  results: HelpCategory[];
}

const FaqFilterContext = createContext<FaqFilterValue | null>(null);

/** Shares the filters between the hero shortcuts, the sidebar and the list. */
export function FaqFilterProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const value = useMemo(
    () => ({
      query,
      setQuery,
      categoryId,
      setCategoryId,
      reset: () => {
        setQuery("");
        setCategoryId(null);
      },
      results: filterHelpCategories(query, categoryId),
    }),
    [query, categoryId]
  );
  return <FaqFilterContext value={value}>{children}</FaqFilterContext>;
}

export function useFaqFilter() {
  const value = useContext(FaqFilterContext);
  if (!value) throw new Error("useFaqFilter must be used in FaqFilterProvider");
  return value;
}
