"use client";

import { formatCurrency } from "@/lib/utils";

interface TooltipPayloadEntry {
  name: string;
  value: number;
  color: string;
  dataKey: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
}

export function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] px-3.5 py-2.5 shadow-xl"
      style={{ backdropFilter: "blur(12px)" }}
    >
      <p className="text-[11px] font-semibold text-[var(--text-muted)] mb-1.5">
        {label}
      </p>
      <div className="space-y-1">
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center gap-2 text-xs">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-[var(--text-secondary)] capitalize">
              {entry.name}
            </span>
            <span className="font-bold text-[var(--text-primary)] ml-auto">
              {entry.dataKey === "revenue"
                ? formatCurrency(entry.value)
                : entry.value.toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
