import { useMemo } from "react";
import { CATEGORIES } from "../constants/categories.js";

export function useQuestionList({ data, query, activeTab }) {
  const isSearching = query.trim().length > 0;

  const searchResults = useMemo(() => {
    if (!isSearching) return null;
    const q = query.trim().toLowerCase();
    const results = [];
    CATEGORIES.forEach((cat) => {
      data[cat.key].forEach((entry) => {
        if (
          entry.question.toLowerCase().includes(q) ||
          entry.answer.toLowerCase().includes(q)
        ) {
          results.push({ ...entry, category: cat.key });
        }
      });
    });
    return results;
  }, [data, query, isSearching]);

  const visibleEntries = useMemo(() => {
    if (activeTab === "all") {
      return CATEGORIES.flatMap((cat) =>
        data[cat.key].map((e) => ({ ...e, category: cat.key })),
      );
    }
    return data[activeTab].map((e) => ({ ...e, category: activeTab }));
  }, [data, activeTab]);

  const listToRender = isSearching ? searchResults : visibleEntries;

  return { isSearching, searchResults, listToRender };
}