"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowRight, Check, Building2, User, Store, Quote } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { syncUserToDatabase, registerLocalUser } from "@/app/actions/auth";

type AccountType = "business" | "customer";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [accountType, setAccountType] = useState<AccountType>("business");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("RESTAURANT");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const handleDemoBypass = () => {
    console.log("Demo Mode Activated: Bypassing Auth");
    router.push("/dashboard/overview");
    router.refresh();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    setLoading(true);
    setError("");
    try {
      const supabase = createClient();
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const isMockSupabase = !supabaseUrl || supabaseUrl === "your_supabase_url";

      let authError = null;
      let sessionData = null;

      if (!isMockSupabase) {
        try {
          const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                name,
                phone: `+91${phone}`,
                business_name: accountType === "business" ? businessName : null,
                business_type: accountType === "business" ? businessType : null,
                role: accountType === "business" ? "BUSINESS_OWNER" : "CUSTOMER",
              },
            },
          });
          sessionData = data;
          authError = error;
        } catch (err) {
          console.error("Supabase signUp threw:", err);
          authError = err as any;
        }
      }

      if (isMockSupabase || authError) {
        if (authError) {
          console.warn("Supabase registration failed, trying local fallback:", authError.message);
        }
        // Fallback to local database registration
        try {
          const localRes = await registerLocalUser({
            email,
            name,
            phone: `+91${phone}`,
            password,
            role: accountType === "business" ? "BUSINESS_OWNER" : "CUSTOMER",
            businessName: accountType === "business" ? businessName : null,
            businessType: accountType === "business" ? businessType : null,
          });

          if (localRes.success) {
            router.push("/dashboard/overview");
            router.refresh();
            return;
          } else {
            setError(localRes.error || "Failed to create account locally");
            return;
          }
        } catch (syncErr) {
          console.error("Local registration fallback failed:", syncErr);
          setError("Failed to create account. Please check details and try again.");
          return;
        }
      }

      // Sync user to the application database if Supabase registration succeeded
      if (sessionData?.user) {
        try {
          await syncUserToDatabase({
            supabaseAuthId: sessionData.user.id,
            email: sessionData.user.email || email,
            name: name,
            phone: `+91${phone}`,
            role: accountType === "business" ? "BUSINESS_OWNER" : "CUSTOMER",
            businessName: accountType === "business" ? businessName : null,
            businessType: accountType === "business" ? businessType : null,
          });
        } catch (syncErr) {
          console.error("Failed to sync user to database:", syncErr);
        }
      }

      router.push("/dashboard/overview");
      router.refresh();
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthLogin = async (provider: "google") => {
    setLoading(true);
    setError("");
    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithOAuth({
        provider: provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback?redirect=/dashboard/overview`,
        },
      });

      if (authError) {
        console.error("Supabase OAuth Error:", authError.message);
        handleDemoBypass();
      }
    } catch {
      handleDemoBypass();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex w-full bg-[var(--bg)] font-sans">
      {/* Left Side: Brand Visuals (Hidden on smaller screens) */}
      <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-black text-white">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/30 blur-[120px] rounded-full mix-blend-screen animate-pulse duration-10000" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-purple-600/30 blur-[120px] rounded-full mix-blend-screen" />
        </div>
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.05] pointer-events-none mix-blend-overlay" />

        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src="/logo.png" alt="Rateme" className="w-10 h-10 object-contain rounded-xl shadow-lg border border-white/10 bg-white/5" />
            <span className="text-xl font-bold tracking-tight">Rateme</span>
          </Link>
        </div>

        <div className="relative z-10 max-w-lg mb-12">
          <Quote className="w-10 h-10 text-white/20 mb-6" />
          <h2 className="text-3xl font-medium leading-tight mb-8" style={{ fontFamily: "var(--font-display)" }}>
            "Rateme's platform completely overhauled how we interact with our customers. The setup took 2 minutes, and the analytics are unparalleled."
          </h2>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/20 to-white/5 border border-white/10 flex items-center justify-center font-bold text-lg">
              JT
            </div>
            <div>
              <p className="font-semibold text-white">James Thompson</p>
              <p className="text-sm text-white/60">Owner, The Daily Grind</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.02] pointer-events-none mix-blend-overlay" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[460px] relative z-10"
        >
          {/* Mobile Logo (Visible only on small screens) */}
          <div className="lg:hidden flex justify-center mb-8">
            <Link href="/" className="inline-block hover:scale-105 transition-transform duration-300">
              <img src="/logo.png" alt="Rateme" className="w-14 h-14 object-contain rounded-2xl shadow-xl border border-[var(--border)]" />
            </Link>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] mb-2" style={{ fontFamily: "var(--font-display)" }}>
              Create your account
            </h1>
            <p className="text-base text-[var(--text-secondary)]">
              Join thousands of businesses growing with Rateme
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="relative z-10">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 mb-6 rounded-xl bg-[var(--color-error)]/10 border border-[var(--color-error)]/20 text-xs font-medium text-[var(--color-error)] flex items-center gap-2"
              >
                {error}
              </motion.div>
            )}

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-3 mb-6">
                    <button
                      type="button"
                      onClick={() => handleOAuthLogin("google")}
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] hover:bg-[var(--bg-overlay)] hover:border-[var(--text-muted)] transition-all group font-semibold text-sm cursor-pointer shadow-sm"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      Sign up with Google
                    </button>
                  </div>

                  <div className="relative mb-6 z-10">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-[var(--border)]" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="px-4 bg-[var(--bg)] text-[var(--text-muted)] font-medium">Or continue with email</span>
                    </div>
                  </div>

                  {/* Account Type Selection */}
                  <div className="space-y-3">
                    <label className="block text-sm font-semibold text-[var(--text-secondary)]">
                      Account Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <div
                        onClick={() => setAccountType("business")}
                        className={cn(
                          "relative flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all",
                          accountType === "business"
                            ? "border-[var(--color-primary-500)] bg-[var(--color-primary-500)]/5 shadow-sm"
                            : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--text-muted)] hover:bg-[var(--bg-overlay)]"
                        )}
                      >
                        <Building2 className={cn("w-6 h-6 mb-2", accountType === "business" ? "text-[var(--color-primary-500)]" : "text-[var(--text-muted)]")} />
                        <span className={cn("text-sm font-bold", accountType === "business" ? "text-[var(--color-primary-500)]" : "text-[var(--text-primary)]")}>Business</span>
                        <span className="text-xs text-center text-[var(--text-muted)] mt-1">I want to manage reviews</span>
                        {accountType === "business" && (
                          <div className="absolute top-2 right-2 w-4.5 h-4.5 bg-[var(--color-primary-500)] rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>

                      <div
                        onClick={() => setAccountType("customer")}
                        className={cn(
                          "relative flex flex-col items-center p-4 rounded-xl border-2 cursor-pointer transition-all",
                          accountType === "customer"
                            ? "border-[var(--color-primary-500)] bg-[var(--color-primary-500)]/5 shadow-sm"
                            : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--text-muted)] hover:bg-[var(--bg-overlay)]"
                        )}
                      >
                        <User className={cn("w-6 h-6 mb-2", accountType === "customer" ? "text-[var(--color-primary-500)]" : "text-[var(--text-muted)]")} />
                        <span className={cn("text-sm font-bold", accountType === "customer" ? "text-[var(--color-primary-500)]" : "text-[var(--text-primary)]")}>Customer</span>
                        <span className="text-xs text-center text-[var(--text-muted)] mt-1">I want to review businesses</span>
                        {accountType === "customer" && (
                          <div className="absolute top-2 right-2 w-4.5 h-4.5 bg-[var(--color-primary-500)] rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 mt-6 rounded-xl text-sm font-bold text-white bg-[var(--text-primary)] hover:bg-[var(--text-primary)]/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md focus:ring-4 focus:ring-[var(--text-primary)]/20"
                  >
                    Continue with Email
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <button 
                      type="button" 
                      onClick={() => setStep(1)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center border border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--bg-overlay)] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4 rotate-180 text-[var(--text-primary)]" />
                    </button>
                    <span className="text-base font-bold text-[var(--text-primary)]">Profile Details</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-[var(--text-secondary)]">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      required
                      className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-4 focus:ring-[var(--color-primary-500)]/10 transition-all shadow-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-sm font-semibold text-[var(--text-secondary)]">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@company.com"
                        required
                        className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-4 focus:ring-[var(--color-primary-500)]/10 transition-all shadow-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-sm font-semibold text-[var(--text-secondary)]">Phone Number</label>
                      <div className="flex">
                        <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-[var(--border)] bg-[var(--bg-raised)] text-sm text-[var(--text-secondary)] font-medium">
                          +91
                        </span>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="9876543210"
                          maxLength={10}
                          required
                          className="flex-1 min-w-0 px-4 py-3.5 rounded-none rounded-r-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-4 focus:ring-[var(--color-primary-500)]/10 transition-all shadow-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {accountType === "business" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 mt-2 border-t border-[var(--border)]">
                      <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[var(--text-secondary)] flex items-center gap-1.5">
                          <Store className="w-4 h-4 text-[var(--color-primary-500)]" />
                          Business Name
                        </label>
                        <input
                          type="text"
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="My Restaurant"
                          required={accountType === "business"}
                          className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-4 focus:ring-[var(--color-primary-500)]/10 transition-all shadow-sm"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-sm font-semibold text-[var(--text-secondary)]">Business Type</label>
                        <select
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-4 focus:ring-[var(--color-primary-500)]/10 transition-all appearance-none shadow-sm cursor-pointer"
                        >
                          <option value="RESTAURANT">Restaurant / Cafe</option>
                          <option value="RETAIL">Retail Store</option>
                          <option value="SERVICE">Service Business</option>
                          <option value="OTHER">Other</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5 pt-2">
                    <label className="block text-sm font-semibold text-[var(--text-secondary)]">Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="w-full px-4 py-3.5 rounded-xl bg-[var(--bg-raised)] border border-[var(--border)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-4 focus:ring-[var(--color-primary-500)]/10 transition-all pr-12 shadow-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-overlay)] transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                      </button>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] mt-1.5 ml-1">Must be at least 8 characters long.</p>
                  </div>

                  <div className="flex items-start gap-3 pt-4">
                    <div className="relative flex items-center pt-0.5">
                      <input
                        type="checkbox"
                        id="terms"
                        required
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4.5 h-4.5 rounded border-[var(--border)] text-[var(--color-primary-500)] focus:ring-[var(--color-primary-500)]/20 cursor-pointer"
                      />
                    </div>
                    <label htmlFor="terms" className="text-[13px] text-[var(--text-secondary)] leading-tight cursor-pointer">
                      I agree to Rateme&apos;s <Link href="#" className="text-[var(--color-primary-500)] hover:underline font-medium">Terms of Service</Link> and <Link href="#" className="text-[var(--color-primary-500)] hover:underline font-medium">Privacy Policy</Link>.
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !agreed}
                    className={cn(
                      "w-full py-3.5 mt-6 rounded-xl text-sm font-bold text-white bg-[var(--color-primary-500)] hover:bg-[var(--color-primary-600)] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg focus:ring-4 focus:ring-[var(--color-primary-500)]/20",
                      (loading || !agreed) && "opacity-70 cursor-not-allowed"
                    )}
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Create Account
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          <p className="mt-10 text-center lg:text-left text-sm text-[var(--text-secondary)]">
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-[var(--text-primary)] hover:text-[var(--color-primary-500)] transition-colors">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
