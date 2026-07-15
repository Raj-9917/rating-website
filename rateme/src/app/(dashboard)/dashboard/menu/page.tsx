"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  GripVertical,
  Tag,
  Check,
  X,
  ChevronDown,
  Leaf,
  Flame,
  CircleDot,
  FolderPlus,
  Layers,
} from "lucide-react";
import { useState, useEffect } from "react";
import { cn, formatCurrency } from "@/lib/utils";
import {
  SkeletonPage,
  SkeletonPageHeader,
  SkeletonTable,
} from "@/components/ui/skeleton";
import { getMenuData, upsertMenuItem, deleteMenuItem, createCategory, deleteCategory } from "@/app/actions/dashboard";
import { AlertCircle } from "lucide-react";

// Types
interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  image: string;
  dietaryTags: string[];
  availability: "AVAILABLE" | "OUT_OF_STOCK" | "COMING_SOON";
  featured: boolean;
  active: boolean;
}

interface Category {
  id: string;
  name: string;
  items: MenuItem[];
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
};

// Dietary Tag Component
function DietaryTag({ tag }: { tag: string }) {
  const config: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
    veg: { icon: <Leaf className="w-3 h-3" />, color: "text-green-400", bg: "bg-green-500/10" },
    "non-veg": { icon: <Flame className="w-3 h-3" />, color: "text-red-400", bg: "bg-red-500/10" },
    spicy: { icon: <Flame className="w-3 h-3" />, color: "text-orange-400", bg: "bg-orange-500/10" },
    grilled: { icon: <CircleDot className="w-3 h-3" />, color: "text-amber-400", bg: "bg-amber-500/10" },
    healthy: { icon: <Leaf className="w-3 h-3" />, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    sweet: { icon: <CircleDot className="w-3 h-3" />, color: "text-pink-400", bg: "bg-pink-500/10" },
    creamy: { icon: <CircleDot className="w-3 h-3" />, color: "text-yellow-400", bg: "bg-yellow-500/10" },
    crispy: { icon: <CircleDot className="w-3 h-3" />, color: "text-amber-400", bg: "bg-amber-500/10" },
    fried: { icon: <CircleDot className="w-3 h-3" />, color: "text-orange-400", bg: "bg-orange-500/10" },
  };
  
  const normTag = tag.toLowerCase();
  const c = config[normTag] || { icon: <Tag className="w-3 h-3" />, color: "text-gray-400", bg: "bg-gray-500/10" };
  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium", c.color, c.bg)}>
      {c.icon} {tag}
    </span>
  );
}

import { useDashboard } from "@/app/(dashboard)/dashboard-context";
import { useCallback } from "react";

export default function MenuManagementPage() {
  const { branchId, businessSlug, loading: contextLoading, menuData: cachedMenu, menuLoading, fetchMenu } = useDashboard();
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryDesc, setNewCategoryDesc] = useState("");
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form State
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [formData, setFormData] = useState({
    categoryId: "",
    name: "",
    description: "",
    price: "",
    imageUrl: "",
    dietaryTags: [] as string[],
    featured: false,
    active: true,
  });

  const categories = (cachedMenu || []) as Category[];
  const loading = menuLoading && categories.length === 0;

  const loadMenu = useCallback(async () => {
    fetchMenu(true);
  }, [fetchMenu]);

  useEffect(() => {
    if (contextLoading || !branchId) return;
    fetchMenu();
  }, [branchId, contextLoading, fetchMenu]);

  const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0);
  const availableItems = categories.reduce(
    (sum, cat) => sum + cat.items.filter((i) => i.availability === "AVAILABLE").length,
    0
  );

  const handleEditClick = (item: MenuItem, categoryId: string) => {
    setEditingItem(item);
    setFormData({
      categoryId,
      name: item.name,
      description: item.description,
      price: String(item.price),
      imageUrl: item.image || "",
      dietaryTags: item.dietaryTags || [],
      featured: item.featured,
      active: item.active,
    });
    setShowAddModal(true);
  };

  const handleAddNewClick = (categoryId?: string) => {
    if (categories.length === 0) {
      setShowCategoryModal(true);
      return;
    }
    setEditingItem(null);
    setFormData({
      categoryId: categoryId || "",
      name: "",
      description: "",
      price: "",
      imageUrl: "",
      dietaryTags: [],
      featured: false,
      active: true,
    });
    setShowAddModal(true);
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim() || !branchId) return;
    setCategoryLoading(true);
    try {
      const res = await createCategory(branchId, newCategoryName, newCategoryDesc);
      if (res.success) {
        setShowCategoryModal(false);
        setNewCategoryName("");
        setNewCategoryDesc("");
        loadMenu();
      } else {
        alert(res.error || "Failed to create category");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    } finally {
      setCategoryLoading(false);
    }
  };

  const handleDeleteCategory = async (categoryId: string, categoryName: string) => {
    if (!confirm(`Delete category "${categoryName}" and all its items? This cannot be undone.`)) return;
    try {
      const res = await deleteCategory(categoryId);
      if (res.success) {
        loadMenu();
      } else {
        alert(res.error || "Failed to delete category");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    try {
      if (!formData.categoryId) {
        alert("Please select a category");
        return;
      }
      setSaving(true);
      const res = await upsertMenuItem({
        id: editingItem?.id,
        categoryId: formData.categoryId,
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        imageUrl: formData.imageUrl,
        dietaryTags: formData.dietaryTags,
        featured: formData.featured,
        active: formData.active,
      });

      if (res.success) {
        setShowAddModal(false);
        setEditingItem(null);
        loadMenu();
      } else {
        alert(res.error || "Failed to save item");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteClick = async (id: string) => {
    if (!confirm("Are you sure you want to delete this menu item?")) return;
    try {
      const res = await deleteMenuItem(id);
      if (res.success) {
        loadMenu();
      } else {
        alert(res.error || "Failed to delete item");
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : String(err));
    }
  };

  const handleTagToggle = (tag: string) => {
    setFormData((prev) => {
      const tags = prev.dietaryTags.includes(tag)
        ? prev.dietaryTags.filter((t) => t !== tag)
        : [...prev.dietaryTags, tag];
      return { ...prev, dietaryTags: tags };
    });
  };

  if (loading) {
    return (
      <SkeletonPage className="max-w-none">
        <SkeletonPageHeader actions />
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
        <h3 className="text-lg font-semibold">Failed to Load Menu</h3>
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
    <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">
      {/* Page Header */}
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
            Digital Menu
          </h1>
          <p className="text-[var(--text-secondary)] mt-1">
            {totalItems} items across {categories.length} categories • {availableItems} available
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href={`/menu/${businessSlug}`}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-all flex items-center gap-2"
          >
            <Eye className="w-4 h-4" />
            Preview Menu
          </a>
          <button
            onClick={() => setShowCategoryModal(true)}
            className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-all flex items-center gap-2"
          >
            <FolderPlus className="w-4 h-4" />
            New Category
          </button>
          <button
            onClick={() => handleAddNewClick()}
            className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white gradient-primary hover:shadow-[var(--shadow-glow-sm)] transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        </div>
      </motion.div>

      {/* Search & Filters */}
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]/50 transition-colors"
          />
        </div>
        <select className="px-4 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm min-w-[150px]">
          <option>All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id}>{cat.name}</option>
          ))}
        </select>
        <select className="px-4 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm min-w-[140px]">
          <option>All Status</option>
          <option>Available</option>
          <option>Out of Stock</option>
          <option>Coming Soon</option>
        </select>
      </motion.div>

      {/* Empty State - No Categories */}
      {categories.length === 0 && (
        <motion.div
          variants={fadeInUp}
          className="rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--bg-raised)] p-12 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-[var(--color-primary-500)]/10 flex items-center justify-center mx-auto mb-4">
            <Layers className="w-8 h-8 text-[var(--color-primary-400)]" />
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "var(--font-display)" }}>
            No Categories Yet
          </h3>
          <p className="text-sm text-[var(--text-muted)] mb-6 max-w-sm mx-auto">
            Start building your digital menu by creating your first category (e.g. Starters, Main Course, Beverages).
          </p>
          <button
            onClick={() => setShowCategoryModal(true)}
            className="px-6 py-3 rounded-xl text-sm font-semibold text-white gradient-primary hover:shadow-[var(--shadow-glow-sm)] transition-all inline-flex items-center gap-2"
          >
            <FolderPlus className="w-4 h-4" />
            Create Your First Category
          </button>
        </motion.div>
      )}

      {/* Categories & Items */}
      {categories.map((category) => (
        <motion.div
          key={category.id}
          variants={fadeInUp}
          className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] overflow-hidden"
        >
          {/* Category Header */}
          <div
            role="button"
            tabIndex={0}
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-[var(--bg-overlay)] transition-colors cursor-pointer select-none"
            onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveCategory(activeCategory === category.id ? null : category.id);
              }
            }}
          >
            <div className="flex items-center gap-3">
              <GripVertical className="w-4 h-4 text-[var(--text-muted)] cursor-grab" />
              <h3 className="text-base font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                {category.name}
              </h3>
              <span className="px-2 py-0.5 rounded-full bg-[var(--bg-overlay)] text-xs text-[var(--text-muted)]">
                {category.items.length} items
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); handleAddNewClick(category.id); }}
                className="p-1.5 rounded-lg hover:bg-[var(--bg-overlay)] transition-colors"
                title="Add item to this category"
              >
                <Plus className="w-4 h-4 text-[var(--text-muted)]" />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleDeleteCategory(category.id, category.name); }}
                className="p-1.5 rounded-lg hover:bg-[var(--color-error)]/10 transition-colors"
                title="Delete category"
              >
                <Trash2 className="w-3.5 h-3.5 text-[var(--text-muted)] hover:text-[var(--color-error)]" />
              </button>
              <ChevronDown className={cn("w-4 h-4 text-[var(--text-muted)] transition-transform", activeCategory === category.id && "rotate-180")} />
            </div>
          </div>

          {/* Items */}
          <AnimatePresence>
            {(activeCategory === category.id || activeCategory === null) && (
              <motion.div
                initial={activeCategory !== null ? { height: 0, opacity: 0 } : false}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t border-[var(--border)]"
              >
                <div className="divide-y divide-[var(--border)]">
                  {category.items
                    .filter((item) =>
                      searchQuery
                        ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase())
                        : true
                    )
                    .map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-4 px-5 py-4 hover:bg-[var(--bg-overlay)] transition-colors group"
                      >
                        {/* Drag Handle */}
                        <GripVertical className="w-4 h-4 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 cursor-grab transition-opacity shrink-0" />

                        {/* Image Placeholder */}
                        <div className="w-14 h-14 rounded-xl bg-[var(--bg-overlay)] flex items-center justify-center overflow-hidden shrink-0">
                          {item.image && (item.image.startsWith("http") || item.image.startsWith("data:")) ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-2xl">{item.image || "🍲"}</span>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-sm font-semibold truncate">{item.name}</span>
                            {item.featured && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold text-[var(--color-star)] bg-[var(--color-star)]/10">
                                ★ Featured
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[var(--text-muted)] truncate mb-1.5">{item.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {item.dietaryTags.map((tag) => (
                              <DietaryTag key={tag} tag={tag} />
                            ))}
                          </div>
                        </div>

                        {/* Price */}
                        <div className="text-right shrink-0">
                          {item.discountPrice ? (
                            <>
                              <div className="text-sm font-bold text-[var(--color-success)]">
                                {formatCurrency(item.discountPrice)}
                              </div>
                              <div className="text-xs text-[var(--text-muted)] line-through">
                                {formatCurrency(item.price)}
                              </div>
                            </>
                          ) : (
                            <div className="text-sm font-bold">{formatCurrency(item.price)}</div>
                          )}
                        </div>

                        {/* Status */}
                        <div className="shrink-0">
                          <span
                            className={cn(
                              "px-2.5 py-1 rounded-full text-xs font-medium",
                              item.availability === "AVAILABLE"
                                ? "bg-[var(--color-success)]/10 text-[var(--color-success)]"
                                : item.availability === "OUT_OF_STOCK"
                                ? "bg-[var(--color-error)]/10 text-[var(--color-error)]"
                                : "bg-[var(--color-warning)]/10 text-[var(--color-warning)]"
                            )}
                          >
                            {item.availability === "AVAILABLE"
                              ? "Available"
                              : item.availability === "OUT_OF_STOCK"
                              ? "Out of Stock"
                              : "Coming Soon"}
                          </span>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleEditClick(item, category.id)}
                            className="p-2 rounded-lg hover:bg-[var(--bg-overlay)] transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4 text-[var(--text-muted)]" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(item.id)}
                            className="p-2 rounded-lg hover:bg-[var(--color-error)]/10 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-[var(--text-muted)] hover:text-[var(--color-error)]" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}

      {/* Modal Dialog */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowAddModal(false)}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg glass rounded-2xl p-6 border border-[var(--border)] shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
                  {editingItem ? "Edit Menu Item" : "Add Menu Item"}
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-1 rounded-lg hover:bg-[var(--bg-overlay)] transition-colors"
                >
                  <X className="w-5 h-5 text-[var(--text-muted)]" />
                </button>
              </div>

              <form onSubmit={handleSaveItem} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Item Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Garlic Naan"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Description</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="e.g. Freshly baked tandoori wheat bread flavored with fresh minced garlic..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] resize-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Item Photo</label>
                  <div className="flex gap-3 items-center">
                    {formData.imageUrl && (
                      <img 
                        src={formData.imageUrl} 
                        alt="Preview" 
                        className="w-12 h-12 rounded-[6px] object-cover border border-[var(--border)] shrink-0"
                      />
                    )}
                    <div className="flex-1">
                      <input
                        type="text"
                        value={formData.imageUrl}
                        onChange={(e) => setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))}
                        placeholder="Paste image URL (e.g. https://...)..."
                        className="w-full px-3.5 py-2 rounded-[6px] bg-[var(--bg-raised)] border border-[var(--border)] text-xs placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] transition-colors"
                      />
                      <div className="mt-1.5 flex items-center gap-2">
                        <label className="px-2.5 py-1 text-[10px] font-semibold text-white bg-[#111111] hover:bg-[#333333] rounded-[4px] cursor-pointer transition-colors">
                          Upload File
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                  const img = new Image();
                                  img.onload = () => {
                                    const maxDim = 600;
                                    let width = img.width;
                                    let height = img.height;
                                    if (width > maxDim || height > maxDim) {
                                      if (width > height) {
                                        height = Math.round((height * maxDim) / width);
                                        width = maxDim;
                                      } else {
                                        width = Math.round((width * maxDim) / height);
                                        height = maxDim;
                                      }
                                    }
                                    const canvas = document.createElement("canvas");
                                    canvas.width = width;
                                    canvas.height = height;
                                    const ctx = canvas.getContext("2d");
                                    if (ctx) {
                                      ctx.drawImage(img, 0, 0, width, height);
                                      const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.7);
                                      setFormData((prev) => ({ ...prev, imageUrl: compressedDataUrl }));
                                    } else {
                                      setFormData((prev) => ({ ...prev, imageUrl: event.target?.result as string }));
                                    }
                                  };
                                  img.src = event.target?.result as string;
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                        {formData.imageUrl && (
                          <button
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, imageUrl: "" }))}
                            className="text-[10px] font-semibold text-[#9F2F2D] hover:underline bg-transparent border-none cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Price (₹)</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={formData.price}
                      onChange={(e) => setFormData((prev) => ({ ...prev, price: e.target.value }))}
                      placeholder="e.g. 199"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Category</label>
                    <select
                      value={formData.categoryId}
                      onChange={(e) => {
                        if (e.target.value === "__create_new__") {
                          setShowAddModal(false);
                          setShowCategoryModal(true);
                          return;
                        }
                        setFormData((prev) => ({ ...prev, categoryId: e.target.value }));
                      }}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--color-primary-500)] transition-colors"
                    >
                      <option value="" disabled>
                        Select Category
                      </option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                      <option value="__create_new__">+ Create New Category</option>
                    </select>
                  </div>
                </div>

                {/* Dietary Tags */}
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">Dietary Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {["Veg", "Non-Veg", "Spicy", "Sweet", "Creamy", "Crispy", "Healthy", "Grilled", "Fried"].map((tag) => {
                      const isSelected = formData.dietaryTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleTagToggle(tag)}
                          className={cn(
                            "px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
                            isSelected
                              ? "bg-[var(--color-primary-500)]/10 border-[var(--color-primary-500)] text-[var(--color-primary-400)]"
                              : "border-[var(--border)] hover:border-[var(--text-secondary)] text-[var(--text-secondary)]"
                          )}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => setFormData((prev) => ({ ...prev, featured: e.target.checked }))}
                      className="w-4 h-4 rounded border-[var(--border)] accent-[var(--color-primary-500)]"
                    />
                    ★ Featured Item
                  </label>

                  <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.active}
                      onChange={(e) => setFormData((prev) => ({ ...prev, active: e.target.checked }))}
                      className="w-4 h-4 rounded border-[var(--border)] accent-[var(--color-primary-500)]"
                    />
                    Available
                  </label>
                </div>

                <div className="flex gap-3 pt-4 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white gradient-primary shadow-[var(--shadow-glow-sm)] flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                  >
                    {saving ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Check className="w-4 h-4" />
                    )}
                    {saving ? "Saving..." : "Save Item"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Category Creation Modal */}
      <AnimatePresence>
        {showCategoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowCategoryModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md glass rounded-2xl p-6 border border-[var(--border)] shadow-2xl z-10"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
                  Create Category
                </h3>
                <button
                  onClick={() => setShowCategoryModal(false)}
                  className="p-1 rounded-lg hover:bg-[var(--bg-overlay)] transition-colors"
                >
                  <X className="w-5 h-5 text-[var(--text-muted)]" />
                </button>
              </div>

              <form onSubmit={handleCreateCategory} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Category Name *</label>
                  <input
                    type="text"
                    required
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="e.g. Starters, Main Course, Beverages"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] transition-colors"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">Description (optional)</label>
                  <input
                    type="text"
                    value={newCategoryDesc}
                    onChange={(e) => setNewCategoryDesc(e.target.value)}
                    placeholder="e.g. Freshly prepared appetizers"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] transition-colors"
                  />
                </div>

                <div className="flex gap-3 pt-4 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setShowCategoryModal(false)}
                    className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={categoryLoading}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white gradient-primary shadow-[var(--shadow-glow-sm)] flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <FolderPlus className="w-4 h-4" />
                    {categoryLoading ? "Creating..." : "Create Category"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
