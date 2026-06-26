import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-xl bg-[var(--bg-overlay)]", className)} />;
}

export function SkeletonPage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-6 animate-pulse w-full max-w-7xl mx-auto", className)}>
      {children}
    </div>
  );
}

export function SkeletonPageHeader({ actions = false }: { actions?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-64" />
      </div>
      {actions ? (
        <div className="flex gap-3">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-32" />
        </div>
      ) : null}
    </div>
  );
}

export function SkeletonCard({
  variant = "stat",
  className,
}: {
  variant?: "stat" | "simple";
  className?: string;
}) {
  if (variant === "simple") {
    return (
      <div
        className={cn(
          "h-20 rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] animate-pulse",
          className
        )}
      />
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 space-y-3">
      <div className="flex items-center justify-between">
        <Skeleton className="w-9 h-9 rounded-lg" />
        <Skeleton className="h-4 w-12 rounded-lg" />
      </div>
      <Skeleton className="h-7 w-20 rounded-lg" />
      <Skeleton className="h-3 w-24 rounded-lg" />
    </div>
  );
}

export function SkeletonStatsGrid({
  count = 6,
  variant = "stat",
  className,
  columnsClassName = "grid-cols-2 lg:grid-cols-3 xl:grid-cols-6",
}: {
  count?: number;
  variant?: "stat" | "simple";
  className?: string;
  columnsClassName?: string;
}) {
  return (
    <div className={cn("grid gap-4", columnsClassName, className)}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} variant={variant} className={variant === "simple" ? "h-24" : undefined} />
      ))}
    </div>
  );
}

export function SkeletonChart({
  height = 320,
  titleWidth = "w-36",
  className,
}: {
  height?: number;
  titleWidth?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 flex flex-col justify-between",
        className
      )}
      style={{ height }}
    >
      <Skeleton className={cn("h-6 rounded-lg", titleWidth)} />
      <Skeleton className="w-full flex-1 min-h-0 rounded-xl" />
    </div>
  );
}

export function SkeletonTable({
  rows = 5,
  columns = 4,
  className,
}: {
  rows?: number;
  columns?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] overflow-hidden",
        className
      )}
    >
      <div className="flex gap-4 border-b border-[var(--border)] p-4">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} className="h-4 flex-1 rounded-lg" />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, row) => (
        <div
          key={row}
          className="flex gap-4 border-b border-[var(--border)] last:border-b-0 p-4"
        >
          {Array.from({ length: columns }).map((_, col) => (
            <Skeleton
              key={col}
              className={cn("h-4 flex-1 rounded-lg", col === 0 && "max-w-[40%]")}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
