import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateShortCode(length = 8): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function hashIP(ip: string): string {
  // Simple hash for DPDP compliance — in production use crypto.subtle.digest
  let hash = 0;
  for (let i = 0; i < ip.length; i++) {
    const char = ip.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function timeAgo(date: Date | string): string {
  const now = new Date();
  const past = new Date(date);
  const diff = now.getTime() - past.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 30) return past.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return "just now";
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export const PLAN_LIMITS = {
  STARTER: { branches: 1, menus: 1, qrCodes: 5, staff: 0, aiInsights: false, loyalty: false, orders: false },
  GROWTH: { branches: 3, menus: 3, qrCodes: 25, staff: 3, aiInsights: true, loyalty: false, orders: true },
  PRO: { branches: 10, menus: 10, qrCodes: 100, staff: 10, aiInsights: true, loyalty: true, orders: true },
  ENTERPRISE: { branches: -1, menus: -1, qrCodes: -1, staff: -1, aiInsights: true, loyalty: true, orders: true },
} as const;

export const PRICING = {
  STARTER: { monthly: 299, annual: 249 },
  GROWTH: { monthly: 799, annual: 649 },
  PRO: { monthly: 1499, annual: 1249 },
  ENTERPRISE: { monthly: -1, annual: -1 },
} as const;
