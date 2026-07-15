import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // if "redirect" or "next" is in param, use it as the redirect address
  const next = searchParams.get("redirect") || searchParams.get("next") || "/dashboard/overview";

  if (code) {
    const supabase = await createClient();
    const { data: { session }, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error && session?.user) {
      // Sync OAuth user to the application database (defaults to BUSINESS_OWNER for OAuth flows)
      let syncResult = null;
      try {
        const { syncUserToDatabase } = await import("@/app/actions/auth");
        const name = session.user.user_metadata?.full_name || session.user.email?.split("@")[0] || "User";
        syncResult = await syncUserToDatabase({
          supabaseAuthId: session.user.id,
          email: session.user.email || "",
          name: name,
          role: "BUSINESS_OWNER",
          businessName: `${name}'s Business`,
        });
      } catch (syncErr) {
        console.error("Failed to sync OAuth user to database:", syncErr);
      }

      const forwardedHost = request.headers.get("x-forwarded-host"); // Original origin before load balancer
      const isLocalEnv = process.env.NODE_ENV === "development";
      
      let redirectUrl = "";
      if (isLocalEnv) {
        redirectUrl = `${origin}${next}`;
      } else if (forwardedHost) {
        redirectUrl = `https://${forwardedHost}${next}`;
      } else {
        redirectUrl = `${origin}${next}`;
      }

      const response = NextResponse.redirect(redirectUrl);

      // Copy authentication and session cookies explicitly to the redirect response
      const cookieStore = await cookies();
      for (const cookie of cookieStore.getAll()) {
        if (cookie.name.includes("auth-token") || cookie.name.startsWith("sb-")) {
          response.cookies.set(cookie.name, cookie.value, {
            path: "/",
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24 * 7,
          });
        }
      }

      if (syncResult && syncResult.success && syncResult.userId) {
        response.cookies.set("rateme-user-id", syncResult.userId, {
          path: "/",
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: 60 * 60 * 24 * 7,
        });
        response.cookies.set("rateme-user-role", syncResult.role || "BUSINESS_OWNER", {
          path: "/",
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: 60 * 60 * 24 * 7,
        });
      }

      return response;
    }
  }

  return NextResponse.redirect(`${origin}/login?error=Could not authenticate user`);
}
