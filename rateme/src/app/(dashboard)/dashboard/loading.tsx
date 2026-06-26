"use client";

import {
  SkeletonChart,
  SkeletonPage,
  SkeletonPageHeader,
  SkeletonStatsGrid,
} from "@/components/ui/skeleton";

export default function DashboardLoading() {
  return (
    <SkeletonPage>
      <SkeletonPageHeader actions />
      <SkeletonStatsGrid count={6} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SkeletonChart />
        <SkeletonChart />
      </div>
    </SkeletonPage>
  );
}
