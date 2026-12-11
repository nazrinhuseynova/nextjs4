import Image from "next/image";
import Link from "next/link";
import type { Recipe } from "@/types/recipe";
import FavoriteButton from "./FavoriteButton";
import { buttonClass } from "./ui/Button";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-surface shadow transition hover:-translate-y-1 hover:shadow-xl">
      <Image src={recipe.image} alt={recipe.name} width={400} height={400} className="h-52 w-full object-cover" />
      <div className="space-y-2 p-4">
        <h3 className="text-lg font-semibold">{recipe.name}</h3>
        <p className="text-sm">{recipe.cuisine} · {recipe.difficulty}</p>
        <p className="text-sm">Prep {recipe.prepTimeMinutes} min · {recipe.caloriesPerServing} kcal · ★ {recipe.rating}</p>
        <div className="flex flex-wrap gap-2">
          <Link href={`/recipes/${recipe.id}`} className={buttonClass()}>View Details</Link>
          <FavoriteButton id={recipe.id} />
        </div>
      </div>
    </article>
  );
}