import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  // if "redirect" or "next" is in param, use it as the redirect address
  const next = searchParams.get("redirect") || searchParams.get("next") || "/dashboard/overview";

  if (code) {
    const supabase = await createClient();
    const { data: { session }, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error && session?.user) {
      // Sync OAuth user to Prisma database (defaults to BUSINESS_OWNER since that's likely the primary OAuth case)
      try {
        const { syncUserToDatabase } = await import("@/app/actions/auth");
        const name = session.user.user_metadata?.full_name || session.user.email?.split("@")[0] || "User";
        await syncUserToDatabase({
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
      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${next}`);
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`);
      } else {
        return NextResponse.redirect(`${origin}${next}`);
      }
    }
  }

  return NextResponse.redirect(`${origin}/login?error=Could not authenticate user`);
}
