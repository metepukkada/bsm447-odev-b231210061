import { addRecentSearch, getRecentSearches } from "@/lib/storage";
import { useState } from "react";

export function useRecentSearches() {
  const [recentSearches, setRecentSearches] = useState(getRecentSearches);

  const addSearch = (term: string) => {
    const trimmed = term.trim();
    if (!trimmed) return;
    addRecentSearch(trimmed);
    setRecentSearches(getRecentSearches());
  };

  return { recentSearches, addSearch };
}
