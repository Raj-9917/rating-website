"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Search,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Truck,
  UtensilsCrossed,
  Phone,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import {
  SkeletonPage,
  SkeletonPageHeader,
  SkeletonStatsGrid,
  SkeletonTable,
} from "@/components/ui/skeleton";
import { getOrders, updateOrderStatus } from "@/app/actions/dashboard";

// Mock Database Order Schema
interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  tableNumber?: string;
  mode: "DINE_IN" | "ONLINE_PAYMENT" | "PICKUP" | "WHATSAPP";
  status: "PENDING" | "CONFIRMED" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED";
  paymentStatus: "PENDING" | "PAID" | "FAILED" | "REFUNDED";
  total: number;
  notes?: string;
  createdAt: string;
  items: OrderItem[];
}




import { useDashboard } from "@/app/(dashboard)/dashboard-context";
import { useCallback } from "react";

export default function OrdersPage() {
  const { branchId, loading: contextLoading, orders: cachedOrders, ordersLoading, fetchOrders } = useDashboard();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "PENDING" | "CONFIRMED" | "PREPARING" | "READY" | "DELIVERED">("ALL");
  const [modeFilter, setModeFilter] = useState<"ALL" | "DINE_IN" | "ONLINE_PAYMENT" | "PICKUP" | "WHATSAPP">("ALL");
  // pagination state
  const [page, setPage] = useState(1);
  const pageSize = 12; // number of orders per page
  // debounce timer reference
  const searchRef = useRef<NodeJS.Timeout | null>(null);
  const [error, setError] = useState<string | null>(null);

  const orders = (cachedOrders || []) as Order[];
  const loading = ordersLoading && orders.length === 0;

  const loadOrders = useCallback(async () => {
    fetchOrders(true);
  }, [fetchOrders]);

  useEffect(() => {
    if (contextLoading || !branchId) return;
    fetchOrders();
  }, [branchId, contextLoading, fetchOrders]);

  // Lifecycle transitions
  const advanceOrderStatus = async (orderId: string, currentStatus: string) => {
    let nextStatus: Order["status"] = "PENDING";
    if (currentStatus === "PENDING") nextStatus = "CONFIRMED";
    else if (currentStatus === "CONFIRMED") nextStatus = "PREPARING";
    else if (currentStatus === "PREPARING") nextStatus = "READY";
    else if (currentStatus === "READY") nextStatus = "DELIVERED";

    try {
      const res = await updateOrderStatus(orderId, nextStatus);
      if (res.success) {
        loadOrders();
      } else {
        alert(res.error || "Failed to update order status");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  const cancelOrder = async (orderId: string) => {
    if (!confirm("Are you sure you want to cancel this order?")) return;
    try {
      const res = await updateOrderStatus(orderId, "CANCELLED");
      if (res.success) {
        loadOrders();
      } else {
        alert(res.error || "Failed to cancel order");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  // Metrics
  const activeCount = orders.filter((o) => o.status !== "DELIVERED" && o.status !== "CANCELLED").length;
  const pendingCount = orders.filter((o) => o.status === "PENDING").length;
  const preparingCount = orders.filter((o) => o.status === "PREPARING").length;
  const readyCount = orders.filter((o) => o.status === "READY").length;

  const totalRevenueToday = orders
    .filter((o) => o.status === "DELIVERED" && o.paymentStatus === "PAID")
    .reduce((sum, o) => sum + o.total, 0);

  // Filters Handler
  // Memoized filtered list – recomputed only when dependencies change
  const filteredOrders = useMemo(() => {
    const lower = search.toLowerCase();
    return orders.filter((o) => {
      const matchesSearch = o.customerName.toLowerCase().includes(lower) || o.orderNumber.toLowerCase().includes(lower);
      const matchesStatus = statusFilter === "ALL" || o.status === statusFilter;
      const matchesMode = modeFilter === "ALL" || o.mode === modeFilter;
      return matchesSearch && matchesStatus && matchesMode;
    });
  }, [orders, search, statusFilter, modeFilter]);

  if (loading) {
    return (
      <SkeletonPage className="max-w-none">
        <SkeletonPageHeader />
        <SkeletonStatsGrid count={5} variant="simple" columnsClassName="grid-cols-2 md:grid-cols-5" />
        <SkeletonTable rows={6} columns={5} />
      </SkeletonPage>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-[var(--color-error)]/20 bg-[var(--color-error)]/5 p-6 text-center space-y-4 max-w-md mx-auto mt-12">
        <div className="w-12 h-12 rounded-full bg-[var(--color-error)]/10 flex items-center justify-center mx-auto text-[var(--color-error)]">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold">Failed to Load Orders</h3>
        <p className="text-sm text-[var(--text-muted)]">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-[var(--color-error)] text-white text-xs font-semibold rounded-xl"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Live Orders
          </h1>
          <p className="text-[var(--text-secondary)] mt-1">
            Manage incoming guest orders, kitchen preparation, and delivery states.
          </p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Metric 1 */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 flex flex-col justify-between">
          <span className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider">Active Orders</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-bold">{activeCount}</span>
            <span className="text-xs text-[var(--color-primary-400)] font-semibold">in queue</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 flex flex-col justify-between">
          <span className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider">Pending Approval</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-bold text-[var(--color-warning)]">{pendingCount}</span>
            <span className="text-xs text-[var(--text-muted)]">needs action</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 flex flex-col justify-between">
          <span className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider">Preparing</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-bold text-[var(--color-info)]">{preparingCount}</span>
            <span className="text-xs text-[var(--text-muted)]">in kitchen</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 flex flex-col justify-between">
          <span className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider">Ready to Serve</span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-3xl font-bold text-[var(--color-primary-400)]">{readyCount}</span>
            <span className="text-xs text-[var(--text-muted)]">counters</span>
          </div>
        </div>

        {/* Metric 5 */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 flex flex-col justify-between col-span-2 md:col-span-1">
          <span className="text-xs text-[var(--text-muted)] font-medium uppercase tracking-wider">Revenue Today</span>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-2xl font-bold text-[var(--color-success)]">{formatCurrency(totalRevenueToday)}</span>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 bg-[var(--bg-raised)] border border-[var(--border)] p-3 rounded-2xl">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search order number or guest..."
            value={search}
            onChange={(e) => {
              const val = e.target.value;
              if (searchRef.current) clearTimeout(searchRef.current);
              searchRef.current = setTimeout(() => setSearch(val), 300);
            }}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]/50 transition-colors"
          />
        </div>

        {/* Status Filters */}
        <div className="flex bg-[var(--bg)] rounded-xl p-1 border border-[var(--border)] overflow-x-auto scrollbar-none">
          {(["ALL", "PENDING", "CONFIRMED", "PREPARING", "READY", "DELIVERED"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all whitespace-nowrap",
                statusFilter === status
                  ? "gradient-primary text-white"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              )}
            >
              {status === "ALL" ? "All" : status.toLowerCase()}
            </button>
          ))}
        </div>

        {/* Mode Filters */}
        <select
          value={modeFilter}
          onChange={(e) => setModeFilter(e.target.value as "ALL" | "DINE_IN" | "ONLINE_PAYMENT" | "PICKUP" | "WHATSAPP")}
          className="px-3 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] text-xs text-[var(--text-secondary)] focus:outline-none"
        >
          <option value="ALL">📦 All Channels</option>
          <option value="DINE_IN">🍽️ Dine-in</option>
          <option value="ONLINE_PAYMENT">💳 Online Payment</option>
          <option value="PICKUP">🥡 Pickup</option>
          <option value="WHATSAPP">💬 WhatsApp</option>
        </select>
      </div>

      {/* Pagination controls */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-[var(--text-muted)]">
          Showing {Math.min(page * pageSize, filteredOrders.length)} of {filteredOrders.length} orders
        </span>
        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="px-3 py-1 rounded disabled:opacity-50 bg-[var(--bg)] border border-[var(--border)]"
          >
            Prev
          </button>
          <button
            disabled={page * pageSize >= filteredOrders.length}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 rounded disabled:opacity-50 bg-[var(--bg)] border border-[var(--border)]"
          >
            Next
          </button>
        </div>
      </div>
      {/* Orders Feed Layout */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredOrders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-16 text-center"
            >
              <ShoppingCart className="w-12 h-12 text-[var(--text-muted)] mx-auto mb-4" />
              <h3 className="text-lg font-semibold">No active orders</h3>
              <p className="text-[var(--text-muted)] mt-1">Guest orders matching your criteria will appear here.</p>
            </motion.div>
          ) : (
            filteredOrders.slice((page - 1) * pageSize, page * pageSize).map((order) => (
              <motion.div
                layout
                key={order.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className={cn(
                  "rounded-2xl border bg-[var(--bg-raised)] overflow-hidden flex flex-col justify-between hover:shadow-[var(--shadow-card)] transition-shadow duration-300",
                  order.status === "PENDING" ? "border-[var(--color-warning)]/30" : order.status === "CONFIRMED" ? "border-[var(--color-info)]/30" : "border-[var(--border)]"
                )}
              >
                {/* Card Header */}
                <div className="p-4 border-b border-[var(--border)] bg-[var(--bg-overlay)]/25 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                      {order.orderNumber}
                    </span>
                    <div className="flex items-center gap-1.5 mt-0.5 text-xs text-[var(--text-muted)]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(order.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</span>
                    </div>
                  </div>

                  {/* Status badge */}
                  <span
                    className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase",
                      order.status === "PENDING" ? "bg-[var(--color-warning)]/15 text-[var(--color-warning)]" :
                      order.status === "CONFIRMED" ? "bg-[var(--color-info)]/15 text-[var(--color-info)]" :
                      order.status === "PREPARING" ? "bg-[var(--color-info)]/15 text-[var(--color-info)]" :
                      order.status === "READY" ? "bg-[var(--color-primary-500)]/15 text-[var(--color-primary-400)]" :
                      order.status === "DELIVERED" ? "bg-[var(--color-success)]/15 text-[var(--color-success)]" :
                      "bg-[var(--color-error)]/15 text-[var(--color-error)]"
                    )}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Guest Details */}
                <div className="p-4 border-b border-[var(--border)] flex justify-between items-start">
                  <div>
                    <div className="text-xs text-[var(--text-muted)] font-medium">Guest Details</div>
                    <div className="text-sm font-semibold text-[var(--text-primary)] mt-0.5">{order.customerName}</div>
                    <div className="flex items-center gap-1 text-xs text-[var(--text-muted)] mt-0.5">
                      <Phone className="w-3 h-3" />
                      <span>+91 {order.customerPhone}</span>
                    </div>
                  </div>

                  {/* Table or channel info */}
                  <div className="text-right">
                    {order.tableNumber ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--color-accent-500)]/10 text-[var(--color-accent-400)] text-xs font-bold border border-[var(--color-accent-500)]/20">
                        <UtensilsCrossed className="w-3.5 h-3.5" /> {order.tableNumber}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-overlay)] text-[var(--text-secondary)] text-xs font-bold border border-[var(--border)] capitalize">
                        {order.mode === "WHATSAPP" ? "💬 WhatsApp" : "🥡 Pickup"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Items List */}
                <div className="p-4 flex-1 space-y-2">
                  <div className="text-xs text-[var(--text-muted)] font-medium">Order Items</div>
                  <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[var(--color-primary-400)] bg-[var(--color-primary-500)]/10 w-5 h-5 rounded flex items-center justify-center text-[10px]">
                            {item.qty}x
                          </span>
                          <span className="text-[var(--text-secondary)]">{item.name}</span>
                        </div>
                        <span className="font-medium">{formatCurrency(item.qty * item.price)}</span>
                      </div>
                    ))}
                  </div>

                  {order.notes && (
                    <div className="p-2.5 bg-[var(--bg)] border border-[var(--border)] rounded-xl mt-3 text-[10px] text-[var(--color-warning)] italic flex items-start gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>Note: {order.notes}</span>
                    </div>
                  )}
                </div>

                {/* Cost and Payment footer */}
                <div className="p-4 border-t border-[var(--border)] bg-[var(--bg-overlay)]/10 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)] font-medium">Payment status</div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold mt-0.5 capitalize",
                        order.paymentStatus === "PAID"
                          ? "bg-[var(--color-success)]/10 text-[var(--color-success)]"
                          : "bg-[var(--color-error)]/10 text-[var(--color-error)]"
                      )}
                    >
                      {order.paymentStatus}
                    </span>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] text-[var(--text-muted)] font-medium">Total Price</div>
                    <span className="text-base font-bold text-[var(--text-primary)]">{formatCurrency(order.total)}</span>
                  </div>
                </div>

                {/* Action panel */}
                <div className="px-4 pb-4 pt-1 flex gap-2">
                  {order.status !== "DELIVERED" && order.status !== "CANCELLED" && (
                    <>
                      <button
                        onClick={() => cancelOrder(order.id)}
                        className="p-2.5 rounded-xl border border-[var(--color-error)]/30 text-[var(--color-error)] hover:bg-[var(--color-error)]/5 transition-all text-xs font-semibold"
                        title="Cancel Order"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => advanceOrderStatus(order.id, order.status)}
                        className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white gradient-primary shadow-[var(--shadow-glow-sm)] flex items-center justify-center gap-1.5 transition-all"
                      >
                        {order.status === "PENDING" && (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Approve Order
                          </>
                        )}
                        {order.status === "CONFIRMED" && (
                          <>
                            <UtensilsCrossed className="w-4 h-4" /> Start Preparing
                          </>
                        )}
                        {order.status === "PREPARING" && (
                          <>
                            <UtensilsCrossed className="w-4 h-4" /> Mark as Ready
                          </>
                        )}
                        {order.status === "READY" && (
                          <>
                            <Truck className="w-4 h-4" /> Complete Order
                          </>
                        )}
                      </button>
                    </>
                  )}
                  {order.status === "DELIVERED" && (
                    <div className="w-full text-center text-xs font-medium text-[var(--color-success)] py-2 flex items-center justify-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Order Fulfilled
                    </div>
                  )}
                  {order.status === "CANCELLED" && (
                    <div className="w-full text-center text-xs font-medium text-[var(--color-error)] py-2 flex items-center justify-center gap-1">
                      <XCircle className="w-4 h-4" /> Order Cancelled
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
