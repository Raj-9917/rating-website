import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  // Skip Supabase auth if credentials are not configured
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey || supabaseUrl === "your_supabase_url" || supabaseKey === "your_supabase_anon_key") {
    // Development mode without Supabase — allow all routes
    return NextResponse.next();
  }

  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  // Refresh the auth token
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const hasSessionCookie = request.cookies.has("rateme-user-id");
  const isAuthenticated = !!user || hasSessionCookie;

  // Protected routes
  const protectedPaths = ["/dashboard", "/admin", "/settings", "/billing"];
  const isProtectedRoute = protectedPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isProtectedRoute && !isAuthenticated) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("redirect", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  // RBAC checks for authenticated users
  if (isAuthenticated) {
    const role = user?.user_metadata?.role || request.cookies.get("rateme-user-role")?.value || "BUSINESS_OWNER";

    // Admin routes require SUPER_ADMIN
    if (request.nextUrl.pathname.startsWith("/admin") && role !== "SUPER_ADMIN") {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard/overview";
      return NextResponse.redirect(url);
    }

    // Dashboard routes require BUSINESS_OWNER, STAFF, or SUPER_ADMIN
    if (request.nextUrl.pathname.startsWith("/dashboard") && 
        role !== "BUSINESS_OWNER" && 
        role !== "STAFF" && 
        role !== "SUPER_ADMIN") {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  // Redirect logged in users away from auth pages
  const authPaths = ["/login", "/register"];
  const isAuthRoute = authPaths.some((path) =>
    request.nextUrl.pathname.startsWith(path)
  );

  if (isAuthRoute && isAuthenticated) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard/overview";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
