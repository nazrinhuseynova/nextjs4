import { useEffect, useState } from "react";
import { getRecipe } from "@/services/recipes";
import type { Recipe } from "@/types/recipe";


export function useFavoriteRecipes(ids: number[]) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [error, setError] = useState("");
  const [loadedKey, setLoadedKey] = useState("");
  const key = ids.join(",");

  useEffect(() => {
    const controller = new AbortController();
    const list = key ? key.split(",") : [];

    Promise.all(list.map((id) => getRecipe(id, { signal: controller.signal })))
      .then((data) => {
        setRecipes(data.filter((item): item is Recipe => item !== null));
        setError("");
        setLoadedKey(key);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError("Could not load favorites.");
      });

    return () => controller.abort();
  }, [key]);

  const visible = recipes.filter((recipe) => ids.includes(recipe.id));
  return { recipes: visible, error, isLoading: loadedKey !== key && visible.length < ids.length };
}