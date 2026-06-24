"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Search, Star, Leaf, ShoppingCart, Plus, Minus, X, Phone, Clock, MapPin, Share2, Moon, Sun, AlertCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { cn, formatCurrency } from "@/lib/utils";
import { getPublicMenu } from "@/app/actions/dashboard";



interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  emoji: string;
  tags: string[];
  availability: "AVAILABLE" | "OUT_OF_STOCK" | "COMING_SOON";
  featured: boolean;
}

interface MenuCategory {
  id: string;
  name: string;
  emoji: string;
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

export default function PublicMenuPage() {
  const params = useParams();
  const slug = params?.slug as string;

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
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadMenu();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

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
      if (existing && existing.quantity > 1) {
        return prev.map((c) => c.menuItem.id === itemId ? { ...c, quantity: c.quantity - 1 } : c);
      }
      return prev.filter((c) => c.menuItem.id !== itemId);
    });
  };

  const getCartQuantity = (itemId: string) => cart.find((c) => c.menuItem.id === itemId)?.quantity || 0;

  const cartTotal = cart.reduce((sum, c) => sum + (c.menuItem.discountPrice || c.menuItem.price) * c.quantity, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    categoryRefs.current[categoryId]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.setAttribute("data-theme", darkMode ? "light" : "dark");
  };

  const handlePlaceOrder = () => {
    if (typeof window === "undefined") return;
    const phone = window.prompt("To place your order at Spice Garden, please enter your contact phone number:");
    if (phone === null) return;
    const trimmed = phone.trim();
    if (!trimmed) {
      window.alert("Please enter a valid phone number to complete order.");
      return;
    }
    localStorage.setItem("rateme_last_phone", trimmed);
    setCart([]);
    setCartOpen(false);
    window.alert("🎉 Order placed successfully! Your food is being prepared. You can scan the QR code to leave a review anytime — we will auto-detect your items.");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg)] p-6 space-y-6 animate-pulse max-w-lg mx-auto">
        <div className="flex gap-4 items-center">
          <div className="w-16 h-16 bg-[var(--bg-overlay)] rounded-2xl" />
          <div className="space-y-2 flex-1">
            <div className="h-6 w-32 bg-[var(--bg-overlay)] rounded-lg" />
            <div className="h-4 w-48 bg-[var(--bg-overlay)] rounded-lg" />
          </div>
        </div>
        <div className="h-10 w-full bg-[var(--bg-overlay)] rounded-xl" />
        <div className="h-[300px] w-full bg-[var(--bg-raised)] border border-[var(--border)] rounded-2xl" />
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="rounded-2xl border border-[var(--color-error)]/20 bg-[var(--color-error)]/5 p-6 text-center space-y-4 max-w-md mx-auto mt-12">
        <div className="w-12 h-12 rounded-full bg-[var(--color-error)]/10 flex items-center justify-center mx-auto text-[var(--color-error)]">
          <AlertCircle className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold">Restaurant Menu Unavailable</h3>
        <p className="text-sm text-[var(--text-muted)]">{error || "Could not find the specified restaurant menu."}</p>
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
    <div className="min-h-screen bg-[var(--bg)] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[var(--bg)]/80 backdrop-blur-xl border-b border-[var(--border)]">
        {/* Restaurant Info */}
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center text-2xl shadow-[var(--shadow-glow-sm)]">
                {restaurant.logo || "🌶️"}
              </div>
              <div>
                <h1 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
                  {restaurant.name}
                </h1>
                <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-[var(--color-star)] text-[var(--color-star)]" />
                    {restaurant.rating}
                  </span>
                  <span>•</span>
                  <span>{restaurant.reviews} reviews</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={toggleTheme} className="p-2 rounded-xl hover:bg-[var(--bg-overlay)] transition-colors">
                {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
              <button className="p-2 rounded-xl hover:bg-[var(--bg-overlay)] transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search + Veg Toggle */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)]/50"
              />
            </div>
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={cn(
                "px-3 py-2.5 rounded-xl text-sm font-medium border transition-all flex items-center gap-1.5 shrink-0",
                vegOnly
                  ? "border-green-500/50 bg-green-500/10 text-green-400"
                  : "border-[var(--border)] text-[var(--text-muted)]"
              )}
            >
              <Leaf className="w-4 h-4" />
              Veg
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 overflow-x-auto scrollbar-none">
          <div className="flex gap-2 pb-3">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToCategory(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all",
                  activeCategory === cat.id
                    ? "gradient-primary text-white shadow-[var(--shadow-glow-sm)]"
                    : "bg-[var(--bg-raised)] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--color-primary-500)]/30"
                )}
              >
                {cat.emoji || "🍛"} {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="px-4 py-4 space-y-8">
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
            <div key={category.id} ref={(el) => { categoryRefs.current[category.id] = el; }}>
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "var(--font-display)" }}>
                <span>{category.emoji || "🍛"}</span>
                {category.name}
                <span className="text-xs text-[var(--text-muted)] font-normal">({filteredItems.length})</span>
              </h2>

              <div className="space-y-3">
                {filteredItems.map((item) => {
                  const qty = getCartQuantity(item.id);
                  const isUnavailable = item.availability !== "AVAILABLE";
                  const isVeg = item.tags.some(t => t.toLowerCase() === "veg");

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className={cn(
                        "rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 transition-all",
                        isUnavailable && "opacity-60"
                      )}
                    >
                      <div className="flex gap-3">
                        {/* Image */}
                        <div className="w-20 h-20 rounded-xl bg-[var(--bg-overlay)] flex items-center justify-center text-3xl shrink-0 relative">
                          {item.emoji || "🍛"}
                          {item.featured && (
                            <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--color-star)] flex items-center justify-center">
                              <Star className="w-3 h-3 text-white fill-white" />
                            </div>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-1.5 mb-0.5">
                                {isVeg ? (
                                  <span className="w-4 h-4 border-2 border-green-500 rounded-sm flex items-center justify-center">
                                    <span className="w-2 h-2 rounded-full bg-green-500" />
                                  </span>
                                ) : (
                                  <span className="w-4 h-4 border-2 border-red-500 rounded-sm flex items-center justify-center">
                                    <span className="w-2 h-2 rounded-full bg-red-500" />
                                  </span>
                                )}
                                <span className="text-sm font-semibold">{item.name}</span>
                              </div>
                              <p className="text-xs text-[var(--text-muted)] line-clamp-2 mb-2">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          {/* Tags */}
                          {item.tags.filter((t) => t.toLowerCase() !== "veg" && t.toLowerCase() !== "non-veg").length > 0 && (
                            <div className="flex flex-wrap gap-1 mb-2">
                              {item.tags
                                .filter((t) => t.toLowerCase() !== "veg" && t.toLowerCase() !== "non-veg")
                                .map((tag) => (
                                  <span key={tag} className="px-2 py-0.5 rounded-full bg-[var(--bg-overlay)] text-[10px] text-[var(--text-muted)] capitalize">
                                    {tag}
                                  </span>
                                ))}
                            </div>
                          )}

                          {/* Price & Cart */}
                          <div className="flex items-center justify-between">
                            <div className="flex items-baseline gap-2">
                              <span className="text-base font-bold">
                                {formatCurrency(item.discountPrice || item.price)}
                              </span>
                              {item.discountPrice && (
                                <span className="text-xs text-[var(--text-muted)] line-through">
                                  {formatCurrency(item.price)}
                                </span>
                              )}
                              {item.discountPrice && (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold text-[var(--color-success)] bg-[var(--color-success)]/10">
                                  {Math.round((1 - item.discountPrice / item.price) * 100)}% OFF
                                </span>
                              )}
                            </div>

                            {isUnavailable ? (
                              <span className={cn(
                                "px-3 py-1.5 rounded-xl text-xs font-medium",
                                item.availability === "OUT_OF_STOCK" ? "text-[var(--color-error)]" : "text-[var(--color-warning)]"
                              )}>
                                {item.availability === "OUT_OF_STOCK" ? "Out of Stock" : "Coming Soon"}
                              </span>
                            ) : qty === 0 ? (
                              <button
                                onClick={() => addToCart(item)}
                                className="px-4 py-1.5 rounded-xl text-xs font-semibold border border-[var(--color-primary-500)]/50 text-[var(--color-primary-400)] hover:bg-[var(--color-primary-500)]/10 transition-all"
                              >
                                ADD
                              </button>
                            ) : (
                              <div className="flex items-center gap-2 rounded-xl gradient-primary px-1 py-0.5">
                               <button onClick={() => removeFromCart(item.id)} className="w-7 h-7 flex items-center justify-center text-white rounded-lg hover:bg-white/10">
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="text-sm font-bold text-white w-5 text-center">{qty}</span>
                                <button onClick={() => addToCart(item)} className="w-7 h-7 flex items-center justify-center text-white rounded-lg hover:bg-white/10">
                                  <Plus className="w-3.5 h-3.5" />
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
      <div className="px-4 py-6 space-y-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)] p-4 space-y-3">
          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <span className="text-sm text-[var(--text-secondary)]">{restaurant.address}</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <span className="text-sm text-[var(--text-secondary)]">{restaurant.hours}</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
            <a href={`tel:${restaurant.phone}`} className="text-sm text-[var(--color-primary-400)]">{restaurant.phone}</a>
          </div>
        </div>
        <div className="text-center text-xs text-[var(--text-muted)] py-4">
          Powered by{" "}
          <Link href="/" className="font-semibold text-[var(--color-primary-500)]">Rateme</Link>
        </div>
      </div>

      {/* Floating Cart Button */}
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
              className="w-full max-w-lg mx-auto flex items-center justify-between px-6 py-4 rounded-2xl gradient-primary text-white shadow-[var(--shadow-glow-lg)] hover:shadow-[var(--shadow-glow-lg)] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingCart className="w-5 h-5" />
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-white text-[var(--color-primary-700)] text-xs font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                </div>
                <span className="font-semibold">
                  {cartCount} {cartCount === 1 ? "item" : "items"} added
                </span>
              </div>
              <span className="text-lg font-bold">{formatCurrency(cartTotal)}</span>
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
              className="fixed inset-0 bg-black/50 z-50"
              onClick={() => setCartOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 z-50 max-h-[80vh] bg-[var(--bg-raised)] rounded-t-3xl border-t border-[var(--border)] overflow-y-auto"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
                    Your Order
                  </h3>
                  <button onClick={() => setCartOpen(false)} className="p-2 rounded-xl hover:bg-[var(--bg-overlay)]">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 mb-6">
                  {cart.map((cartItem) => (
                    <div key={cartItem.menuItem.id} className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-overlay)]">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{cartItem.menuItem.emoji || "🍛"}</span>
                        <div>
                          <div className="text-sm font-semibold">{cartItem.menuItem.name}</div>
                          <div className="text-xs text-[var(--text-muted)]">
                            {formatCurrency(cartItem.menuItem.discountPrice || cartItem.menuItem.price)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => removeFromCart(cartItem.menuItem.id)} className="w-7 h-7 rounded-lg border border-[var(--border)] flex items-center justify-center">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-bold w-5 text-center">{cartItem.quantity}</span>
                        <button onClick={() => addToCart(cartItem.menuItem)} className="w-7 h-7 rounded-lg border border-[var(--border)] flex items-center justify-center">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="border-t border-[var(--border)] pt-4 mb-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-[var(--text-secondary)]">Subtotal</span>
                    <span className="font-semibold">{formatCurrency(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-[var(--text-secondary)]">GST (5%)</span>
                    <span className="font-semibold">{formatCurrency(cartTotal * 0.05)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold mt-3 pt-3 border-t border-[var(--border)]">
                    <span>Total</span>
                    <span>{formatCurrency(cartTotal * 1.05)}</span>
                  </div>
                </div>

                {/* Order Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handlePlaceOrder}
                    className="w-full py-3.5 rounded-xl text-sm font-semibold text-white gradient-primary shadow-[var(--shadow-glow-sm)] hover:shadow-[var(--shadow-glow-md)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Place Order • {formatCurrency(cartTotal * 1.05)}
                  </button>
                  <button className="w-full py-3.5 rounded-xl text-sm font-semibold border border-green-500/50 text-green-400 hover:bg-green-500/10 transition-all flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    Order via WhatsApp
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
