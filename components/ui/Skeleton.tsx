export default function Skeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-96 animate-pulse rounded-2xl bg-stone-400/30" />
      ))}
    </div>
  );
}