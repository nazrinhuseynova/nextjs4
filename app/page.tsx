import Link from "next/link";
import RecipeGrid from "@/components/RecipeGrid";
import { buttonClass } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { getRecipes, getTags } from "@/services/recipes";

export default async function HomePage() {
  const [featured, popular, tags] = await Promise.all([
    getRecipes("limit=3&sortBy=rating&order=desc"),
    getRecipes("limit=6&sortBy=reviewCount&order=desc"),
    getTags(),
  ]);

  return (
    <>
      <section className="bg-gradient-to-br from-orange-600 to-rose-600 px-4 py-20 text-center text-white">
        <h1 className="mb-4 text-4xl font-extrabold md:text-6xl">Cook something amazing</h1>
        <p className="mb-6">Discover recipes from around the world.</p>
        <Link href="/recipes" className={buttonClass("light")}>Browse recipes</Link>
      </section>
      <Container className="space-y-10">
        <section>
          <h2 className="mb-4 text-2xl font-bold">Featured Recipes</h2>
          <RecipeGrid recipes={featured.recipes} />
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-bold">Popular Recipes</h2>
          <RecipeGrid recipes={popular.recipes} />
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-bold">Recipe Tags</h2>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link key={tag} href={`/recipes?tag=${encodeURIComponent(tag)}`} className="rounded-full bg-surface px-4 py-1 shadow transition hover:bg-primary hover:text-white">
                {tag}
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}