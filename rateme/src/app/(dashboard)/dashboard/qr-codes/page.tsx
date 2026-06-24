"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Download,
  Copy,
  ScanLine,
  UtensilsCrossed,
  Star,
  MessageSquare,
  Calendar,
  Eye,
  QrCode,
  AlertCircle,
  X,
  Check,
  Search,
  Filter,
  CheckSquare,
  Square,
  MoreHorizontal
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { QRCodeSVG } from "qrcode.react";
import { cn } from "@/lib/utils";
import { getQRCodes, createQRCode } from "@/app/actions/dashboard";
import { useDashboard } from "@/app/(dashboard)/dashboard-context";

// Types
interface QRCodeData {
  id: string;
  name: string;
  type: "MENU" | "REVIEW" | "TABLE" | "FEEDBACK";
  shortCode: string;
  targetUrl: string;
  scans: number;
  active: boolean;
  createdAt: string;
  branchName: string;
  tableName?: string;
}

const typeConfig = {
  MENU: { icon: UtensilsCrossed, label: "Menu", color: "#3B82F6", bg: "bg-blue-500/10 text-blue-500 border border-blue-500/20" },
  REVIEW: { icon: Star, label: "Review", color: "#F59E0B", bg: "bg-amber-500/10 text-amber-500 border border-amber-500/20" },
  TABLE: { icon: QrCode, label: "Table", color: "#6366F1", bg: "bg-indigo-500/10 text-indigo-500 border border-indigo-500/20" },
  FEEDBACK: { icon: MessageSquare, label: "Feedback", color: "#10B981", bg: "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function QRCodesPage() {
  const { branchId, businessId, businessSlug, loading: contextLoading } = useDashboard();
  const [filter, setFilter] = useState<"ALL" | "MENU" | "REVIEW" | "TABLE" | "FEEDBACK">("ALL");
  const [search, setSearch] = useState("");
  const [qrCodes, setQRCodes] = useState<QRCodeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Bulk actions state
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Modal State
  const [showGenModal, setShowGenModal] = useState(false);
  const [qrType, setQrType] = useState<"MENU" | "REVIEW" | "FEEDBACK" | "TABLE">("MENU");
  const [tableName, setTableName] = useState("");
  
  // Large QR code zoom state
  const [zoomedQr, setZoomedQr] = useState<QRCodeData | null>(null);

  const loadQRCodes = useCallback(async () => {
    if (!branchId) return;
    try {
      setLoading(true);
      const qrsRes = await getQRCodes(branchId);
      if (!qrsRes.success) {
        setError(qrsRes.error || "Failed to load QR codes");
        return;
      }
      setQRCodes(qrsRes.data as QRCodeData[]);
      setError(null);
    } catch (err: unknown) {
      console.error("Failed to load QR codes:", err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, [branchId]);

  useEffect(() => {
    if (contextLoading) return;
    loadQRCodes();
  }, [branchId, contextLoading, loadQRCodes]);

  const handleGenerateQR = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const shortCode = `${businessSlug}-${qrType.toLowerCase()}-${Math.random().toString(36).substring(2, 7)}`;
      let targetUrl = `${window.location.origin}/${qrType.toLowerCase()}/${businessSlug}`;
      if (qrType === "TABLE") {
        const tableNum = tableName.replace(/\s+/g, "").toLowerCase();
        targetUrl = `${window.location.origin}/menu/${businessSlug}?table=${tableNum}`;
      }

      const res = await createQRCode({
        businessId,
        branchId,
        type: qrType,
        targetUrl,
        shortCode,
      });

      if (res.success) {
        setShowGenModal(false);
        setTableName("");
        loadQRCodes();
      } else {
        alert(res.error || "Failed to generate QR code");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  const downloadSVG = (qrId: string, name: string) => {
    const svgEl = document.getElementById(`qr-svg-${qrId}`);
    if (!svgEl) return;
    const svgString = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement("a");
    downloadLink.href = svgUrl;
    downloadLink.download = `${name.toLowerCase().replace(/\s+/g, "-")}-qr.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const downloadBulk = () => {
    if (selectedIds.length === 0) return;
    selectedIds.forEach((id) => {
      const targetQr = qrCodes.find((q) => q.id === id);
      if (targetQr) {
        downloadSVG(targetQr.id, targetQr.name);
      }
    });
  };

  const copyURL = (url: string) => {
    navigator.clipboard.writeText(url);
    alert("Copied URL to clipboard!");
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filtered.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filtered.map((q) => q.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const filtered = qrCodes.filter((q) => {
    const matchesSearch = q.name.toLowerCase().includes(search.toLowerCase()) || q.shortCode.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "ALL" || q.type === filter;
    return matchesSearch && matchesFilter;
  });

  const totalScans = qrCodes.reduce((sum, q) => sum + q.scans, 0);

  if (loading && qrCodes.length === 0) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="h-8 w-48 bg-[var(--bg-overlay)] rounded-xl" />
            <div className="h-4 w-64 bg-[var(--bg-overlay)] rounded-xl" />
          </div>
        </div>
        <div className="h-[400px] w-full bg-[var(--bg-raised)] rounded-2xl border border-[var(--border)]" />
      </div>
    );
  }

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
            QR Codes Manager
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            {qrCodes.length} registered assets • {totalScans.toLocaleString()} total customer scans tracked
          </p>
        </div>
        <button
          onClick={() => setShowGenModal(true)}
          className="px-4 py-2.5 rounded-xl text-xs font-bold text-white gradient-primary hover:shadow-[var(--shadow-glow-sm)] transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Generate QR Code
        </button>
      </div>

      {/* Table Filters & Toolbar */}
      <div className="border border-[var(--border)] rounded-xl bg-[var(--bg)] overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-[var(--border)] bg-[var(--bg-raised)] flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Filter Tabs */}
            <div className="flex bg-[var(--bg)] border border-[var(--border)] p-1 rounded-lg gap-0.5 overflow-x-auto text-[10px] font-bold text-[var(--text-secondary)]">
              {["ALL", "MENU", "REVIEW", "TABLE", "FEEDBACK"].map((type) => (
                <button
                  key={type}
                  onClick={() => { setFilter(type as any); setSelectedIds([]); }}
                  className={cn(
                    "px-3 py-1 rounded cursor-pointer transition-colors whitespace-nowrap",
                    filter === type ? "bg-[var(--bg-overlay)] text-[var(--text-primary)]" : "hover:text-[var(--text-primary)]"
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            {/* Search Input */}
            <div className="relative w-full sm:w-60">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search QR assets..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-[var(--bg)] border border-[var(--border)] rounded-lg text-xs focus:outline-none focus:border-[var(--color-primary-500)]/50 transition-colors"
              />
            </div>

            {/* Bulk Download button */}
            {selectedIds.length > 0 && (
              <button
                onClick={downloadBulk}
                className="px-3 py-1.5 text-xs font-bold text-white bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] rounded-lg flex items-center gap-1 cursor-pointer transition-all shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                Bulk Download ({selectedIds.length})
              </button>
            )}
          </div>
        </div>

        {/* QR List Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-raised)]/30 text-[9px] uppercase font-bold text-[var(--text-muted)] tracking-wider">
                <th className="p-4 w-12 text-center">
                  <button onClick={toggleSelectAll} className="p-1 hover:bg-[var(--bg-overlay)] rounded">
                    {selectedIds.length === filtered.length && filtered.length > 0 ? (
                      <CheckSquare className="w-4 h-4 text-[var(--color-primary-500)]" />
                    ) : (
                      <Square className="w-4 h-4 text-[var(--text-muted)]" />
                    )}
                  </button>
                </th>
                <th className="p-4">Asset Details</th>
                <th className="p-4">Type</th>
                <th className="p-4">Target URL</th>
                <th className="p-4">Scans</th>
                <th className="p-4">Date Created</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-xs text-[var(--text-secondary)]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-[var(--text-muted)] font-medium">
                    No QR codes found. Click "Generate QR Code" to add a new asset.
                  </td>
                </tr>
              ) : (
                filtered.map((qr) => {
                  const config = typeConfig[qr.type] || typeConfig.MENU;
                  const isSelected = selectedIds.includes(qr.id);
                  return (
                    <tr
                      key={qr.id}
                      className={cn(
                        "hover:bg-[var(--bg-overlay)]/10 transition-colors",
                        isSelected && "bg-[var(--color-primary-500)]/4"
                      )}
                    >
                      {/* Checkbox */}
                      <td className="p-4 text-center">
                        <button onClick={() => toggleSelectOne(qr.id)} className="p-1 rounded hover:bg-[var(--bg-overlay)]">
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-[var(--color-primary-500)]" />
                          ) : (
                            <Square className="w-4 h-4 text-[var(--text-muted)]" />
                          )}
                        </button>
                      </td>

                      {/* Name & QR Preview Thumbnail */}
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          {/* Mini QR Thumbnail that triggers zoom on click */}
                          <div 
                            onClick={() => setZoomedQr(qr)}
                            className="w-10 h-10 border border-[var(--border)] bg-white p-1 rounded-lg flex items-center justify-center cursor-zoom-in hover:scale-105 transition-all shadow-sm"
                          >
                            <QRCodeSVG
                              id={`qr-svg-${qr.id}`}
                              value={qr.targetUrl}
                              size={32}
                              level="M"
                              includeMargin={false}
                              bgColor="white"
                              fgColor="#111827"
                            />
                          </div>
                          <div>
                            <span className="font-bold text-[var(--text-primary)] block">{qr.name}</span>
                            {qr.tableName && (
                              <span className="text-[10px] text-[var(--text-muted)] block">{qr.tableName}</span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Type badge */}
                      <td className="p-4">
                        <span className={cn("px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider", config.bg)}>
                          {config.label}
                        </span>
                      </td>

                      {/* ShortCode / Target URL */}
                      <td className="p-4 max-w-[200px] truncate font-mono text-[10px]">
                        <span className="text-[var(--text-primary)] font-bold">{qr.shortCode}</span>
                        <span className="text-[var(--text-muted)] block truncate">{qr.targetUrl}</span>
                      </td>

                      {/* Scan counter */}
                      <td className="p-4 font-bold text-[var(--text-primary)]">
                        {qr.scans.toLocaleString()}
                      </td>

                      {/* Date created */}
                      <td className="p-4 text-[var(--text-muted)]">
                        {new Date(qr.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                      </td>

                      {/* Actions */}
                      <td className="p-4 text-right">
                        <div className="flex gap-1.5 justify-end">
                          <button
                            onClick={() => downloadSVG(qr.id, qr.name)}
                            className="p-2 border border-[var(--border)] hover:border-[var(--color-primary-500)]/30 hover:bg-[var(--bg-overlay)] rounded-lg cursor-pointer transition-colors text-[var(--text-secondary)] hover:text-[var(--color-primary-500)]"
                            title="Download SVG"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => copyURL(qr.targetUrl)}
                            className="p-2 border border-[var(--border)] hover:border-[var(--color-primary-500)]/30 hover:bg-[var(--bg-overlay)] rounded-lg cursor-pointer transition-colors"
                            title="Copy URL"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => window.open(qr.targetUrl, "_blank")}
                            className="p-2 border border-[var(--border)] hover:border-[var(--color-primary-500)]/30 hover:bg-[var(--bg-overlay)] rounded-lg cursor-pointer transition-colors"
                            title="Preview Link"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generator Modal */}
      <AnimatePresence>
        {showGenModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowGenModal(false)}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md bg-[var(--bg-raised)] rounded-2xl p-6 border border-[var(--border)] shadow-2xl z-10 text-xs font-semibold"
            >
              <div className="flex items-center justify-between mb-4 border-b border-[var(--border)] pb-3">
                <h3 className="text-sm font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                  Generate QR Asset
                </h3>
                <button
                  onClick={() => setShowGenModal(false)}
                  className="p-1 rounded-lg hover:bg-[var(--bg-overlay)] transition-colors"
                >
                  <X className="w-4 h-4 text-[var(--text-secondary)]" />
                </button>
              </div>

              <form onSubmit={handleGenerateQR} className="space-y-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-[var(--text-secondary)]">QR Configuration Type</label>
                  <select
                    value={qrType}
                    onChange={(e) => setQrType(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--color-primary-500)] text-xs text-[var(--text-primary)]"
                  >
                    <option value="MENU">🍽️ Digital Menu Redirect</option>
                    <option value="REVIEW">⭐ Customer Reviews Redirect</option>
                    <option value="FEEDBACK">💬 Customer Feedback Redirect</option>
                    <option value="TABLE">🪑 Table Specific Redirect</option>
                  </select>
                </div>

                {qrType === "TABLE" && (
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase text-[var(--text-secondary)]">Table Identifier / Label</label>
                    <input
                      type="text"
                      required
                      value={tableName}
                      onChange={(e) => setTableName(e.target.value)}
                      placeholder="e.g. Table 04"
                      className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--color-primary-500)] text-xs text-[var(--text-primary)]"
                    />
                  </div>
                )}

                <div className="flex gap-2 pt-4 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setShowGenModal(false)}
                    className="flex-1 py-2 border border-[var(--border)] hover:bg-[var(--bg-overlay)] rounded-lg font-bold text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] text-white font-bold rounded-lg text-xs cursor-pointer"
                  >
                    Generate QR Asset
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* QR Large Zoom Modal */}
      <AnimatePresence>
        {zoomedQr && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setZoomedQr(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-sm bg-white rounded-2xl p-8 border border-[var(--border)] shadow-2xl z-10 flex flex-col items-center gap-6"
            >
              <div className="flex justify-between items-center w-full border-b border-gray-100 pb-3">
                <span className="text-xs font-bold text-gray-500 uppercase">QR Preview</span>
                <button onClick={() => setZoomedQr(null)} className="p-1 rounded hover:bg-gray-100">
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              <div className="p-4 border border-gray-200 bg-white rounded-2xl shadow-sm">
                <QRCodeSVG
                  value={zoomedQr.targetUrl}
                  size={240}
                  level="Q"
                  includeMargin={true}
                  bgColor="white"
                  fgColor="#111827"
                />
              </div>

              <div className="text-center space-y-1">
                <h4 className="font-bold text-gray-800 text-sm">{zoomedQr.name}</h4>
                <p className="text-[10px] text-gray-400 truncate max-w-[280px] font-mono">{zoomedQr.targetUrl}</p>
              </div>

              <button
                onClick={() => { downloadSVG(zoomedQr.id, zoomedQr.name); setZoomedQr(null); }}
                className="w-full py-2 bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Download SVG File
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
