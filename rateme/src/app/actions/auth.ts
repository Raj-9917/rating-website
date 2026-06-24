"use server";

import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import crypto from "crypto";

export async function signOutUser() {
  const cookieStore = await cookies();
  cookieStore.delete("rateme-user-id");
  cookieStore.delete("rateme-user-role");
  return { success: true };
}

export async function syncUserToDatabase(data: {
  supabaseAuthId: string;
  email: string;
  name: string;
  phone?: string;
  role?: "BUSINESS_OWNER" | "CUSTOMER" | "STAFF";
  businessName?: string | null;
  businessType?: string | null;
}) {
  try {
    // 1. Check if user already exists
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { supabaseAuthId: data.supabaseAuthId },
          { email: data.email },
        ],
      },
    });

    // 2. If user exists, just update their auth ID if missing
    if (user) {
      if (!user.supabaseAuthId) {
        user = await prisma.user.update({
          where: { id: user.id },
          data: { supabaseAuthId: data.supabaseAuthId },
        });
      }
      const cookieStore = await cookies();
      cookieStore.set("rateme-user-id", user.id, {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7,
      });
      cookieStore.set("rateme-user-role", user.role, {
        path: "/",
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7,
      });
      return { success: true, userId: user.id };
    }

    // 3. Create the User
    user = await prisma.user.create({
      data: {
        supabaseAuthId: data.supabaseAuthId,
        email: data.email,
        name: data.name || data.email.split("@")[0],
        phone: data.phone || null,
        role: data.role || "CUSTOMER",
      },
    });

    // 4. If they signed up as a Business Owner, provision their business and branch
    if (data.role === "BUSINESS_OWNER") {
      const bName = data.businessName || `${user.name}'s Business`;
      // Generate a URL-friendly slug
      const baseSlug = bName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      const slug = `${baseSlug}-${Math.random().toString(36).substring(2, 6)}`;

      let typeEnum: any = "RESTAURANT";
      const bType = (data.businessType || "RESTAURANT").toUpperCase();
      if (["RESTAURANT", "CAFE", "HOTEL", "SALON", "RETAIL", "OTHER"].includes(bType)) {
        typeEnum = bType;
      }

      const business = await prisma.business.create({
        data: {
          ownerId: user.id,
          name: bName,
          slug: slug,
          type: typeEnum,
        },
      });

      // Provision Main Branch
      await prisma.branch.create({
        data: {
          businessId: business.id,
          name: "Main Branch",
        },
      });
    } else {
      // If customer, we can provision loyalty points here
      await prisma.loyaltyPoints.create({
        data: {
          customerId: user.id,
          points: 50, // bonus points for signing up
          totalEarned: 50,
          totalSpent: 0,
          tier: "BRONZE",
        },
      });
    }

    const cookieStore = await cookies();
    cookieStore.set("rateme-user-id", user.id, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });
    cookieStore.set("rateme-user-role", user.role, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });

    return { success: true, userId: user.id };
  } catch (error: unknown) {
    console.error("Error syncing user to database:", error);
    return { success: false, error: String(error) };
  }
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, originalHash] = storedHash.split(":");
  if (!salt || !originalHash) return false;
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return hash === originalHash;
}

export async function loginLocalUser(data: { email: string; password: string }) {
  try {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (!user) {
      return { success: false, error: "Invalid credentials" };
    }

    if (user.passwordHash) {
      const isPasswordValid = verifyPassword(data.password, user.passwordHash);
      if (!isPasswordValid) {
        return { success: false, error: "Invalid credentials" };
      }
    } else {
      // Seeded user fallback: allow login with "password123" or "password" and set the hash
      if (data.password === "password123" || data.password === "password") {
        const hashedPassword = hashPassword(data.password);
        await prisma.user.update({
          where: { id: user.id },
          data: { passwordHash: hashedPassword },
        });
      } else {
        return { success: false, error: "Invalid credentials. Seeded users' default password is 'password123'." };
      }
    }

    const cookieStore = await cookies();
    cookieStore.set("rateme-user-id", user.id, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });
    cookieStore.set("rateme-user-role", user.role, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });

    return { success: true, userId: user.id, role: user.role };
  } catch (error: unknown) {
    console.error("Local login error:", error);
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function registerLocalUser(data: {
  email: string;
  name: string;
  phone?: string;
  password?: string;
  role?: "BUSINESS_OWNER" | "CUSTOMER" | "STAFF";
  businessName?: string | null;
  businessType?: string | null;
}) {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      return { success: false, error: "Email already registered" };
    }

    const hashedPassword = data.password ? hashPassword(data.password) : null;
    const supabaseAuthId = `local-${Math.random().toString(36).substring(2, 10)}`;

    const user = await prisma.user.create({
      data: {
        supabaseAuthId,
        email: data.email,
        name: data.name,
        phone: data.phone || null,
        role: data.role || "CUSTOMER",
        passwordHash: hashedPassword,
      },
    });

    if (user.role === "BUSINESS_OWNER") {
      const bName = data.businessName || `${user.name}'s Business`;
      const baseSlug = bName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      const slug = `${baseSlug}-${Math.random().toString(36).substring(2, 6)}`;

      let typeEnum: any = "RESTAURANT";
      const bType = (data.businessType || "RESTAURANT").toUpperCase();
      if (["RESTAURANT", "CAFE", "HOTEL", "SALON", "RETAIL", "OTHER"].includes(bType)) {
        typeEnum = bType;
      }

      const business = await prisma.business.create({
        data: {
          ownerId: user.id,
          name: bName,
          slug: slug,
          type: typeEnum,
        },
      });

      await prisma.branch.create({
        data: {
          businessId: business.id,
          name: "Main Branch",
        },
      });
    } else {
      await prisma.loyaltyPoints.create({
        data: {
          customerId: user.id,
          points: 50,
          totalEarned: 50,
          totalSpent: 0,
          tier: "BRONZE",
        },
      });
    }

    const cookieStore = await cookies();
    cookieStore.set("rateme-user-id", user.id, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });
    cookieStore.set("rateme-user-role", user.role, {
      path: "/",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 7,
    });

    return { success: true, userId: user.id };
  } catch (error: unknown) {
    console.error("Local registration error:", error);
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
}

