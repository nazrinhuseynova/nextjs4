"use client";

import { useFavoriteRecipes } from "@/hooks/useFavoriteRecipes";
import { useFavorites } from "@/hooks/useFavorites";
import RecipeGrid from "./RecipeGrid";
import Skeleton from "./ui/Skeleton";

export default function FavoritesList() {
  const { ids } = useFavorites();
  const { recipes, error, isLoading } = useFavoriteRecipes(ids);

  if (error) return <p role="alert">{error}</p>;
  if (ids.length === 0) return <p>No favorites yet.</p>;
  if (isLoading) return <Skeleton />;
  return <RecipeGrid recipes={recipes} />;
}