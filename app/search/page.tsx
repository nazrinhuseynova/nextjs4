import LiveSearch from "@/components/LiveSearch";
import Container from "@/components/ui/Container";

export default function SearchPage() {
  return (
    <Container className="space-y-6">
      <h1 className="text-3xl font-bold">Live Search</h1>
      <LiveSearch />
    </Container>
  );
}