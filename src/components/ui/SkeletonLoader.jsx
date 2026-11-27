export default function SkeletonLoader() {
  return (
    <div className="min-h-screen bg-warm-white pt-20" aria-busy="true" aria-label="Loading…">
      {/* Hero skeleton */}
      <div className="h-screen bg-navy/10 animate-pulse relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy/20 to-transparent" />
        <div className="absolute bottom-1/3 left-8 sm:left-16 space-y-4 w-1/2">
          <div className="h-4 bg-white/30 rounded w-32" />
          <div className="h-12 bg-white/30 rounded w-full" />
          <div className="h-12 bg-white/30 rounded w-4/5" />
          <div className="h-4 bg-white/20 rounded w-2/3 mt-4" />
          <div className="flex gap-3 mt-6">
            <div className="h-12 bg-saffron/40 rounded-lg w-36" />
            <div className="h-12 bg-white/20 rounded-lg w-32 border border-white/30" />
          </div>
        </div>
      </div>
    </div>
  )
}
