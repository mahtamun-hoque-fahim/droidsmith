export default function GenerateLoading() {
  return (
    <main className="min-h-screen px-6 py-10 max-w-3xl mx-auto">
      {/* Title */}
      <div className="h-7 w-48 rounded-lg bg-surface animate-pulse mb-2" />
      <div className="h-4 w-64 rounded bg-border/40 animate-pulse mb-8" />

      {/* Arch selector skeleton */}
      <div className="h-4 w-32 rounded bg-border/60 animate-pulse mb-3" />
      <div className="flex gap-3 mb-6">
        <div className="flex-1 h-16 rounded-xl bg-surface border border-border animate-pulse" />
        <div className="flex-1 h-16 rounded-xl bg-surface border border-border animate-pulse" />
      </div>

      {/* UI layer selector skeleton */}
      <div className="h-4 w-24 rounded bg-border/60 animate-pulse mb-3" />
      <div className="flex gap-3 mb-6">
        <div className="flex-1 h-16 rounded-xl bg-surface border border-border animate-pulse" />
        <div className="flex-1 h-16 rounded-xl bg-surface border border-border animate-pulse" />
      </div>

      {/* Feature grid skeleton */}
      <div className="h-4 w-20 rounded bg-border/60 animate-pulse mb-3" />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div
            key={i}
            className="h-14 rounded-xl bg-surface border border-border animate-pulse"
          />
        ))}
      </div>

      {/* Project name + button skeleton */}
      <div className="h-10 w-full rounded-lg bg-surface border border-border animate-pulse mb-3" />
      <div className="h-11 w-full rounded-lg bg-surface animate-pulse" />
    </main>
  )
}
