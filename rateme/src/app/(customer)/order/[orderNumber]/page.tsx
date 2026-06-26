"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import {
  CheckCircle2,
  Clock,
  ChefHat,
  Bell,
  Package,
  ArrowLeft,
  RefreshCw,
  MapPin,
  Phone,
  AlertCircle,
} from "lucide-react";
import { getOrderStatus } from "@/app/actions/dashboard";
import { formatCurrency } from "@/lib/utils";

const ORDER_STATUSES = [
  { key: "PENDING", label: "Order Placed", icon: Clock, description: "Your order has been received" },
  { key: "CONFIRMED", label: "Confirmed", icon: CheckCircle2, description: "Restaurant confirmed your order" },
  { key: "PREPARING", label: "Preparing", icon: ChefHat, description: "Your food is being prepared" },
  { key: "READY", label: "Ready", icon: Bell, description: "Your order is ready for pickup" },
  { key: "DELIVERED", label: "Delivered", icon: Package, description: "Order delivered successfully" },
];

interface OrderData {
  orderNumber: string;
  status: string;
  mode: string;
  customerName: string | null;
  table: { name: string; number: number } | null;
  items: Array<{ name: string; quantity: number; price: number }>;
  subtotal: number;
  tax: number;
  total: number;
  createdAt: string;
  updatedAt: string;
  restaurantName: string;
  branchName: string;
  slug: string;
}

function OrderTrackingContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const orderNumber = params?.orderNumber as string;
  const phone = searchParams?.get("phone") || "";

  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchOrder = useCallback(async () => {
    if (!orderNumber || !phone) {
      setError("Missing order number or phone number.");
      setLoading(false);
      return;
    }

    try {
      const res = await getOrderStatus(orderNumber, phone);
      if (res.success) {
        setOrder(res.data);
        setError(null);
      } else {
        setError(res.error || "Order not found.");
      }
    } catch (err: unknown) {
      console.error("Order tracking error:", err);
      setError(err instanceof Error ? err.message : "Failed to load order.");
    } finally {
      setLoading(false);
      setLastUpdated(new Date());
    }
  }, [orderNumber, phone]);

  useEffect(() => {
    fetchOrder();
  }, [fetchOrder]);

  // Auto-refresh every 15 seconds
  useEffect(() => {
    if (!order || order.status === "DELIVERED" || order.status === "CANCELLED") return;
    const interval = setInterval(fetchOrder, 15000);
    return () => clearInterval(interval);
  }, [order, fetchOrder]);

  const getCurrentStepIndex = () => {
    if (!order) return 0;
    const idx = ORDER_STATUSES.findIndex((s) => s.key === order.status);
    return idx >= 0 ? idx : 0;
  };

  const currentStep = getCurrentStepIndex();

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4">
        <div className="space-y-4 text-center animate-pulse">
          <div className="w-16 h-16 rounded-full bg-[var(--bg-overlay)] mx-auto" />
          <div className="h-6 w-48 bg-[var(--bg-overlay)] rounded-lg mx-auto" />
          <div className="h-4 w-64 bg-[var(--bg-overlay)] rounded-lg mx-auto" />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4">
        <div className="max-w-sm w-full rounded-2xl border border-[var(--color-error)]/20 bg-[var(--color-error)]/5 p-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[var(--color-error)]/10 flex items-center justify-center mx-auto text-[var(--color-error)]">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-semibold">Order Not Found</h3>
          <p className="text-sm text-[var(--text-muted)]">
            {error || "Could not find your order. Please check the order number and phone number."}
          </p>
          <button
            onClick={() => window.history.back()}
            className="px-4 py-2 bg-[var(--color-error)] text-white text-xs font-semibold rounded-xl"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const isCancelled = order.status === "CANCELLED";

  return (
    <div className="min-h-screen bg-[var(--bg)] pb-8">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[var(--bg)]/80 backdrop-blur-xl border-b border-[var(--border)] px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <Link
            href={`/menu/${order.slug}`}
            className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Menu
          </Link>
          <button
            onClick={fetchOrder}
            className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Order Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5 text-center space-y-3"
        >
          <div className="w-14 h-14 rounded-full bg-[var(--color-primary-500)]/10 flex items-center justify-center mx-auto">
            {isCancelled ? (
              <AlertCircle className="w-7 h-7 text-[var(--color-error)]" />
            ) : currentStep >= ORDER_STATUSES.length - 1 ? (
              <CheckCircle2 className="w-7 h-7 text-[var(--color-success)]" />
            ) : (
              <Clock className="w-7 h-7 text-[var(--color-primary-400)]" />
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
              {isCancelled ? "Order Cancelled" : currentStep >= ORDER_STATUSES.length - 1 ? "Order Delivered! 🎉" : "Order In Progress"}
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              {order.restaurantName}
            </p>
          </div>
          <div className="flex items-center justify-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="font-mono font-bold text-[var(--text-primary)]">{order.orderNumber}</span>
            {order.table && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {order.table.name}
                </span>
              </>
            )}
          </div>
        </motion.div>

        {/* Status Stepper */}
        {!isCancelled && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5"
          >
            <h3 className="text-sm font-bold mb-4" style={{ fontFamily: "var(--font-display)" }}>
              Order Status
            </h3>
            <div className="space-y-0">
              {ORDER_STATUSES.map((step, idx) => {
                const isCompleted = idx <= currentStep;
                const isCurrent = idx === currentStep;
                const Icon = step.icon;

                return (
                  <div key={step.key} className="flex gap-3">
                    {/* Vertical Line + Icon */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isCurrent
                            ? "gradient-primary shadow-[var(--shadow-glow-sm)]"
                            : isCompleted
                            ? "bg-[var(--color-success)]/20 text-[var(--color-success)]"
                            : "bg-[var(--bg-overlay)] text-[var(--text-muted)]"
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${isCurrent ? "text-white" : ""}`} />
                      </div>
                      {idx < ORDER_STATUSES.length - 1 && (
                        <div
                          className={`w-0.5 h-8 transition-all ${
                            isCompleted && idx < currentStep
                              ? "bg-[var(--color-success)]/40"
                              : "bg-[var(--border)]"
                          }`}
                        />
                      )}
                    </div>

                    {/* Text */}
                    <div className="pb-6">
                      <p
                        className={`text-sm font-semibold ${
                          isCurrent
                            ? "text-[var(--text-primary)]"
                            : isCompleted
                            ? "text-[var(--color-success)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {step.label}
                        {isCurrent && (
                          <span className="ml-2 inline-flex items-center gap-1 text-[10px] font-bold text-[var(--color-primary-400)] bg-[var(--color-primary-500)]/10 px-2 py-0.5 rounded-full">
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary-400)] animate-pulse" />
                            Current
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Order Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-5"
        >
          <h3 className="text-sm font-bold mb-3" style={{ fontFamily: "var(--font-display)" }}>
            Order Items
          </h3>
          <div className="space-y-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <span className="text-lg">🍛</span>
                  <div>
                    <div className="text-sm font-semibold">{item.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">Qty: {item.quantity}</div>
                  </div>
                </div>
                <span className="text-sm font-bold">{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-[var(--border)] mt-3 pt-3 space-y-1.5">
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>Subtotal</span>
              <span>{formatCurrency(order.subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-[var(--text-muted)]">
              <span>GST (5%)</span>
              <span>{formatCurrency(order.tax)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold pt-2 border-t border-[var(--border)]">
              <span>Total</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        </motion.div>

        {/* Info Footer */}
        <div className="text-center text-xs text-[var(--text-muted)] space-y-1">
          <p>Last updated: {lastUpdated.toLocaleTimeString()}</p>
          {order.status !== "DELIVERED" && order.status !== "CANCELLED" && (
            <p>Auto-refreshes every 15 seconds</p>
          )}
        </div>

        <div className="text-center text-xs text-[var(--text-muted)] py-4">
          Powered by{" "}
          <Link href="/" className="font-semibold text-[var(--color-primary-500)]">Rateme</Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderTrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center p-4 animate-pulse">
          <div className="space-y-4 text-center">
            <div className="w-16 h-16 rounded-full bg-[var(--bg-overlay)] mx-auto" />
            <div className="h-6 w-48 bg-[var(--bg-overlay)] rounded-lg mx-auto" />
          </div>
        </div>
      }
    >
      <OrderTrackingContent />
    </Suspense>
  );
}
