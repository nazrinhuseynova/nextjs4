import FavoritesList from "@/components/FavoriteList";
import Container from "@/components/ui/Container";

export default function FavoritesPage() {
  return (
    <Container className="space-y-6">
      <h1 className="text-3xl font-bold">Favorites</h1>
      <FavoritesList />
    </Container>
  );
}