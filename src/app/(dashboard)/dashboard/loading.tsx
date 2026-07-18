export default function DashboardLoading() {
  return (
    <main className="min-h-screen px-6 py-10 max-w-3xl mx-auto">
      {/* Header skeleton */}
      <div className="mb-8 flex items-center justify-between">
        <div className="h-7 w-40 rounded-lg bg-surface animate-pulse" />
        <div className="h-6 w-16 rounded-full bg-surface animate-pulse" />
      </div>

      {/* Usage meter skeleton */}
      <div className="bg-surface border border-border rounded-lg p-5 mb-6">
        <div className="h-4 w-32 rounded bg-border/60 animate-pulse mb-3" />
        <div className="h-2 w-full rounded-full bg-border/60 animate-pulse" />
      </div>

      {/* History skeleton */}
      <div className="h-5 w-28 rounded bg-border/60 animate-pulse mb-4" />
      <div className="flex flex-col gap-3">
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className="bg-surface border border-border rounded-lg p-4 flex items-center justify-between"
          >
            <div className="flex flex-col gap-2">
              <div className="h-4 w-36 rounded bg-border/60 animate-pulse" />
              <div className="h-3 w-24 rounded bg-border/40 animate-pulse" />
            </div>
            <div className="h-3 w-20 rounded bg-border/40 animate-pulse" />
          </div>
        ))}
      </div>
    </main>
  )
}
