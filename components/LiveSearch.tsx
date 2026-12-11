"use client";

import { useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { PAGE_SIZE, useRecipeSearch } from "@/hooks/useRecipeSearch";
import RecipeGrid from "./RecipeGrid";
import Button from "./ui/Button";
import Skeleton from "./ui/Skeleton";

export default function LiveSearch() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const debounced = useDebounce(query.trim(), 500);
  const { data, error, isLoading, isValidating, mutate } = useRecipeSearch(debounced, page);
  const pages = Math.max(1, Math.ceil((data?.total ?? 0) / PAGE_SIZE));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          aria-label="Search recipes"
          placeholder="Search recipes..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="min-w-0 flex-1 rounded-xl border border-stone-400 bg-surface px-4 py-2"
        />
        <Button onClick={() => mutate()} disabled={isValidating}>
          {isValidating ? "Refreshing..." : "Refresh"}
        </Button>
      </div>
      {error && <p role="alert" className="text-red-500">Could not load recipes. Press Refresh to try again.</p>}
      {isLoading && <Skeleton />}
      {data && data.recipes.length === 0 && <p>No recipes found.</p>}
      {data && <RecipeGrid recipes={data.recipes} />}
      <div className="flex items-center justify-center gap-4">
        <Button variant="outline" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
        <span>{page} / {pages}</span>
        <Button variant="outline" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</Button>
      </div>
    </div>
  );
}