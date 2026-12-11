import Form from "next/form";
import RecipeGrid from "@/components/RecipeGrid";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { getRecipes } from "@/services/recipes";

type Props = { searchParams: Promise<{ cuisine?: string; difficulty?: string; tag?: string }> };

export default async function RecipesPage({ searchParams }: Props) {
  const { cuisine = "", difficulty = "", tag = "" } = await searchParams;
  const { recipes } = await getRecipes("limit=0");
  const cuisines = [...new Set(recipes.map((r) => r.cuisine))].sort();
  const filtered = recipes.filter(
    (r) =>
      (!cuisine || r.cuisine === cuisine) &&
      (!difficulty || r.difficulty === difficulty) &&
      (!tag || r.tags.includes(tag)),
  );
  const field = "rounded-xl border border-stone-400 bg-surface px-3 py-2";

  return (
    <Container className="space-y-6">
      <h1 className="text-3xl font-bold">Recipes {tag && `: ${tag}`}</h1>
      <Form key={`${cuisine}-${difficulty}-${tag}`} action="/recipes" className="flex flex-wrap gap-3">
        <select name="cuisine" aria-label="Cuisine" defaultValue={cuisine} className={field}>
          <option value="">All cuisines</option>
          {cuisines.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select name="difficulty" aria-label="Difficulty" defaultValue={difficulty} className={field}>
          <option value="">All levels</option>
          {["Easy", "Medium", "Hard"].map((item) => <option key={item}>{item}</option>)}
        </select>
        <Button type="submit">Filter</Button>
      </Form>
      {filtered.length ? <RecipeGrid recipes={filtered} /> : <p>No recipes found.</p>}
    </Container>
  );
}