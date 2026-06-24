"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getUserBranch } from "@/app/actions/dashboard";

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

        const name = branchRes.data.userName || "Owner";
        setUserName(name);
        
        const initials = name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2) || "O";
        setUserInitials(initials);

        setUserEmail(branchRes.data.userEmail || "");
        setError(null);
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
