import Image from "next/image";
import { notFound } from "next/navigation";
import FavoriteButton from "@/components/FavoriteButton";
import Container from "@/components/ui/Container";
import { getRecipe } from "@/services/recipes";

export default async function RecipePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const recipe = await getRecipe(id);
  if (!recipe) notFound();

  return (
    <Container className="grid gap-8 md:grid-cols-2">
      <Image src={recipe.image} alt={recipe.name} width={700} height={700} loading="eager" className="h-auto w-full rounded-3xl" />
      <article className="space-y-4">
        <h1 className="text-3xl font-bold">{recipe.name}</h1>
        <p>{recipe.cuisine} · {recipe.difficulty} · {recipe.caloriesPerServing} kcal</p>
        <p>★ {recipe.rating} ({recipe.reviewCount} reviews)</p>
        <p>Prep: {recipe.prepTimeMinutes} min · Cook: {recipe.cookTimeMinutes} min · Servings: {recipe.servings}</p>
        <FavoriteButton id={recipe.id} />
        <h2 className="text-xl font-bold">Ingredients</h2>
        <ul className="list-disc pl-5">
          {recipe.ingredients.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
        <h2 className="text-xl font-bold">Instructions</h2>
        <ol className="list-decimal space-y-2 pl-5">
          {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
        </ol>
      </article>
    </Container>
  );
}