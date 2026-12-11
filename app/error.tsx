"use client";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="space-y-4 text-center">
      <p>Something went wrong while loading recipes.</p>
      <Button onClick={reset}>Try again</Button>
    </Container>
  );
}