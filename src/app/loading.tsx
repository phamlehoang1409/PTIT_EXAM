export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="space-y-4">
        <div
          className="h-9 w-64 animate-pulse rounded-lg"
          style={{ backgroundColor: 'var(--color-surface-muted)' }}
        />
        <div
          className="h-4 w-96 max-w-full animate-pulse rounded"
          style={{ backgroundColor: 'var(--color-surface-muted)' }}
        />
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="ptit-card h-48 animate-pulse rounded-xl p-5" />
          ))}
        </div>
      </div>
    </div>
  );
}
