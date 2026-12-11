import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";
import { searchUrl } from "@/services/recipes";
import type { RecipeList } from "@/types/recipe";

export const PAGE_SIZE = 9;

export function useRecipeSearch(query: string, page: number) {
  const url = searchUrl(query, PAGE_SIZE, (page - 1) * PAGE_SIZE);

  return useSWR<RecipeList>(url, fetcher<RecipeList>, {
    keepPreviousData: true,
    revalidateOnFocus: true,
    revalidateOnReconnect: true,
    refreshInterval: 60_000,
  });
}