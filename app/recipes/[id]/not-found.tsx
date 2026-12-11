import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function RecipeNotFound() {
  return (
    <Container className="space-y-4 text-center">
      <h1 className="text-3xl font-bold">Recipe Not Found</h1>
      <Link href="/recipes" className={buttonClass()}>Back to recipes</Link>
    </Container>
  );
}