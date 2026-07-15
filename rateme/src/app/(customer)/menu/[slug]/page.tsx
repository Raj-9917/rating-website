"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Sun,
  Moon,
  Share2,
  Search,
  Leaf,
  Minus,
  Plus,
  MapPin,
  Clock,
  Phone,
  ShoppingCart,
  X,
  User,
  FileText,
  CheckCircle2,
  ExternalLink,
  AlertCircle
} from "lucide-react";
import { useState, useEffect, useRef, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { cn, formatCurrency } from "@/lib/utils";
import { getPublicMenu, placeOrder } from "@/app/actions/dashboard";
import Link from "next/link";

// Minimalist vector line sketches for fallbacks
function PlateIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" strokeDasharray="2 2" />
    </svg>
  );
}

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  image?: string;
  tags: string[];
  availability: "AVAILABLE" | "OUT_OF_STOCK" | "COMING_SOON";
  featured: boolean;
}

interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

interface RestaurantInfo {
  name: string;
  tagline: string;
  rating: number;
  reviews: number;
  address: string;
  phone: string;
  hours: string;
  logo: string;
}

interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

const revealAnimation = {
  hidden: { opacity: 0, y: 10 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.4, 
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
    } 
  },
};

function MenuPageContent() {
  const params = useParams();
  const slug = params?.slug as string;
  const searchParams = useSearchParams();
  const table = searchParams?.get("table") || "";

  const [activeCategory, setActiveCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [vegOnly, setVegOnly] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const categoryRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const [menuCategories, setMenuCategories] = useState<MenuCategory[]>([]);
  const [restaurant, setRestaurant] = useState<RestaurantInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Order form state
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [orderFormData, setOrderFormData] = useState({
    customerName: "",
    customerPhone: "",
    notes: "",
    mode: "DINE_IN" as string,
  });
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState<{
    orderNumber: string;
    total: number;
  } | null>(null);

  const loadMenu = async () => {
    try {
      setLoading(true);
      const res = await getPublicMenu(slug);
      if (res.success) {
        setRestaurant(res.restaurant || null);
        setMenuCategories(res.categories as MenuCategory[]);
        if (res.categories && res.categories.length > 0) {
          setActiveCategory(res.categories[0].id);
        }
      } else {
        setError(res.error || "Failed to load restaurant details");
      }
    } catch (err: unknown) {
      console.error("Error loading public menu:", err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (slug) {
      loadMenu();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  // Pre-fill phone from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedPhone = localStorage.getItem("rateme_last_phone") || "";
      const savedName = localStorage.getItem("rateme_last_name") || "";
      if (savedPhone || savedName) {
        setOrderFormData((prev) => ({
          ...prev,
          customerPhone: savedPhone,
          customerName: savedName,
        }));
      }
    }
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prev.map((c) => c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { menuItem: item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.menuItem.id === itemId);
      if (!existing) return prev;
      if (existing.quantity === 1) {
        return prev.filter((c) => c.menuItem.id !== itemId);
      }
      return prev.map((c) => c.menuItem.id === itemId ? { ...c, quantity: c.quantity - 1 } : c);
    });
  };

  const getCartQuantity = (itemId: string) => {
    return cart.find((c) => c.menuItem.id === itemId)?.quantity || 0;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => {
    const price = item.menuItem.discountPrice || item.menuItem.price;
    return sum + price * item.quantity;
  }, 0);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const scrollToCategory = (id: string) => {
    setActiveCategory(id);
    const element = categoryRefs.current[id];
    if (element) {
      const offset = 140; // Height of sticky headers
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const handleProceedToOrder = () => {
    setShowOrderForm(true);
  };

  const handlePlaceOrder = async () => {
    const trimmed = orderFormData.customerPhone.trim();
    if (!trimmed) {
      alert("Please enter your phone number to place the order.");
      return;
    }

    try {
      setOrderLoading(true);
      const itemsPayload = cart.map((c) => ({
        menuItemId: c.menuItem.id,
        quantity: c.quantity,
        price: c.menuItem.discountPrice || c.menuItem.price,
      }));

      const res = await placeOrder({
        slug,
        customerPhone: trimmed,
        customerName: orderFormData.customerName.trim() || "Guest",
        tableNumber: table,
        items: itemsPayload,
        mode: (table ? "DINE_IN" : orderFormData.mode) as "DINE_IN" | "TAKEAWAY" | "DELIVERY" | "PICKUP",
        notes: orderFormData.notes.trim() || undefined,
      });

      if (res.success) {
        localStorage.setItem("rateme_last_phone", trimmed);
        if (orderFormData.customerName.trim()) {
          localStorage.setItem("rateme_last_name", orderFormData.customerName.trim());
        }

        const total = cartTotal * 1.05;
        setOrderConfirmation({
          orderNumber: res.order.order_number,
          total,
        });
        setCart([]);
        setShowOrderForm(false);
      } else {
        alert(`Failed to place order: ${res.error}`);
      }
    } catch (err: unknown) {
      console.error("Order placement error:", err);
      alert("An error occurred while placing your order. Please try again.");
    } finally {
      setOrderLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FBFBFA] p-6 space-y-6 animate-pulse max-w-lg mx-auto flex flex-col justify-center">
        <div className="flex gap-4 items-center justify-center">
          <div className="w-16 h-16 bg-[#EAEAEA] rounded-[6px]" />
        </div>
        <div className="h-6 w-32 bg-[#EAEAEA] rounded-md mx-auto" />
        <div className="h-10 w-full bg-[#EAEAEA] rounded-md" />
        <div className="h-[300px] w-full bg-white border border-[#EAEAEA] rounded-[6px]" />
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="rounded-[8px] border border-[#9F2F2D]/20 bg-[#FDEBEC] p-6 text-center space-y-4 max-w-md mx-auto mt-12">
        <div className="w-12 h-12 rounded-full bg-[#9F2F2D]/10 flex items-center justify-center mx-auto text-[#9F2F2D]">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-[#111111]">Restaurant Menu Unavailable</h3>
        <p className="text-xs text-[#787774]">{error || "Could not find the specified restaurant menu."}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-[#111111] text-white text-xs font-semibold rounded-[4px]"
        >
          Retry
        </button>
      </div>
    );
  }

  // Order confirmation view
  if (orderConfirmation) {
    return (
      <div className="min-h-screen bg-[#FBFBFA] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-sm w-full rounded-lg border border-[#EAEAEA] bg-white p-8 text-center space-y-5"
        >
          <div className="w-16 h-16 rounded-full bg-[#EDF3EC] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-[#346538]" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-1 text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>
              Order Placed
            </h2>
            <p className="text-xs text-[#787774]">
              Your food is being prepared at {restaurant.name}
            </p>
          </div>

          <div className="rounded-md bg-[#FBFBFA] border border-[#EAEAEA] p-4 space-y-2 font-mono text-xs text-[#787774]">
            <div className="flex justify-between">
              <span>Order Number</span>
              <span className="font-bold text-[#111111]">{orderConfirmation.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span>Total</span>
              <span className="font-bold text-[#111111]">{formatCurrency(orderConfirmation.total)}</span>
            </div>
            {table && (
              <div className="flex justify-between">
                <span>Table</span>
                <span className="font-bold text-[#111111]">{table}</span>
              </div>
            )}
          </div>

          <Link
            href={`/order/${orderConfirmation.orderNumber}?phone=${encodeURIComponent(orderFormData.customerPhone.trim())}`}
            className="w-full py-3 rounded-[6px] text-xs font-bold text-white bg-[#111111] hover:bg-[#333333] flex items-center justify-center gap-2 cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Track Your Order
          </Link>

          <button
            onClick={() => {
              setOrderConfirmation(null);
              setCartOpen(false);
            }}
            className="w-full py-3 rounded-[6px] text-xs font-semibold border border-[#EAEAEA] hover:bg-[#F7F6F3] bg-white text-[#111111] transition-colors cursor-pointer"
          >
            Back to Menu
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBFBFA] pb-24 text-[#111111]">
      {/* Table Indicator */}
      {table && (
        <div className="bg-[#EDF3EC] border-b border-[#346538]/20 px-4 py-2 text-center">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#346538]">
            Table {table}
          </span>
        </div>
      )}

      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#FBFBFA]/90 backdrop-blur-md border-b border-[#EAEAEA]">
        {/* Restaurant Info */}
        <div className="px-4 py-4 max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {/* Business profile logo container supporting base64 (data:) and HTTP URLs */}
              <div className="w-12 h-12 rounded-[6px] border border-[#EAEAEA] bg-white flex items-center justify-center overflow-hidden shrink-0">
                {restaurant.logo && (restaurant.logo.startsWith("http") || restaurant.logo.startsWith("data:")) ? (
                  <img src={restaurant.logo} alt={restaurant.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-sm font-bold text-[#111111] font-mono">
                    {restaurant.name.substring(0, 2).toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <h1 className="text-md font-bold text-[#111111]" style={{ fontFamily: "var(--font-display)" }}>
                  {restaurant.name}
                </h1>
                <div className="flex items-center gap-2 text-[10px] text-[#787774] font-mono">
                  <span className="flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-[#956400] text-[#956400]" />
                    {restaurant.rating}
                  </span>
                  <span>&bull;</span>
                  <span>{restaurant.reviews} reviews</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button 
                onClick={toggleTheme} 
                className="p-2 rounded-[6px] border border-[#EAEAEA] hover:bg-[#F7F6F3] bg-white text-[#111111] transition-colors"
                aria-label="Toggle theme"
              >
                {darkMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </button>
              <button 
                className="p-2 rounded-[6px] border border-[#EAEAEA] hover:bg-[#F7F6F3] bg-white text-[#111111] transition-colors"
                aria-label="Share page"
              >
                <Share2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Search + Veg Toggle */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#787774]" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-[6px] bg-white border border-[#EAEAEA] text-xs placeholder:text-[#787774] focus:outline-none focus:border-[#111111] font-sans"
              />
            </div>
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={cn(
                "px-3 py-2 rounded-[6px] text-xs font-semibold border transition-all flex items-center gap-1 shrink-0 font-mono",
                vegOnly
                  ? "border-[#346538]/50 bg-[#EDF3EC] text-[#346538]"
                  : "border-[#EAEAEA] bg-white text-[#787774]"
              )}
            >
              <Leaf className="w-3.5 h-3.5" />
              VEG
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 overflow-x-auto scrollbar-none max-w-lg mx-auto">
          <div className="flex gap-2 pb-3">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={cn(
                  "px-3.5 py-1.5 rounded-[6px] text-xs font-semibold whitespace-nowrap transition-all font-mono",
                  activeCategory === cat.id
                    ? "bg-[#111111] text-white"
                    : "bg-white border border-[#EAEAEA] text-[#787774] hover:border-[#111111]/30"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="px-4 py-6 space-y-8 max-w-lg mx-auto">
        {menuCategories.map((category) => {
          const filteredItems = category.items.filter((item) => {
            const matchesSearch = !searchQuery ||
              item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              item.description.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesVeg = !vegOnly || item.tags.some(t => t.toLowerCase() === "veg");
            return matchesSearch && matchesVeg;
          });

          if (filteredItems.length === 0) return null;

          return (
            <div key={category.id} ref={(el) => { categoryRefs.current[category.id] = el; }} className="space-y-4">
              <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-[#111111] border-b border-[#EAEAEA] pb-2 flex items-center gap-2">
                <span>{category.name}</span>
                <span className="text-[10px] text-[#787774] font-normal font-mono">({filteredItems.length})</span>
              </h2>

              <div className="space-y-3">
                {filteredItems.map((item) => {
                  const qty = getCartQuantity(item.id);
                  const isUnavailable = item.availability !== "AVAILABLE";
                  const isVeg = item.tags.some(t => t.toLowerCase() === "veg");

                  return (
                    <motion.div
                      key={item.id}
                      variants={revealAnimation}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className={cn(
                        "rounded-lg border border-[#EAEAEA] bg-white p-4 transition-all",
                        isUnavailable && "opacity-60"
                      )}
                    >
                      <div className="flex gap-4">
                        {/* Image / Fallback (No Emojis) */}
                        <div className="w-20 h-20 rounded-[6px] border border-[#EAEAEA] bg-[#FBFBFA] flex items-center justify-center shrink-0 relative overflow-hidden">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <PlateIcon className="w-8 h-8 text-[#787774]/20" />
                          )}
                          {item.featured && (
                            <div className="absolute top-1 left-1 px-1 py-0.5 rounded-[4px] bg-[#FBF3DB] border border-[#956400]/30 text-[8px] font-mono font-bold text-[#956400]">
                              FEATURED
                            </div>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1.5">
                              {isVeg ? (
                                <span className="w-3.5 h-3.5 border border-[#346538]/60 bg-[#EDF3EC] rounded-sm flex items-center justify-center shrink-0">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#346538]" />
                                </span>
                              ) : (
                                <span className="w-3.5 h-3.5 border border-[#9F2F2D]/60 bg-[#FDEBEC] rounded-sm flex items-center justify-center shrink-0">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#9F2F2D]" />
                                </span>
                              )}
                              <span className="text-xs font-bold text-[#111111] truncate">{item.name}</span>
                            </div>
                            <p className="text-[11px] text-[#787774] leading-relaxed line-clamp-2">
                              {item.description}
                            </p>
                          </div>

                          {/* Price & Cart Actions */}
                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-baseline gap-1.5 font-mono text-xs">
                              <span className="font-bold text-[#111111]">
                                {formatCurrency(item.discountPrice || item.price)}
                              </span>
                              {item.discountPrice && (
                                <span className="text-[10px] text-[#787774] line-through">
                                  {formatCurrency(item.price)}
                                </span>
                              )}
                            </div>

                            {isUnavailable ? (
                              <span className={cn(
                                "text-[10px] font-bold font-mono uppercase tracking-wider",
                                item.availability === "OUT_OF_STOCK" ? "text-[#9F2F2D]" : "text-[#956400]"
                              )}>
                                {item.availability === "OUT_OF_STOCK" ? "Out of Stock" : "Coming Soon"}
                              </span>
                            ) : qty === 0 ? (
                              <button
                                onClick={() => addToCart(item)}
                                className="px-3.5 py-1.5 rounded-[4px] text-[10px] font-bold font-mono border border-[#EAEAEA] hover:border-[#111111] bg-white text-[#111111] cursor-pointer"
                              >
                                ADD
                              </button>
                            ) : (
                              <div className="flex items-center gap-1.5 border border-[#EAEAEA] bg-[#FBFBFA] rounded-[4px] p-0.5">
                                <button 
                                  onClick={() => removeFromCart(item.id)} 
                                  className="w-6 h-6 flex items-center justify-center text-[#111111] hover:bg-[#EAEAEA] rounded-[2px]"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-[11px] font-mono font-bold text-[#111111] w-4 text-center">{qty}</span>
                                <button 
                                  onClick={() => addToCart(item)} 
                                  className="w-6 h-6 flex items-center justify-center text-[#111111] hover:bg-[#EAEAEA] rounded-[2px]"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Restaurant Footer Info */}
      <div className="px-4 py-6 space-y-3 max-w-lg mx-auto">
        <div className="rounded-lg border border-[#EAEAEA] bg-white p-4 space-y-3 font-mono text-[11px] text-[#787774]">
          {restaurant.address && (
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#787774] shrink-0" />
              <span>{restaurant.address}</span>
            </div>
          )}
          {restaurant.hours && (
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#787774] shrink-0" />
              <span>{restaurant.hours}</span>
            </div>
          )}
          {restaurant.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#787774] shrink-0" />
              <a href={`tel:${restaurant.phone}`} className="text-[#1F6C9F] hover:underline">{restaurant.phone}</a>
            </div>
          )}
        </div>
        <div className="text-center text-[10px] font-mono text-[#787774] py-4">
          Powered by{" "}
          <Link href="/" className="font-bold text-[#111111] hover:underline">Rateme</Link>
        </div>
      </div>

      {/* Floating Cart Button (No primary gradients or heavy shadows) */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 p-4 z-40"
          >
            <button
              onClick={() => setCartOpen(true)}
              className="w-full max-w-lg mx-auto flex items-center justify-between px-5 py-3.5 rounded-[6px] bg-[#111111] text-white hover:bg-[#333333] transition-all border border-[#111111] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingCart className="w-4 h-4" />
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-white text-[#111111] text-[9px] font-bold flex items-center justify-center font-mono">
                    {cartCount}
                  </span>
                </div>
                <span className="text-xs font-semibold font-mono uppercase tracking-wider">
                  {cartCount} {cartCount === 1 ? "item" : "items"} added
                </span>
              </div>
              <span className="text-sm font-bold font-mono">{formatCurrency(cartTotal)}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
              onClick={() => { setCartOpen(false); setShowOrderForm(false); }}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] bg-white rounded-t-xl border-t border-[#EAEAEA] overflow-y-auto"
            >
              <div className="p-5 max-w-lg mx-auto">
                <div className="flex items-center justify-between mb-4 border-b border-[#EAEAEA] pb-3">
                  <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-[#111111]">
                    {showOrderForm ? "Confirm Order" : "Your Cart"}
                  </h3>
                  <button 
                    onClick={() => { setCartOpen(false); setShowOrderForm(false); }} 
                    className="p-1 rounded-[4px] border border-[#EAEAEA] hover:bg-[#F7F6F3]"
                    aria-label="Close cart"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Cart Items */}
                <div className="space-y-2 mb-4">
                  {cart.map((cartItem) => (
                    <div key={cartItem.menuItem.id} className="flex items-center justify-between p-3 rounded-lg border border-[#EAEAEA] bg-[#FBFBFA]">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-[4px] border border-[#EAEAEA] bg-white flex items-center justify-center overflow-hidden shrink-0">
                          {cartItem.menuItem.image ? (
                            <img src={cartItem.menuItem.image} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <PlateIcon className="w-4 h-4 text-[#787774]/30" />
                          )}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#111111]">{cartItem.menuItem.name}</div>
                          <div className="text-[10px] font-mono text-[#787774]">
                            {formatCurrency(cartItem.menuItem.discountPrice || cartItem.menuItem.price)}
                          </div>
                        </div>
                      </div>
                      {!showOrderForm ? (
                        <div className="flex items-center gap-1.5 border border-[#EAEAEA] bg-white rounded-[4px] p-0.5">
                          <button 
                            onClick={() => removeFromCart(cartItem.menuItem.id)} 
                            className="w-6 h-6 flex items-center justify-center text-[#111111] hover:bg-[#F7F6F3] rounded-[2px]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-[10px] font-mono font-bold text-[#111111] w-4 text-center">{cartItem.quantity}</span>
                          <button 
                            onClick={() => addToCart(cartItem.menuItem)} 
                            className="w-6 h-6 flex items-center justify-center text-[#111111] hover:bg-[#F7F6F3] rounded-[2px]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs font-bold font-mono text-[#111111]">x{cartItem.quantity}</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Total Calc */}
                <div className="border-t border-[#EAEAEA] pt-4 mb-4 font-mono text-xs text-[#787774] space-y-1.5">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#111111]">{formatCurrency(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (5%)</span>
                    <span className="font-semibold text-[#111111]">{formatCurrency(cartTotal * 0.05)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold mt-2 pt-2 border-t border-[#EAEAEA] text-[#111111]">
                    <span>Total</span>
                    <span>{formatCurrency(cartTotal * 1.05)}</span>
                  </div>
                </div>

                {/* Forms */}
                <AnimatePresence mode="wait">
                  {showOrderForm ? (
                    <motion.div
                      key="order-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      {table && (
                        <div className="rounded-lg bg-[#EDF3EC] border border-[#346538]/20 p-3 text-center">
                          <span className="text-[10px] font-mono font-bold text-[#346538]">
                            DINE-IN AT TABLE {table}
                          </span>
                        </div>
                      )}

                      {!table && (
                        <div>
                          <label className="block text-[10px] font-bold font-mono text-[#111111] uppercase tracking-wider mb-1.5">Order Type</label>
                          <div className="flex gap-2">
                            {[
                              { value: "DINE_IN", label: "Dine In" },
                              { value: "PICKUP", label: "Takeaway" },
                            ].map((mode) => (
                              <button
                                key={mode.value}
                                type="button"
                                onClick={() => setOrderFormData((prev) => ({ ...prev, mode: mode.value }))}
                                className={cn(
                                  "flex-1 py-2 rounded-[6px] text-xs font-semibold border transition-all font-mono",
                                  orderFormData.mode === mode.value
                                    ? "bg-[#111111] text-white border-[#111111]"
                                    : "border-[#EAEAEA] bg-white text-[#787774]"
                                )}
                              >
                                {mode.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Customer Name */}
                      <div>
                        <label className="block text-[10px] font-bold font-mono text-[#111111] uppercase tracking-wider mb-1.5">
                          <User className="w-3.5 h-3.5 inline mr-1" />
                          Name
                        </label>
                        <input
                          type="text"
                          value={orderFormData.customerName}
                          onChange={(e) => setOrderFormData((prev) => ({ ...prev, customerName: e.target.value }))}
                          placeholder="e.g. Raj"
                          className="w-full px-3.5 py-2 rounded-[6px] bg-[#FBFBFA] border border-[#EAEAEA] text-xs placeholder:text-[#787774] focus:outline-none focus:border-[#111111]"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-[10px] font-bold font-mono text-[#111111] uppercase tracking-wider mb-1.5">
                          <Phone className="w-3.5 h-3.5 inline mr-1" />
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={orderFormData.customerPhone}
                          onChange={(e) => setOrderFormData((prev) => ({ ...prev, customerPhone: e.target.value }))}
                          placeholder="+91 98765 43210"
                          className="w-full px-3.5 py-2 rounded-[6px] bg-[#FBFBFA] border border-[#EAEAEA] text-xs placeholder:text-[#787774] focus:outline-none focus:border-[#111111]"
                        />
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="block text-[10px] font-bold font-mono text-[#111111] uppercase tracking-wider mb-1.5">
                          <FileText className="w-3.5 h-3.5 inline mr-1" />
                          Instructions (optional)
                        </label>
                        <input
                          type="text"
                          value={orderFormData.notes}
                          onChange={(e) => setOrderFormData((prev) => ({ ...prev, notes: e.target.value }))}
                          placeholder="e.g. Less spicy, extra cheese"
                          className="w-full px-3.5 py-2 rounded-[6px] bg-[#FBFBFA] border border-[#EAEAEA] text-xs placeholder:text-[#787774] focus:outline-none focus:border-[#111111]"
                        />
                      </div>

                      {/* Action buttons */}
                      <div className="space-y-2 pt-2">
                        <button
                          onClick={handlePlaceOrder}
                          disabled={orderLoading}
                          className="w-full py-3 rounded-[6px] text-xs font-bold text-white bg-[#111111] hover:bg-[#333333] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                          {orderLoading ? "Placing Order..." : `Place Order \u2022 ${formatCurrency(cartTotal * 1.05)}`}
                        </button>
                        <button
                          onClick={() => setShowOrderForm(false)}
                          className="w-full py-2.5 rounded-[6px] text-xs font-semibold border border-[#EAEAEA] hover:bg-[#F7F6F3] bg-white text-[#111111] transition-colors cursor-pointer"
                        >
                          Back to Cart
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="cart-actions" className="space-y-3">
                      <button
                        onClick={handleProceedToOrder}
                        className="w-full py-3 rounded-[6px] text-xs font-bold text-white bg-[#111111] hover:bg-[#333333] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Proceed to Order &bull; {formatCurrency(cartTotal * 1.05)}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PublicMenuPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FBFBFA] p-6 space-y-6 animate-pulse max-w-lg mx-auto flex flex-col justify-center">
        <div className="flex gap-4 items-center justify-center">
          <div className="w-16 h-16 bg-[#EAEAEA] rounded-[6px]" />
        </div>
        <div className="h-6 w-32 bg-[#EAEAEA] rounded-md mx-auto" />
        <div className="h-10 w-full bg-[#EAEAEA] rounded-md" />
        <div className="h-[300px] w-full bg-white border border-[#EAEAEA] rounded-[6px]" />
      </div>
    }>
      <MenuPageContent />
    </Suspense>
  );
}
