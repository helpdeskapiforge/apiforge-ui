import { createContext, useContext, useMemo, useState } from "react";
import { useCollections } from "./CollectionsContext";

const SearchContext = createContext();

export function SearchProvider({ children }) {
  const { collections } = useCollections();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];

    const q = query.toLowerCase();
    const found = [];

    collections.forEach(c => {
      if (c.name?.toLowerCase().includes(q)) {
        found.push({
          type: "Collection",
          label: c.name,
          path: "/request-hub"
        });
      }

      c.folders?.forEach(f => {
        if (f.name?.toLowerCase().includes(q)) {
          found.push({
            type: "Folder",
            label: f.name,
            path: "/request-hub"
          });
        }

        f.requests?.forEach(r => {
          if (r.name?.toLowerCase().includes(q)) {
            found.push({
              type: "Request",
              label: r.name,
              path: "/request-hub"
            });
          }
        });
      });
    });

    return found.slice(0, 8);
  }, [query, collections]);

  return (
    <SearchContext.Provider value={{ query, setQuery, results }}>
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => useContext(SearchContext);
