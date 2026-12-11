"use client";

import { useFavorites } from "@/hooks/useFavorites";
import Button from "./ui/Button";

export default function FavoriteButton({ id }: { id: number }) {
  const { ids, toggle } = useFavorites();
  const active = ids.includes(id);

  return (
    <Button variant={active ? "primary" : "outline"} onClick={() => toggle(id)} aria-pressed={active}>
      {active ? "♥ Saved" : "♡ Favorite"}
    </Button>
  );
}