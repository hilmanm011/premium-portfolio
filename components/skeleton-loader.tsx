"use client";

export default function SkeletonLoader() {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      {/* Image area */}
      <div className="aspect-video w-full animate-pulse bg-muted" />

      <div className="space-y-4 p-5">
        {/* Title bar */}
        <div className="h-6 w-3/4 animate-pulse rounded bg-muted" />

        {/* Description lines */}
        <div className="space-y-2">
          <div className="h-4 w-full animate-pulse rounded bg-muted" />
          <div className="h-4 w-5/6 animate-pulse rounded bg-muted" />
        </div>

        {/* Tech badges */}
        <div className="flex gap-2">
          <div className="h-7 w-16 animate-pulse rounded-full bg-muted" />
          <div className="h-7 w-20 animate-pulse rounded-full bg-muted" />
          <div className="h-7 w-14 animate-pulse rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}
