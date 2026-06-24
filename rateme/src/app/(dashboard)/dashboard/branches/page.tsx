"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function BranchesRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/dashboard/settings");
  }, [router]);

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center text-xs text-[var(--text-muted)] font-medium">
      Redirecting to Settings...
    </div>
  );
}
