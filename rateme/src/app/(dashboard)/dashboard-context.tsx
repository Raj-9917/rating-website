"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getUserBranch, getOverviewData, getReviews, getOrders, getMenuData, getFeedback } from "@/app/actions/dashboard";

export interface DashboardContextType {
  branchId: string;
  businessId: string;
  businessName: string;
  businessSlug: string;
  userName: string;
  userId: string;
  userEmail: string;
  userInitials: string;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  
  // Badge counts
  reviewCount: number;
  activeOrderCount: number;
  setReviewCount: React.Dispatch<React.SetStateAction<number>>;
  setActiveOrderCount: React.Dispatch<React.SetStateAction<number>>;

  // Cache data
  overviewData: any | null;
  reviews: any[] | null;
  orders: any[] | null;
  menuData: any[] | null;
  feedback: any[] | null;

  // Cache loading
  overviewLoading: boolean;
  reviewsLoading: boolean;
  ordersLoading: boolean;
  menuLoading: boolean;
  feedbackLoading: boolean;

  // Fetch actions
  fetchOverview: (force?: boolean) => Promise<void>;
  fetchReviews: (force?: boolean) => Promise<void>;
  fetchOrders: (force?: boolean) => Promise<void>;
  fetchMenu: (force?: boolean) => Promise<void>;
  fetchFeedback: (force?: boolean) => Promise<void>;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [branchId, setBranchId] = useState("");
  const [businessId, setBusinessId] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessSlug, setBusinessSlug] = useState("");
  const [userName, setUserName] = useState("");
  const [userId, setUserId] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userInitials, setUserInitials] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Dynamic badge counts
  const [reviewCount, setReviewCount] = useState(0);
  const [activeOrderCount, setActiveOrderCount] = useState(0);

  // Cached data state
  const [overviewData, setOverviewData] = useState<any | null>(null);
  const [reviews, setReviews] = useState<any[] | null>(null);
  const [orders, setOrders] = useState<any[] | null>(null);
  const [menuData, setMenuData] = useState<any[] | null>(null);
  const [feedback, setFeedback] = useState<any[] | null>(null);

  // Loading states
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [menuLoading, setMenuLoading] = useState(false);
  const [feedbackLoading, setFeedbackLoading] = useState(false);

  const fetchOverview = useCallback(async (force = false) => {
    if (!branchId) return;
    if (overviewLoading) return;
    if (overviewData && !force) {
      getOverviewData(branchId).then((res) => {
        if (res.success) {
          setOverviewData(res.data);
          if (res.data?.stats?.activeOrders !== undefined) {
            setActiveOrderCount(parseInt(res.data.stats.activeOrders, 10) || 0);
          }
          if (res.data?.stats?.totalReviews !== undefined) {
            setReviewCount(parseInt(res.data.stats.totalReviews, 10) || 0);
          }
        }
      }).catch(err => console.error("Revalidate overview error:", err));
      return;
    }
    try {
      setOverviewLoading(true);
      const res = await getOverviewData(branchId);
      if (res.success) {
        setOverviewData(res.data);
        if (res.data?.stats?.activeOrders !== undefined) {
          setActiveOrderCount(parseInt(res.data.stats.activeOrders, 10) || 0);
        }
        if (res.data?.stats?.totalReviews !== undefined) {
          setReviewCount(parseInt(res.data.stats.totalReviews, 10) || 0);
        }
      }
    } catch (err) {
      console.error("fetchOverview error:", err);
    } finally {
      setOverviewLoading(false);
    }
  }, [branchId, overviewData, overviewLoading]);

  const fetchReviews = useCallback(async (force = false) => {
    if (!branchId) return;
    if (reviewsLoading) return;
    if (reviews && !force) {
      getReviews(branchId).then((res) => {
        if (res.success) {
          setReviews(res.data);
          setReviewCount(res.data.length);
        }
      }).catch(err => console.error("Revalidate reviews error:", err));
      return;
    }
    try {
      setReviewsLoading(true);
      const res = await getReviews(branchId);
      if (res.success) {
        setReviews(res.data);
        setReviewCount(res.data.length);
      }
    } catch (err) {
      console.error("fetchReviews error:", err);
    } finally {
      setReviewsLoading(false);
    }
  }, [branchId, reviews, reviewsLoading]);

  const fetchOrders = useCallback(async (force = false) => {
    if (!branchId) return;
    if (ordersLoading) return;
    if (orders && !force) {
      getOrders(branchId).then((res) => {
        if (res.success) {
          setOrders(res.data);
          const active = res.data.filter((o: any) => !["DELIVERED", "CANCELLED"].includes(o.status)).length;
          setActiveOrderCount(active);
        }
      }).catch(err => console.error("Revalidate orders error:", err));
      return;
    }
    try {
      setOrdersLoading(true);
      const res = await getOrders(branchId);
      if (res.success) {
        setOrders(res.data);
        const active = res.data.filter((o: any) => !["DELIVERED", "CANCELLED"].includes(o.status)).length;
        setActiveOrderCount(active);
      }
    } catch (err) {
      console.error("fetchOrders error:", err);
    } finally {
      setOrdersLoading(false);
    }
  }, [branchId, orders, ordersLoading]);

  const fetchMenu = useCallback(async (force = false) => {
    if (!branchId) return;
    if (menuLoading) return;
    if (menuData && !force) {
      getMenuData(branchId).then((res) => {
        if (res.success) {
          setMenuData(res.data);
        }
      }).catch(err => console.error("Revalidate menu error:", err));
      return;
    }
    try {
      setMenuLoading(true);
      const res = await getMenuData(branchId);
      if (res.success) {
        setMenuData(res.data);
      }
    } catch (err) {
      console.error("fetchMenu error:", err);
    } finally {
      setMenuLoading(false);
    }
  }, [branchId, menuData, menuLoading]);

  const fetchFeedback = useCallback(async (force = false) => {
    if (!branchId) return;
    if (feedbackLoading) return;
    if (feedback && !force) {
      getFeedback(branchId).then((res) => {
        if (res.success) {
          setFeedback(res.data);
        }
      }).catch(err => console.error("Revalidate feedback error:", err));
      return;
    }
    try {
      setFeedbackLoading(true);
      const res = await getFeedback(branchId);
      if (res.success) {
        setFeedback(res.data);
      }
    } catch (err) {
      console.error("fetchFeedback error:", err);
    } finally {
      setFeedbackLoading(false);
    }
  }, [branchId, feedback, feedbackLoading]);

  const fetchDetails = useCallback(async () => {
    try {
      setLoading(true);
      const branchRes = await getUserBranch();
      if (branchRes.success) {
        setBranchId(branchRes.data.branchId);
        setBusinessId(branchRes.data.businessId);
        setBusinessName(branchRes.data.businessName);
        setBusinessSlug(branchRes.data.businessSlug);
        setUserId(branchRes.data.userId);

        const name = branchRes.data.userName || "User";
        setUserName(name);
        
        const initials = name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2) || "U";
        setUserInitials(initials);

        setUserEmail(branchRes.data.userEmail || "");
        
        // Set initial badge counts from the user branch result
        if (branchRes.data.reviewCount !== undefined) {
          setReviewCount(branchRes.data.reviewCount);
        }
        if (branchRes.data.activeOrderCount !== undefined) {
          setActiveOrderCount(branchRes.data.activeOrderCount);
        }
        
        setError(null);

        // Pre-fetch all other dashboard data in the background asynchronously to make tab switching instant!
        const bId = branchRes.data.branchId;
        if (bId) {
          getOverviewData(bId).then(res => res.success && setOverviewData(res.data)).catch(err => console.error("Prefetch overview error:", err));
          getReviews(bId).then(res => res.success && setReviews(res.data)).catch(err => console.error("Prefetch reviews error:", err));
          getOrders(bId).then(res => res.success && setOrders(res.data)).catch(err => console.error("Prefetch orders error:", err));
          getMenuData(bId).then(res => res.success && setMenuData(res.data)).catch(err => console.error("Prefetch menu error:", err));
          getFeedback(bId).then(res => res.success && setFeedback(res.data)).catch(err => console.error("Prefetch feedback error:", err));
        }
      } else {
        setError(branchRes.error || "Failed to resolve user branch details.");
      }
    } catch (err) {
      console.error("DashboardProvider error:", err);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchDetails();
    
    // Listen for custom settings update events to re-fetch
    window.addEventListener("business_settings_update", fetchDetails);
    window.addEventListener("profile_settings_update", fetchDetails);
    return () => {
      window.removeEventListener("business_settings_update", fetchDetails);
      window.removeEventListener("profile_settings_update", fetchDetails);
    };
  }, [fetchDetails]);

  return (
    <DashboardContext.Provider
      value={{
        branchId,
        businessId,
        businessName,
        businessSlug,
        userName,
        userId,
        userEmail,
        userInitials,
        loading,
        error,
        refresh: fetchDetails,
        reviewCount,
        activeOrderCount,
        setReviewCount,
        setActiveOrderCount,
        overviewData,
        reviews,
        orders,
        menuData,
        feedback,
        overviewLoading,
        reviewsLoading,
        ordersLoading,
        menuLoading,
        feedbackLoading,
        fetchOverview,
        fetchReviews,
        fetchOrders,
        fetchMenu,
        fetchFeedback,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
}
