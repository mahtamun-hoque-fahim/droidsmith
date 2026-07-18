import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="text-accent font-mono text-sm mb-4 tracking-widest">404</p>
      <h1 className="font-syne text-4xl font-bold text-text mb-3">
        Page not found.
      </h1>
      <p className="text-text-muted text-lg max-w-sm mb-8">
        This route doesn&apos;t exist. The project you generated probably compiled fine, though.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-bg font-medium text-sm hover:bg-accent-hover active:scale-[0.98] transition-colors"
      >
        Back to Blacksmith
      </Link>
    </main>
  )
}
