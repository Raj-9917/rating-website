"use client";



export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse w-full max-w-7xl mx-auto">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-[var(--bg-overlay)] rounded-xl" />
          <div className="h-4 w-64 bg-[var(--bg-overlay)] rounded-xl" />
        </div>
        <div className="flex gap-3">
          <div className="h-10 w-24 bg-[var(--bg-overlay)] rounded-xl" />
          <div className="h-10 w-32 bg-[var(--bg-overlay)] rounded-xl" />
        </div>
      </div>
      
      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-lg bg-[var(--bg-overlay)]" />
              <div className="h-4 w-12 bg-[var(--bg-overlay)] rounded-lg" />
            </div>
            <div className="h-7 w-20 bg-[var(--bg-overlay)] rounded-lg" />
            <div className="h-3 w-24 bg-[var(--bg-overlay)] rounded-lg" />
          </div>
        ))}
      </div>

      {/* Main Content Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[320px] rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 flex flex-col justify-between">
          <div className="h-6 w-36 bg-[var(--bg-overlay)] rounded-lg" />
          <div className="h-[200px] w-full bg-[var(--bg-overlay)] rounded-xl" />
        </div>
        <div className="h-[320px] rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 flex flex-col justify-between">
          <div className="h-6 w-36 bg-[var(--bg-overlay)] rounded-lg" />
          <div className="h-[200px] w-full bg-[var(--bg-overlay)] rounded-xl" />
        </div>
      </div>
    </div>
  );
}
