"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Building2,
  Lock,
  Mail,
  Phone,
  Save,
  Globe,
  Star,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  GitBranch,
  Users,
  Search,
  Gift,
  Edit,
  Plus,
  X,
  CreditCard,
  Layers,
  Check,
  Zap
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn, formatCurrency } from "@/lib/utils";
import { useDashboard } from "@/app/(dashboard)/dashboard-context";
import {
  getUserBranch,
  getBusinessSettings,
  updateBusinessSettings,
  updateUserProfile,
  getBranches,
  createBranch,
  getStaffData,
  updateStaffPermissions,
  getLoyaltyData,
  adjustCustomerPoints,
  updateBusinessIntegrations,
  updateBusinessBillingPlan,
  syncGoogleReviews
} from "@/app/actions/dashboard";

const fadeInUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

// Types
interface BranchData {
  id: string;
  name: string;
  address: string | null;
  phone: string | null;
  active: boolean;
  createdAt: Date | string;
}

interface StaffMember {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  permissions: {
    menuEdit?: boolean;
    reviewView?: boolean;
    ordersManage?: boolean;
    analyticsAccess?: boolean;
  };
  createdAt: string;
}

interface CustomerLoyalty {
  id: string;
  name: string;
  email: string;
  phone: string;
  points: number;
  tier: "BRONZE" | "SILVER" | "GOLD" | "PLATINUM";
  totalEarned: number;
  totalSpent: number;
  visitCount: number;
  lastVisit: string;
}

interface LoyaltyReward {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  active: boolean;
}

const tierColors = {
  BRONZE: "bg-amber-700/10 text-amber-500 border border-amber-600/20",
  SILVER: "bg-slate-400/10 text-slate-400 border border-slate-300/20",
  GOLD: "bg-yellow-500/10 text-yellow-500 border border-yellow-400/20",
  PLATINUM: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
};

export default function SettingsPage() {
  const { branchId, businessId, userName, userEmail, loading: contextLoading } = useDashboard();
  const [activeTab, setActiveTab] = useState<"profile" | "business" | "team" | "loyalty" | "integrations" | "billing">("profile");

  // Notifications/Banner states
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const [userId, setUserId] = useState<string>("");
  const [dbBusinessId, setDbBusinessId] = useState<string>("");

  // Profile Form State
  const [profileForm, setProfileForm] = useState({
    name: "",
    email: "",
    phone: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  // Business Form State
  const [businessForm, setBusinessForm] = useState({
    name: "",
    description: "",
    type: "RESTAURANT",
    logoUrl: "",
    coverUrl: "",
    googleReviewLink: "",
    website: "",
    phone: "",
    email: "",
  });

  // Consolidated Branches State
  const [branches, setBranches] = useState<BranchData[]>([]);
  const [branchesLoading, setBranchesLoading] = useState(false);
  const [showBranchModal, setShowBranchModal] = useState(false);
  const [newBranch, setNewBranch] = useState({ name: "", address: "", phone: "" });

  // Consolidated Staff State
  const [staffList, setStaffList] = useState<StaffMember[]>([]);
  const [staffLoading, setStaffLoading] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [editedPerms, setEditedPerms] = useState<StaffMember["permissions"]>({});

  // Consolidated Loyalty State
  const [customers, setCustomers] = useState<CustomerLoyalty[]>([]);
  const [rewards, setRewards] = useState<LoyaltyReward[]>([]);
  const [loyaltyLoading, setLoyaltyLoading] = useState(false);
  const [loyaltySearch, setLoyaltySearch] = useState("");
  const [loyaltyTier, setLoyaltyTier] = useState("ALL");
  const [selectedCust, setSelectedCust] = useState<CustomerLoyalty | null>(null);
  const [pointsChangeVal, setPointsChangeVal] = useState("");

  // Workspace settings & integrations state
  const [businessSettings, setBusinessSettings] = useState<any>({
    integrations: {
      google: { connected: true, placeId: "", syncFrequency: "1h" },
      whatsapp: { connected: false, phoneNumber: "", apiKey: "" },
      razorpay: { connected: false, keyId: "", keySecret: "" }
    },
    billing: {
      plan: "ENTERPRISE",
      renewsAt: "2026-07-10T00:00:00.000Z",
      paymentMethod: "Visa **** 4242"
    }
  });

  // Integrations form states
  const [googlePlaceId, setGooglePlaceId] = useState("");
  const [googleSyncFreq, setGoogleSyncFreq] = useState("1h");
  const [whatsappPhone, setWhatsappPhone] = useState("");
  const [whatsappKey, setWhatsappKey] = useState("");
  const [razorpayKeyId, setRazorpayKeyId] = useState("");
  const [razorpaySecret, setRazorpaySecret] = useState("");

  const handleUpdateIntegrations = async (type: "google" | "whatsapp" | "razorpay", data: any) => {
    const targetBusinessId = dbBusinessId || businessId;
    if (!targetBusinessId) return;
    
    try {
      setLoading(true);
      const res = await updateBusinessIntegrations(targetBusinessId, {
        [type]: data
      });
      
      if (res.success) {
        setBusinessSettings(res.data);
        
        let extraMsg = "";
        if (type === "google" && data.connected && data.placeId && branchId) {
          try {
            const syncRes = await syncGoogleReviews(branchId);
            if (syncRes.success) {
              extraMsg = ` Successfully synced ${syncRes.count} reviews from Google Maps.`;
            } else {
              extraMsg = ` (Auto-sync warning: ${syncRes.error})`;
            }
          } catch (syncErr: any) {
            console.error("Auto-sync failed on settings save:", syncErr);
          }
        }
        
        setStatus({ 
          type: "success", 
          message: `${type.charAt(0).toUpperCase() + type.slice(1)} integration settings updated successfully!${extraMsg}` 
        });
      } else {
        setStatus({ type: "error", message: res.error || `Failed to update ${type} integrations.` });
      }
    } catch (err: unknown) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : String(err) });
    } finally {
      setLoading(false);
    }
  };

  const handleChoosePlan = async (planName: string) => {
    const targetBusinessId = dbBusinessId || businessId;
    if (!targetBusinessId) return;
    
    try {
      setLoading(true);
      const res = await updateBusinessBillingPlan(targetBusinessId, planName);
      
      if (res.success) {
        setBusinessSettings(res.data);
        setStatus({ type: "success", message: `Workspace plan updated to ${planName} successfully!` });
      } else {
        setStatus({ type: "error", message: res.error || "Failed to update subscription plan." });
      }
    } catch (err: unknown) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : String(err) });
    } finally {
      setLoading(false);
    }
  };

  // Load Profile/Business basic settings
  useEffect(() => {
    if (contextLoading) return;

    const loadData = async () => {
      try {
        setLoading(true);
        const branchRes = await getUserBranch();
        if (!branchRes.success) {
          setStatus({ type: "error", message: branchRes.error || "Failed to resolve business user context" });
          return;
        }

        const { userId: dbUserId, businessId: dbBusId, userName: nameFromContext } = branchRes.data;
        setUserId(dbUserId);
        setDbBusinessId(dbBusId);

        const busRes = await getBusinessSettings(dbBusId);
        if (busRes.success) {
          setBusinessForm({
            name: busRes.data.name,
            description: busRes.data.description || "",
            type: busRes.data.type,
            logoUrl: busRes.data.logoUrl || "",
            coverUrl: busRes.data.coverUrl || "",
            googleReviewLink: busRes.data.googleReviewLink || "",
            website: busRes.data.website || "",
            phone: busRes.data.phone || "",
            email: busRes.data.email || "",
          });

          if (busRes.data.settings) {
            const settingsObj = busRes.data.settings as any;
            const mergedSettings = {
              integrations: {
                google: { connected: true, placeId: "", syncFrequency: "1h", ...(settingsObj?.integrations?.google || {}) },
                whatsapp: { connected: false, phoneNumber: "", apiKey: "", ...(settingsObj?.integrations?.whatsapp || {}) },
                razorpay: { connected: false, keyId: "", keySecret: "", ...(settingsObj?.integrations?.razorpay || {}) }
              },
              billing: {
                renewsAt: "2026-07-10T00:00:00.000Z",
                paymentMethod: "Visa **** 4242",
                ...(settingsObj?.billing || {}),
                plan: "ENTERPRISE"
              }
            };
            setBusinessSettings(mergedSettings);
            
            // Populate integration inputs
            setGooglePlaceId(mergedSettings.integrations.google.placeId || "");
            setGoogleSyncFreq(mergedSettings.integrations.google.syncFrequency || "1h");
            setWhatsappPhone(mergedSettings.integrations.whatsapp.phoneNumber || "");
            setWhatsappKey(mergedSettings.integrations.whatsapp.apiKey || "");
            setRazorpayKeyId(mergedSettings.integrations.razorpay.keyId || "");
            setRazorpaySecret(mergedSettings.integrations.razorpay.keySecret || "");
          }
        }

        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setProfileForm((prev) => ({
            ...prev,
            name: nameFromContext || userName || user.user_metadata?.name || user.email?.split("@")[0] || "",
            email: user.email || userEmail || "",
            phone: user.user_metadata?.phone || user.phone || "",
          }));
        }
      } catch (err: unknown) {
        console.error("Failed to load initial settings data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [contextLoading, userEmail, userName]);

  // Lazy Load Branches
  const loadBranchesData = useCallback(async () => {
    const targetBusinessId = dbBusinessId || businessId;
    if (!targetBusinessId) return;

    try {
      setBranchesLoading(true);
      const res = await getBranches(targetBusinessId);
      if (res.success) {
        setBranches(res.data as unknown as BranchData[]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setBranchesLoading(false);
    }
  }, [dbBusinessId, businessId]);

  // Lazy Load Staff
  const loadStaffDataAsync = useCallback(async () => {
    if (!branchId) return;
    try {
      setStaffLoading(true);
      const res = await getStaffData(branchId);
      if (res.success) {
        setStaffList(res.data as StaffMember[]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setStaffLoading(false);
    }
  }, [branchId]);

  // Lazy Load Loyalty Data
  const loadLoyaltyDataAsync = useCallback(async () => {
    if (!branchId) return;
    try {
      setLoyaltyLoading(true);
      const res = await getLoyaltyData(branchId);
      if (res.success) {
        setCustomers(res.data.customers as CustomerLoyalty[]);
        setRewards(
          res.data.rewards.map((r: any) => ({
            id: r.id,
            name: r.name,
            description: r.description || "",
            pointsCost: r.points_cost,
            active: r.active,
          }))
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoyaltyLoading(false);
    }
  }, [branchId]);

  // Handle Tab Activation and Data Pre-loading
  useEffect(() => {
    setStatus(null);
    if (activeTab === "business") {
      loadBranchesData();
    } else if (activeTab === "team") {
      loadStaffDataAsync();
    } else if (activeTab === "loyalty") {
      loadLoyaltyDataAsync();
    }
  }, [activeTab, loadBranchesData, loadStaffDataAsync, loadLoyaltyDataAsync]);

  // Submit Profile Form
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    if (profileForm.newPassword) {
      if (profileForm.newPassword !== profileForm.confirmPassword) {
        setStatus({ type: "error", message: "Passwords do not match." });
        setLoading(false);
        return;
      }
      if (profileForm.newPassword.length < 6) {
        setStatus({ type: "error", message: "Password must be at least 6 characters." });
        setLoading(false);
        return;
      }
    }

    try {
      const supabase = createClient();
      const updateData: { data: { name: string; phone: string }; password?: string } = {
        data: {
          name: profileForm.name,
          phone: profileForm.phone,
        }
      };

      if (profileForm.newPassword) {
        updateData.password = profileForm.newPassword;
      }

      const { error } = await supabase.auth.updateUser(updateData);
      if (error) throw error;

      if (userId) {
        const dbRes = await updateUserProfile(userId, {
          name: profileForm.name,
          phone: profileForm.phone,
        });
        if (!dbRes.success) throw new Error(dbRes.error);
      }

      setStatus({ type: "success", message: "Profile settings updated successfully!" });
      setProfileForm((prev) => ({ ...prev, newPassword: "", confirmPassword: "" }));
      window.dispatchEvent(new Event("profile_settings_update"));
    } catch (err: unknown) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : "Failed to update profile settings." });
    } finally {
      setLoading(false);
    }
  };

  // Submit Business Form
  const handleBusinessSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const targetBusinessId = dbBusinessId || businessId;
    try {
      if (!targetBusinessId) throw new Error("No active business resolved");

      const res = await updateBusinessSettings(targetBusinessId, {
        name: businessForm.name,
        description: businessForm.description,
        email: businessForm.email,
        phone: businessForm.phone,
        website: businessForm.website,
        googleReviewLink: businessForm.googleReviewLink,
      });

      if (!res.success) throw new Error(res.error);

      window.dispatchEvent(new Event("business_settings_update"));
      setStatus({ type: "success", message: "Business configurations saved successfully!" });
    } catch (err: unknown) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : "Failed to save business settings." });
    } finally {
      setLoading(false);
    }
  };

  // Add Branch
  const handleAddBranch = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetBusinessId = dbBusinessId || businessId;
    if (!targetBusinessId || !newBranch.name.trim()) return;

    try {
      setLoading(true);
      const res = await createBranch(targetBusinessId, newBranch);
      if (res.success) {
        setShowBranchModal(false);
        setNewBranch({ name: "", address: "", phone: "" });
        loadBranchesData();
        setStatus({ type: "success", message: "Branch added successfully." });
      } else {
        setStatus({ type: "error", message: res.error || "Failed to add branch." });
      }
    } catch (err: unknown) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : String(err) });
    } finally {
      setLoading(false);
    }
  };

  // Toggle Staff Permissions
  const handlePermissionToggle = (key: keyof StaffMember["permissions"]) => {
    setEditedPerms((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Save Staff Permissions
  const handleSaveStaffPermissions = async (assignmentId: string) => {
    try {
      setLoading(true);
      const res = await updateStaffPermissions(assignmentId, editedPerms as Record<string, boolean>);
      if (res.success) {
        setEditingStaffId(null);
        loadStaffDataAsync();
        setStatus({ type: "success", message: "Staff permissions updated." });
      } else {
        setStatus({ type: "error", message: res.error || "Failed to update permissions." });
      }
    } catch (err: unknown) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : String(err) });
    } finally {
      setLoading(false);
    }
  };

  // Adjust Loyalty Points
  const handleAdjustPoints = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCust || !pointsChangeVal || isNaN(Number(pointsChangeVal))) return;

    try {
      setLoading(true);
      const change = Number(pointsChangeVal);
      const res = await adjustCustomerPoints(selectedCust.id, change);
      if (res.success) {
        setSelectedCust(null);
        setPointsChangeVal("");
        loadLoyaltyDataAsync();
        setStatus({ type: "success", message: "Points balance updated successfully." });
      } else {
        setStatus({ type: "error", message: res.error || "Failed to adjust points." });
      }
    } catch (err: unknown) {
      setStatus({ type: "error", message: err instanceof Error ? err.message : String(err) });
    } finally {
      setLoading(false);
    }
  };

  // Filter Loyalty Customers
  const filteredCustomers = customers.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(loyaltySearch.toLowerCase()) ||
      c.phone.includes(loyaltySearch) ||
      c.email.toLowerCase().includes(loyaltySearch.toLowerCase());
    const matchesTier = loyaltyTier === "ALL" || c.tier === loyaltyTier;
    return matchesSearch && matchesTier;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
          Workspace Settings
        </h1>
        <p className="text-xs text-[var(--text-secondary)] mt-1.5">
          Manage your personal account parameters, brand attributes, staff profiles, CRM details, integrations, and billing tiers.
        </p>
      </div>

      {/* Unified Notion-Style Horizontal Scroll Tab List */}
      <div className="flex bg-white p-1 rounded-lg border border-[#EAEAEA] w-full overflow-x-auto gap-1 shadow-sm">
        {[
          { key: "profile", label: "Profile", icon: User },
          { key: "business", label: "Business & Branches", icon: Building2 },
          { key: "team", label: "Team / Staff", icon: Users },
          { key: "loyalty", label: "Loyalty CRM", icon: Gift },
          { key: "integrations", label: "Integrations", icon: Layers },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={cn(
                "flex items-center gap-1.5 px-4 py-2 rounded-[6px] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap",
                isActive
                  ? "bg-[#111111] text-white"
                  : "text-[#787774] hover:bg-[#F7F6F3] hover:text-[#111111]"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Notification Banner */}
      {status && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "p-4 rounded-xl border flex items-start gap-3",
            status.type === "success"
              ? "bg-[var(--color-success)]/10 border-[var(--color-success)]/20 text-[var(--color-success)]"
              : "bg-[var(--color-error)]/10 border-[var(--color-error)]/20 text-[var(--color-error)]"
          )}
        >
          {status.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <div>
            <p className="text-xs font-bold">{status.type === "success" ? "Success" : "Error"}</p>
            <p className="text-[11px] opacity-90 mt-0.5">{status.message}</p>
          </div>
        </motion.div>
      )}

      {/* Main Form Box Container */}
      <div className="border border-[#EAEAEA] bg-white rounded-lg p-6 shadow-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* PROFILE TAB */}
            {activeTab === "profile" && (
              <form onSubmit={handleProfileSave} className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-[#111111] mb-1">Personal Details</h3>
                  <p className="text-[10px] text-[#A8A8A7]">Configure your name, email address, and authentication details.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#787774] uppercase">Full Name</label>
                    <input
                      type="text"
                      required
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#EAEAEA] rounded-[6px] text-xs text-[#111111] placeholder:text-[#A8A8A7] focus:outline-none focus:border-[#111111] transition-colors"
                    />
                  </div>
                  <div className="space-y-1.5 opacity-75">
                    <label className="text-[10px] font-bold text-[#787774] uppercase">Email Address (Read-only)</label>
                    <input
                      type="email"
                      disabled
                      value={profileForm.email}
                      className="w-full px-3 py-2 bg-[#F7F6F3] border border-[#EAEAEA] rounded-[6px] text-xs text-[#A8A8A7] cursor-not-allowed"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-[#787774] uppercase">Phone Number</label>
                    <input
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#EAEAEA] rounded-[6px] text-xs text-[#111111] placeholder:text-[#A8A8A7] focus:outline-none focus:border-[#111111] transition-colors"
                    />
                  </div>
                </div>

                <div className="border-t border-[#EAEAEA] pt-6 space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#111111] mb-1">Change Account Password</h3>
                    <p className="text-[10px] text-[#A8A8A7]">Leave blank to preserve current login credentials.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-[#787774] uppercase">New Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={profileForm.newPassword}
                          onChange={(e) => setProfileForm({ ...profileForm, newPassword: e.target.value })}
                          placeholder="••••••••"
                          className="w-full px-3 py-2 bg-white border border-[#EAEAEA] rounded-[6px] text-xs text-[#111111] placeholder:text-[#A8A8A7] focus:outline-none focus:border-[#111111] transition-colors pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#787774] hover:text-[#111111] cursor-pointer border-none bg-transparent"
                        >
                          {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-[#787774] uppercase">Confirm New Password</label>
                      <input
                        type={showPassword ? "text" : "password"}
                        value={profileForm.confirmPassword}
                        onChange={(e) => setProfileForm({ ...profileForm, confirmPassword: e.target.value })}
                        placeholder="••••••••"
                        className="w-full px-3 py-2 bg-white border border-[#EAEAEA] rounded-[6px] text-xs text-[#111111] placeholder:text-[#A8A8A7] focus:outline-none focus:border-[#111111] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#EAEAEA] pt-4 flex justify-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2.5 text-xs font-semibold text-white bg-[#111111] hover:bg-[#333333] rounded-[6px] flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors border-0"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                      <polyline points="17 21 17 13 7 13 7 21"/>
                      <polyline points="7 3 7 8 15 8"/>
                    </svg>
                    Save Profile Settings
                  </button>
                </div>
              </form>
            )}

            {/* BUSINESS & BRANCHES TAB */}
            {activeTab === "business" && (
              <div className="space-y-8">
                {/* Business details form */}
                <form onSubmit={handleBusinessSave} className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1">Business Identity</h3>
                    <p className="text-[10px] text-[var(--text-muted)]">Configure parent business attributes and global Google Review redirect setups.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold text-[var(--text-secondary)] uppercase">Company / Business Name</label>
                      <input
                        type="text"
                        required
                        value={businessForm.name}
                        onChange={(e) => setBusinessForm({ ...businessForm, name: e.target.value })}
                        className="w-full px-3 py-2 bg-[var(--bg-raised)] border border-[var(--border)] rounded-lg text-xs focus:outline-none focus:border-[var(--color-primary-500)]"
                      />
                    </div>
                    <div className="space-y-1.5 md:col-span-2">
                      <label className="text-[10px] font-bold text-[var(--text-secondary)] uppercase">Business Description</label>
                      <textarea
                        rows={2}
                        value={businessForm.description}
                        onChange={(e) => setBusinessForm({ ...businessForm, description: e.target.value })}
                        className="w-full px-3 py-2 bg-[var(--bg-raised)] border border-[var(--border)] rounded-lg text-xs focus:outline-none focus:border-[var(--color-primary-500)] resize-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-[var(--text-secondary)] uppercase">Google Review Redirect URL</label>
                      <input
                        type="url"
                        required
                        value={businessForm.googleReviewLink}
                        onChange={(e) => setBusinessForm({ ...businessForm, googleReviewLink: e.target.value })}
                        placeholder="https://g.page/r/..."
                        className="w-full px-3 py-2 bg-[var(--bg-raised)] border border-[var(--border)] rounded-lg text-xs focus:outline-none focus:border-[var(--color-primary-500)]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-[var(--text-secondary)] uppercase">Official Website</label>
                      <input
                        type="url"
                        value={businessForm.website}
                        onChange={(e) => setBusinessForm({ ...businessForm, website: e.target.value })}
                        className="w-full px-3 py-2 bg-[var(--bg-raised)] border border-[var(--border)] rounded-lg text-xs focus:outline-none focus:border-[var(--color-primary-500)]"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end pt-4 border-t border-[var(--border)]">
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-4 py-2 text-xs font-bold text-white bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] rounded-lg flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      <Save className="w-3.5 h-3.5" />
                      Save Business Settings
                    </button>
                  </div>
                </form>

                {/* Branches sub-view */}
                <div className="border-t border-[var(--border)] pt-8 space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1">Branch Locations</h3>
                      <p className="text-[10px] text-[var(--text-muted)]">Configure multi-location details and custom address logs.</p>
                    </div>
                    <button
                      onClick={() => setShowBranchModal(true)}
                      className="px-3 py-1.5 bg-[var(--bg-raised)] hover:bg-[var(--bg-overlay)] border border-[var(--border)] text-[11px] font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Branch
                    </button>
                  </div>

                  {branchesLoading ? (
                    <div className="h-20 w-full bg-[var(--bg-overlay)] rounded-xl animate-pulse" />
                  ) : branches.length === 0 ? (
                    <div className="p-8 border border-dashed border-[var(--border)] rounded-xl text-center text-xs text-[var(--text-muted)]">
                      No branches resolved. Register a branch location above.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {branches.map((b) => (
                        <div key={b.id} className="border border-[var(--border)] bg-[var(--bg-raised)] p-4 rounded-xl flex items-center justify-between shadow-sm">
                          <div className="space-y-1 min-w-0">
                            <h4 className="text-xs font-bold text-[var(--text-primary)] truncate">{b.name}</h4>
                            <p className="text-[10px] text-[var(--text-secondary)] truncate flex items-center gap-1"><Globe className="w-3 h-3" /> {b.address || "No address defined"}</p>
                            <p className="text-[10px] text-[var(--text-muted)] truncate flex items-center gap-1"><Phone className="w-3 h-3" /> {b.phone || "No phone listed"}</p>
                          </div>
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider shrink-0",
                            b.active ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                          )}>
                            {b.active ? "Active" : "Inactive"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TEAM / STAFF TAB */}
            {activeTab === "team" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1">Team & Access Management</h3>
                  <p className="text-[10px] text-[var(--text-muted)]">Define permission settings and dashboard access levels for your location staff.</p>
                </div>

                {staffLoading ? (
                  <div className="h-40 w-full bg-[var(--bg-overlay)] rounded-xl animate-pulse" />
                ) : staffList.length === 0 ? (
                  <div className="p-8 border border-dashed border-[var(--border)] rounded-xl text-center text-xs text-[var(--text-muted)]">
                    <Users className="w-8 h-8 text-[var(--text-muted)] mx-auto mb-2" />
                    No staff members assigned to this location. Use the system invitation link to invite members.
                  </div>
                ) : (
                  <div className="divide-y divide-[var(--border)] border border-[var(--border)] rounded-xl bg-[var(--bg-raised)] overflow-hidden">
                    {staffList.map((member) => {
                      const isEditing = editingStaffId === member.id;
                      return (
                        <div key={member.id} className="p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-[var(--bg-raised)] hover:bg-[var(--bg-overlay)]/40 transition-colors">
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-[var(--text-primary)]">{member.name}</h4>
                            <p className="text-[10px] text-[var(--text-secondary)]">{member.email} • {member.phone}</p>
                            
                            {/* Display Permissions */}
                            {!isEditing && (
                              <div className="flex flex-wrap gap-1.5 pt-1.5">
                                {member.permissions?.menuEdit && <span className="px-1.5 py-0.5 rounded bg-green-500/10 text-green-400 text-[8px] font-bold">Edit Menu</span>}
                                {member.permissions?.reviewView && <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[8px] font-bold">View Reviews</span>}
                                {member.permissions?.ordersManage && <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 text-[8px] font-bold">Manage Orders</span>}
                                {member.permissions?.analyticsAccess && <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 text-[8px] font-bold">View Analytics</span>}
                              </div>
                            )}

                            {/* Editing Checkboxes */}
                            {isEditing && (
                              <div className="grid grid-cols-2 gap-2 text-[10px] pt-2">
                                {(["menuEdit", "reviewView", "ordersManage", "analyticsAccess"] as const).map((k) => (
                                  <label key={k} className="flex items-center gap-1.5 bg-[var(--bg)] border border-[var(--border)] px-2.5 py-1 rounded-lg cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={!!editedPerms[k]}
                                      onChange={() => handlePermissionToggle(k)}
                                      className="accent-[var(--color-primary-500)]"
                                    />
                                    <span className="capitalize">{k.replace("Access", "").replace("Manage", "").replace("Edit", " Edit").replace("View", " View")}</span>
                                  </label>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="shrink-0 flex gap-2">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => setEditingStaffId(null)}
                                  className="px-2.5 py-1.5 border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-overlay)] rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  Cancel
                                </button>
                                <button
                                  onClick={() => handleSaveStaffPermissions(member.id)}
                                  className="px-3 py-1.5 bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] text-white rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  Save
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => {
                                  setEditingStaffId(member.id);
                                  setEditedPerms(member.permissions || {});
                                }}
                                className="px-3 py-1.5 border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-overlay)] rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <Edit className="w-3 h-3" /> Adjust Permissions
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* LOYALTY CRM TAB */}
            {activeTab === "loyalty" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1">Customer Loyalty Program & CRM</h3>
                  <p className="text-[10px] text-[var(--text-muted)]">Oversee visitor loyalty lists, tier indicators, and points values in real-time.</p>
                </div>

                {loyaltyLoading ? (
                  <div className="h-48 w-full bg-[var(--bg-overlay)] rounded-xl animate-pulse" />
                ) : (
                  <div className="space-y-4">
                    {/* Filter bar */}
                    <div className="flex gap-2 max-w-md">
                      <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-muted)]" />
                        <input
                          type="text"
                          placeholder="Search customer name or phone..."
                          value={loyaltySearch}
                          onChange={(e) => setLoyaltySearch(e.target.value)}
                          className="w-full pl-9 pr-3 py-1.5 bg-[var(--bg-raised)] border border-[var(--border)] rounded-lg text-xs focus:outline-none focus:border-[var(--color-primary-500)]"
                        />
                      </div>
                      <select
                        value={loyaltyTier}
                        onChange={(e) => setLoyaltyTier(e.target.value)}
                        className="px-2 py-1.5 bg-[var(--bg-raised)] border border-[var(--border)] rounded-lg text-xs text-[var(--text-secondary)] focus:outline-none"
                      >
                        <option value="ALL">All Tiers</option>
                        <option value="BRONZE">Bronze</option>
                        <option value="SILVER">Silver</option>
                        <option value="GOLD">Gold</option>
                        <option value="PLATINUM">Platinum</option>
                      </select>
                    </div>

                    {/* Table list */}
                    <div className="border border-[var(--border)] rounded-xl overflow-hidden text-xs bg-[var(--bg-raised)]">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-[var(--border)] bg-[var(--bg-overlay)]/40 text-[9px] uppercase font-bold text-[var(--text-muted)]">
                              <th className="p-3">Customer Profile</th>
                              <th className="p-3">Tier</th>
                              <th className="p-3">Points Balance</th>
                              <th className="p-3">Visits</th>
                              <th className="p-3 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--border)] text-[11px]">
                            {filteredCustomers.length === 0 ? (
                              <tr>
                                <td colSpan={5} className="p-8 text-center text-[var(--text-muted)]">No loyalty customers found.</td>
                              </tr>
                            ) : (
                              filteredCustomers.map((c) => (
                                <tr key={c.id} className="hover:bg-[var(--bg-overlay)]/20 transition-colors">
                                  <td className="p-3">
                                    <div className="font-bold text-[var(--text-primary)]">{c.name}</div>
                                    <div className="text-[10px] text-[var(--text-muted)]">{c.email || "+91 " + c.phone}</div>
                                  </td>
                                  <td className="p-3">
                                    <span className={cn("px-1.5 py-0.5 rounded text-[8px] font-bold uppercase", tierColors[c.tier])}>
                                      {c.tier}
                                    </span>
                                  </td>
                                  <td className="p-3 font-bold text-[var(--text-primary)]">{c.points} PTS</td>
                                  <td className="p-3 text-[var(--text-secondary)]">{c.visitCount} visits</td>
                                  <td className="p-3 text-right">
                                    <button
                                      onClick={() => setSelectedCust(c)}
                                      className="px-2.5 py-1 border border-[var(--border)] hover:bg-[var(--bg-overlay)] rounded-lg text-[10px] font-semibold flex items-center gap-1 ml-auto cursor-pointer"
                                    >
                                      <Edit className="w-3 h-3" /> Adjust
                                    </button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}


            {/* INTEGRATIONS TAB */}
            {activeTab === "integrations" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1">Third-Party Integrations</h3>
                  <p className="text-[10px] text-[var(--text-muted)]">Connect external services, APIs, and review crawlers to your workspace settings.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Google Reviews */}
                  <div className="p-5 border border-[var(--border)] bg-[var(--bg-raised)] rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 font-black text-sm">G</div>
                          <div>
                            <h4 className="text-xs font-bold text-[var(--text-primary)]">Google Business Profile</h4>
                            <p className="text-[9px] text-[var(--text-muted)]">Sync business location reviews</p>
                          </div>
                        </div>
                        <span className={cn(
                          "text-[9px] px-2 py-0.5 rounded-full font-bold",
                          businessSettings?.integrations?.google?.connected
                            ? "bg-[var(--color-success)]/10 text-[var(--color-success)]"
                            : "bg-[var(--bg-overlay)] text-[var(--text-muted)]"
                        )}>
                          {businessSettings?.integrations?.google?.connected ? "Active" : "Inactive"}
                        </span>
                      </div>

                      <div className="space-y-3 text-[10px] font-semibold">
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase text-[var(--text-muted)]">Google Place ID</label>
                          <input
                            type="text"
                            placeholder="e.g. ChIJa123456789"
                            value={googlePlaceId}
                            onChange={(e) => setGooglePlaceId(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--color-primary-500)]/50 text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase text-[var(--text-muted)]">Sync Frequency</label>
                          <select
                            value={googleSyncFreq}
                            onChange={(e) => setGoogleSyncFreq(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] focus:outline-none text-xs text-[var(--text-primary)] font-bold"
                          >
                            <option value="1h">Every 1 Hour (Realtime)</option>
                            <option value="6h">Every 6 Hours</option>
                            <option value="24h">Daily (24 Hours)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => handleUpdateIntegrations("google", { connected: true, placeId: googlePlaceId, syncFrequency: googleSyncFreq })}
                        className="flex-1 py-2 text-[10px] font-bold text-white bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] rounded-xl transition-all shadow-[var(--shadow-glow-sm)] cursor-pointer"
                      >
                        Save Configuration
                      </button>
                      {businessSettings?.integrations?.google?.connected && (
                        <button
                          onClick={() => {
                            setGooglePlaceId("");
                            handleUpdateIntegrations("google", { connected: false, placeId: "", syncFrequency: "1h" });
                          }}
                          className="px-3 py-2 text-[10px] font-bold text-[var(--color-error)] border border-[var(--color-error)]/20 hover:bg-[var(--color-error)]/5 rounded-xl cursor-pointer"
                        >
                          Disconnect
                        </button>
                      )}
                    </div>
                  </div>



                  {/* Razorpay Gateway */}
                  <div className="p-5 border border-[var(--border)] bg-[var(--bg-raised)] rounded-2xl shadow-sm flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500 text-sm"><CreditCard className="w-4 h-4" /></div>
                          <div>
                            <h4 className="text-xs font-bold text-[var(--text-primary)]">Razorpay Gateway</h4>
                            <p className="text-[9px] text-[var(--text-muted)]">Collect payments on digital menu</p>
                          </div>
                        </div>
                        <span className={cn(
                          "text-[9px] px-2 py-0.5 rounded-full font-bold",
                          businessSettings?.integrations?.razorpay?.connected
                            ? "bg-[var(--color-success)]/10 text-[var(--color-success)]"
                            : "bg-[var(--bg-overlay)] text-[var(--text-muted)]"
                        )}>
                          {businessSettings?.integrations?.razorpay?.connected ? "Connected" : "Not Connected"}
                        </span>
                      </div>

                      <div className="space-y-3 text-[10px] font-semibold">
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase text-[var(--text-muted)]">Razorpay Key ID</label>
                          <input
                            type="text"
                            placeholder="rzp_live_abc123"
                            value={razorpayKeyId}
                            onChange={(e) => setRazorpayKeyId(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--color-primary-500)]/50 text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase text-[var(--text-muted)]">Key Secret</label>
                          <input
                            type="password"
                            placeholder="••••••••••••••••"
                            value={razorpaySecret}
                            onChange={(e) => setRazorpaySecret(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-[var(--bg)] border border-[var(--border)] focus:outline-none focus:border-[var(--color-primary-500)]/50 text-xs"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <button
                        onClick={() => handleUpdateIntegrations("razorpay", { connected: true, keyId: razorpayKeyId, keySecret: razorpaySecret })}
                        className="flex-1 py-2 text-[10px] font-bold text-white bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] rounded-xl transition-all shadow-[var(--shadow-glow-sm)] cursor-pointer"
                      >
                        {businessSettings?.integrations?.razorpay?.connected ? "Update Keys" : "Activate Gateway"}
                      </button>
                      {businessSettings?.integrations?.razorpay?.connected && (
                        <button
                          onClick={() => {
                            setRazorpayKeyId("");
                            setRazorpaySecret("");
                            handleUpdateIntegrations("razorpay", { connected: false, keyId: "", keySecret: "" });
                          }}
                          className="px-3 py-2 text-[10px] font-bold text-[var(--color-error)] border border-[var(--color-error)]/20 hover:bg-[var(--color-error)]/5 rounded-xl cursor-pointer"
                        >
                          Disconnect
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* BILLING TAB REMOVED */}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dynamic Popups/Modals */}
      {/* 1. Add Branch Modal */}
      <AnimatePresence>
        {showBranchModal && (
          <>
            <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setShowBranchModal(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-[var(--bg-raised)] border border-[var(--border)] rounded-xl shadow-lg p-5 z-50 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-[var(--text-primary)]">Add New Branch Location</h4>
                <button onClick={() => setShowBranchModal(false)} className="p-1 rounded hover:bg-[var(--bg-overlay)]">
                  <X className="w-4 h-4 text-[var(--text-secondary)]" />
                </button>
              </div>

              <form onSubmit={handleAddBranch} className="space-y-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-[var(--text-secondary)]">Branch Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Spice Garden Bandra"
                    value={newBranch.name}
                    onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-[var(--text-secondary)]">Address</label>
                  <textarea
                    rows={2}
                    placeholder="Bandra West, Mumbai..."
                    value={newBranch.address}
                    onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--color-primary-500)] resize-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-[var(--text-secondary)]">Contact Phone</label>
                  <input
                    type="text"
                    placeholder="+91 98765 43210"
                    value={newBranch.phone}
                    onChange={(e) => setNewBranch({ ...newBranch, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] text-white text-xs font-bold rounded-lg cursor-pointer"
                >
                  Create Branch
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 2. Adjust Loyalty Points Modal */}
      <AnimatePresence>
        {selectedCust && (
          <>
            <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedCust(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-sm bg-[var(--bg-raised)] border border-[var(--border)] rounded-xl shadow-lg p-5 z-50 overflow-hidden"
            >
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-sm font-bold text-[var(--text-primary)]">Adjust Loyalty Balance</h4>
                <button onClick={() => setSelectedCust(null)} className="p-1 rounded hover:bg-[var(--bg-overlay)]">
                  <X className="w-4 h-4 text-[var(--text-secondary)]" />
                </button>
              </div>

              <div className="mb-4 bg-[var(--bg)] p-3 border border-[var(--border)] rounded-lg text-xs">
                <p className="text-[10px] text-[var(--text-muted)] uppercase font-bold">Diner Profile</p>
                <p className="font-bold text-[var(--text-primary)] mt-0.5">{selectedCust.name}</p>
                <p className="text-[10px] text-[var(--text-secondary)]">Current Points: <span className="font-bold text-[var(--text-primary)]">{selectedCust.points} PTS</span></p>
              </div>

              <form onSubmit={handleAdjustPoints} className="space-y-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase text-[var(--text-secondary)]">Adjust Amount (+/-)</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 100 or -50"
                    value={pointsChangeVal}
                    onChange={(e) => setPointsChangeVal(e.target.value)}
                    className="w-full px-3 py-2 bg-[var(--bg)] border border-[var(--border)] rounded-lg focus:outline-none focus:border-[var(--color-primary-500)]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] text-white text-xs font-bold rounded-lg cursor-pointer"
                >
                  Adjust Balance
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
