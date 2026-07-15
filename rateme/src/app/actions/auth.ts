"use server";

import { db } from "@/lib/drizzle";
import { cookies } from "next/headers";
import crypto from "crypto";
import { eq, or } from "drizzle-orm";
import { users, businesses, branches, loyalty_points } from "@/lib/drizzle/schema";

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
    const existingUsers = await db
      .select()
      .from(users)
      .where(
        or(
          eq(users.supabase_auth_id, data.supabaseAuthId),
          eq(users.email, data.email)
        )
      )
      .limit(1);

    let user = existingUsers[0] || null;

    if (user) {
      if (!user.supabase_auth_id) {
        const [updatedUser] = await db
          .update(users)
          .set({ supabase_auth_id: data.supabaseAuthId, updated_at: new Date() })
          .where(eq(users.id, user.id))
          .returning();
        user = updatedUser;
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
    }

    const [createdUser] = await db
      .insert(users)
      .values({
        id: crypto.randomUUID(),
        supabase_auth_id: data.supabaseAuthId,
        email: data.email,
        name: data.name || data.email.split("@")[0],
        phone: data.phone || null,
        role: data.role || "CUSTOMER",
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning();

    user = createdUser;

    if (data.role === "BUSINESS_OWNER") {
      const bName = data.businessName || `${user.name}'s Business`;
      const baseSlug = bName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      const slug = `${baseSlug}-${Math.random().toString(36).substring(2, 6)}`;
      const bType = (data.businessType || "RESTAURANT").toUpperCase();
      const typeEnum = (["RESTAURANT", "CAFE", "HOTEL", "SALON", "RETAIL", "OTHER"].includes(bType)
        ? bType
        : "RESTAURANT") as "RESTAURANT" | "CAFE" | "HOTEL" | "SALON" | "RETAIL" | "OTHER";

      const [business] = await db
        .insert(businesses)
        .values({
          id: crypto.randomUUID(),
          owner_id: user.id,
          name: bName,
          slug,
          type: typeEnum,
          created_at: new Date(),
          updated_at: new Date(),
        })
        .returning();

      await db.insert(branches).values({
        id: crypto.randomUUID(),
        business_id: business.id,
        name: "Main Branch",
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      });
    } else {
      await db.insert(loyalty_points).values({
        customer_id: user.id,
        points: 50,
        total_earned: 50,
        total_spent: 0,
        tier: "BRONZE",
        created_at: new Date(),
        updated_at: new Date(),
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

    return { success: true, userId: user.id, role: user.role };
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
    const usersResult = await db
      .select()
      .from(users)
      .where(eq(users.email, data.email))
      .limit(1);

    const user = usersResult[0];

    if (!user) {
      return { success: false, error: "Invalid credentials" };
    }

    if (user.password_hash) {
      const isPasswordValid = verifyPassword(data.password, user.password_hash);
      if (!isPasswordValid) {
        return { success: false, error: "Invalid credentials" };
      }
    } else {
      if (data.password === "password123" || data.password === "password") {
        await db
          .update(users)
          .set({ password_hash: hashPassword(data.password), updated_at: new Date() })
          .where(eq(users.id, user.id));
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
    const existingUsers = await db
      .select()
      .from(users)
      .where(eq(users.email, data.email))
      .limit(1);

    if (existingUsers.length > 0) {
      return { success: false, error: "Email already registered" };
    }

    const hashedPassword = data.password ? hashPassword(data.password) : null;
    const supabaseAuthId = `local-${Math.random().toString(36).substring(2, 10)}`;

    const [user] = await db
      .insert(users)
      .values({
        id: crypto.randomUUID(),
        supabase_auth_id: supabaseAuthId,
        email: data.email,
        name: data.name,
        phone: data.phone || null,
        role: data.role || "CUSTOMER",
        password_hash: hashedPassword,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning();

    if (user.role === "BUSINESS_OWNER") {
      const bName = data.businessName || `${user.name}'s Business`;
      const baseSlug = bName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      const slug = `${baseSlug}-${Math.random().toString(36).substring(2, 6)}`;
      const bType = (data.businessType || "RESTAURANT").toUpperCase();
      const typeEnum = (["RESTAURANT", "CAFE", "HOTEL", "SALON", "RETAIL", "OTHER"].includes(bType)
        ? bType
        : "RESTAURANT") as "RESTAURANT" | "CAFE" | "HOTEL" | "SALON" | "RETAIL" | "OTHER";

      const [business] = await db
        .insert(businesses)
        .values({
          id: crypto.randomUUID(),
          owner_id: user.id,
          name: bName,
          slug,
          type: typeEnum,
          created_at: new Date(),
          updated_at: new Date(),
        })
        .returning();

      await db.insert(branches).values({
        id: crypto.randomUUID(),
        business_id: business.id,
        name: "Main Branch",
        active: true,
        created_at: new Date(),
        updated_at: new Date(),
      });
    } else {
      await db.insert(loyalty_points).values({
        customer_id: user.id,
        points: 50,
        total_earned: 50,
        total_spent: 0,
        tier: "BRONZE",
        created_at: new Date(),
        updated_at: new Date(),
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

