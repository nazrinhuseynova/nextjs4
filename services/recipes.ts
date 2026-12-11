import { ApiError, fetcher } from "@/lib/fetcher";
import type { Recipe, RecipeList } from "@/types/recipe";

const API = process.env.NEXT_PUBLIC_API_URL ?? "https://dummyjson.com";
const cache = { next: { revalidate: 3600 } };

export const getRecipes = (query: string) => fetcher<RecipeList>(`${API}/recipes?${query}`, cache);

export const getTags = () => fetcher<string[]>(`${API}/recipes/tags`, cache);

export const searchUrl = (q: string, limit: number, skip: number) =>
  `${API}/recipes/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`;

export async function getRecipe(id: string, init: RequestInit = cache): Promise<Recipe | null> {
  if (!/^\d+$/.test(id)) return null;
  try {
    return await fetcher<Recipe>(`${API}/recipes/${id}`, init);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}