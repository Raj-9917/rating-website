"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath, unstable_cache, revalidateTag } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { BusinessType, OrderMode, FeedbackType, QRType, Prisma } from "@prisma/client";
import { cookies } from "next/headers";
import { generateShortCode } from "@/lib/utils";

// ============================================================================
// AUTH HELPER — resolve the logged-in user's default branch
// ============================================================================

export async function getUserBranch() {
  try {
    let dbUser = null;

    // 1. Try resolving user via Supabase session
    try {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        dbUser = await prisma.user.findFirst({
          where: {
            OR: [
              { supabaseAuthId: user.id },
              { email: user.email! },
            ],
          },
          include: {
            businesses: {
              include: {
                branches: { take: 1 },
              },
              take: 1,
            },
          },
        });
      }
    } catch (err) {
      console.error("Supabase getUser failed:", err);
    }

    // 2. Fallback to custom session cookie
    if (!dbUser) {
      const cookieStore = await cookies();
      const userId = cookieStore.get("rateme-user-id")?.value;
      if (userId) {
        dbUser = await prisma.user.findFirst({
          where: { id: userId },
          include: {
            businesses: {
              include: {
                branches: { take: 1 },
              },
              take: 1,
            },
          },
        });
      }
    }

    if (!dbUser) return { success: false as const, error: "Not authenticated" };

    let business = dbUser.businesses[0];
    let branch = business?.branches[0];

    // Auto-provision if business or branch is missing
    if (!business) {
      console.log("Auto-provisioning business for user:", dbUser.id);
      const bName = `${dbUser.name}'s Business`;
      const baseSlug = bName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
      const slug = `${baseSlug}-${Math.random().toString(36).substring(2, 6)}`;
      
      const newBusiness = await prisma.business.create({
        data: {
          ownerId: dbUser.id,
          name: bName,
          slug: slug,
          type: "RESTAURANT",
        },
      });
      business = { ...newBusiness, branches: [] };
    }

    if (!branch) {
      console.log("Auto-provisioning branch for user:", dbUser.id);
      branch = await prisma.branch.create({
        data: {
          businessId: business.id,
          name: "Main Branch",
        },
      });
    }

    // Get actual counts for badges
    const reviewCount = await prisma.review.count({
      where: { branchId: branch.id },
    });

    const activeOrderCount = await prisma.order.count({
      where: {
        branchId: branch.id,
        status: { notIn: ["DELIVERED", "CANCELLED"] },
      },
    });

    return {
      success: true as const,
      data: {
        userId: dbUser.id,
        userName: dbUser.name,
        userEmail: dbUser.email,
        businessId: business.id,
        businessName: business.name,
        businessSlug: business.slug,
        branchId: branch.id,
        branchName: branch.name,
        reviewCount,
        activeOrderCount,
      },
    };
  } catch (error: unknown) {
    console.error("Error in getUserBranch:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// OVERVIEW PAGE ACTIONS
// ============================================================================

export async function getOverviewData(branchId: string) {
  if (!branchId) {
    return { success: false as const, error: "Branch ID is required" };
  }
  try {
    // 1. Fetch counts
    const totalScans = await prisma.analyticsEvent.count({
      where: { branchId, eventType: "QR_SCAN" },
    });

    const totalReviews = await prisma.review.count({
      where: { branchId },
    });

    const avgRatingAggregate = await prisma.review.aggregate({
      where: { branchId },
      _avg: { rating: true },
    });
    const avgRating = avgRatingAggregate._avg.rating 
      ? Math.round(avgRatingAggregate._avg.rating * 10) / 10 
      : 0.0;

    const menuViews = await prisma.analyticsEvent.count({
      where: { branchId, eventType: "MENU_VIEW" },
    });

    const activeOrders = await prisma.order.count({
      where: {
        branchId,
        status: { notIn: ["DELIVERED", "CANCELLED"] },
      },
    });

    // Sum revenue for DELIVERED and PAID orders this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const revenueAggregate = await prisma.order.aggregate({
      where: {
        branchId,
        status: "DELIVERED",
        paymentStatus: "PAID",
        createdAt: { gte: startOfMonth },
      },
      _sum: { total: true },
    });
    const thisMonthRevenue = revenueAggregate._sum.total 
      ? Number(revenueAggregate._sum.total) 
      : 0;

    // 2. Fetch Recent Reviews
    const dbReviews = await prisma.review.findMany({
      where: { branchId },
      orderBy: { createdAt: "desc" },
      take: 5,
    });
    const recentReviews = dbReviews.map((rev) => ({
      id: rev.id,
      name: rev.customerName || "Guest",
      rating: rev.rating,
      text: rev.content || "",
      time: formatRelativeTime(rev.createdAt),
      avatar: (rev.customerName || "G").split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
    }));

    // 3. Fetch Recent Orders
    const dbOrders = await prisma.order.findMany({
      where: { branchId },
      orderBy: { createdAt: "desc" },
      take: 5,
      include: {
        items: true,
      },
    });
    const recentOrders = dbOrders.map((ord) => ({
      id: ord.id,
      orderNumber: ord.orderNumber,
      items: ord.items.reduce((sum, item) => sum + item.quantity, 0),
      total: Number(ord.total),
      status: ord.status.toLowerCase(),
      time: formatRelativeTime(ord.createdAt),
    }));

    // 4. Fetch Scan Trends (Last 7 days)
    const scanTrends = await getScanTrends(branchId);

    // 5. Fetch Revenue Trends (Last 6 months)
    const revenueTrends = await getRevenueTrends(branchId);

    return {
      success: true as const,
      data: {
        stats: {
          totalScans: totalScans.toLocaleString("en-IN"),
          totalReviews: totalReviews.toLocaleString("en-IN"),
          avgRating: avgRating.toString(),
          menuViews: (menuViews || totalScans * 0.7).toLocaleString("en-IN"), // fallback to 70% of scans if 0
          activeOrders: activeOrders.toString(),
          thisMonthRevenue: thisMonthRevenue,
        },
        recentReviews,
        recentOrders,
        scanTrends,
        revenueTrends,
      },
    };
  } catch (error: unknown) {
    console.error("Error in getOverviewData Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// Helpers for Trend Chart Data Aggregation
async function getScanTrends(branchId: string) {
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  // Calculate start of 7 days ago (inclusive of today)
  const startOf7DaysAgo = new Date();
  startOf7DaysAgo.setDate(startOf7DaysAgo.getDate() - 6);
  startOf7DaysAgo.setHours(0, 0, 0, 0);

  // Fetch all scan and review events in the last 7 days in 1 single query
  const events = await prisma.analyticsEvent.findMany({
    where: {
      branchId,
      eventType: { in: ["QR_SCAN", "REVIEW_SUBMIT"] },
      createdAt: { gte: startOf7DaysAgo },
    },
    select: {
      eventType: true,
      createdAt: true,
    },
  });

  // Initialize days map in chronological order
  const trendsMap = new Map<string, { scans: number; reviews: number }>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayKey = daysOfWeek[d.getDay()];
    trendsMap.set(dayKey, { scans: 0, reviews: 0 });
  }

  // Aggregate in-memory
  for (const event of events) {
    const dayKey = daysOfWeek[event.createdAt.getDay()];
    const record = trendsMap.get(dayKey);
    if (record) {
      if (event.eventType === "QR_SCAN") {
        record.scans += 1;
      } else if (event.eventType === "REVIEW_SUBMIT") {
        record.reviews += 1;
      }
    }
  }

  // Construct final array
  return Array.from(trendsMap.entries()).map(([name, val]) => ({
    name,
    scans: val.scans,
    reviews: val.reviews,
  }));
}

async function getRevenueTrends(branchId: string) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  // Calculate start of 6 months ago (first day of the month)
  const startOf6MonthsAgo = new Date();
  startOf6MonthsAgo.setMonth(startOf6MonthsAgo.getMonth() - 5);
  startOf6MonthsAgo.setDate(1);
  startOf6MonthsAgo.setHours(0, 0, 0, 0);

  const orders = await prisma.order.findMany({
    where: {
      branchId,
      status: "DELIVERED",
      paymentStatus: "PAID",
      createdAt: { gte: startOf6MonthsAgo },
    },
    select: {
      total: true,
      createdAt: true,
    },
  });

  // Initialize months map in chronological order
  const revenueMap = new Map<string, number>();
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const monthKey = months[d.getMonth()];
    revenueMap.set(monthKey, 0);
  }

  // Aggregate in-memory
  for (const order of orders) {
    const monthKey = months[order.createdAt.getMonth()];
    if (revenueMap.has(monthKey)) {
      revenueMap.set(monthKey, revenueMap.get(monthKey)! + Number(order.total));
    }
  }

  // Construct final array
  return Array.from(revenueMap.entries()).map(([name, revenue]) => ({
    name,
    revenue,
  }));
}

// ============================================================================
// DIGITAL MENU ACTIONS
// ============================================================================

export async function getMenuData(branchId: string) {
  if (!branchId) {
    return { success: true as const, data: [] };
  }
  try {
    const menu = await prisma.menu.findFirst({
      where: { branchId, active: true },
      include: {
        categories: {
          orderBy: { sortOrder: "asc" },
          include: {
            items: {
              orderBy: { sortOrder: "asc" },
            },
          },
        },
      },
    });

    if (!menu) {
      return { success: true, data: [] };
    }

    const formattedData = menu.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      description: cat.description || "",
      items: cat.items.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description || "",
        price: Number(item.price),
        image: item.imageUrl || "",
        dietaryTags: Array.isArray(item.dietaryTags) ? item.dietaryTags : JSON.parse(item.dietaryTags as string || "[]"),
        availability: item.availability,
        featured: item.featured,
        active: item.active,
      })),
    }));

    return { success: true as const, data: formattedData };
  } catch (error: unknown) {
    console.error("Error in getMenuData Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function upsertMenuItem(data: {
  id?: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  dietaryTags: string[];
  featured: boolean;
  active: boolean;
}) {
  try {
    const payload = {
      categoryId: data.categoryId,
      name: data.name,
      description: data.description,
      price: data.price,
      dietaryTags: data.dietaryTags,
      featured: data.featured,
      active: data.active,
    };

    let item;
    if (data.id) {
      item = await prisma.menuItem.update({
        where: { id: data.id },
        data: payload,
      });
    } else {
      item = await prisma.menuItem.create({
        data: payload,
      });
    }

    revalidatePath("/dashboard/menu");
    revalidateTag("public-menu", "max");
    return { success: true as const, data: item };
  } catch (error: unknown) {
    console.error("Error in upsertMenuItem Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function deleteMenuItem(id: string) {
  try {
    await prisma.menuItem.delete({
      where: { id },
    });
    revalidatePath("/dashboard/menu");
    revalidateTag("public-menu", "max");
    return { success: true as const };
  } catch (error: unknown) {
    console.error("Error in deleteMenuItem Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function createCategory(branchId: string, name: string, description?: string) {
  try {
    if (!branchId || !name.trim()) {
      return { success: false as const, error: "Branch ID and category name are required." };
    }

    // Find or create a Menu for this branch
    let menu = await prisma.menu.findFirst({
      where: { branchId, active: true },
    });

    if (!menu) {
      menu = await prisma.menu.create({
        data: {
          branchId,
          name: "Main Menu",
          active: true,
        },
      });
    }

    // Get the next sort order
    const maxSort = await prisma.category.aggregate({
      where: { menuId: menu.id },
      _max: { sortOrder: true },
    });

    const category = await prisma.category.create({
      data: {
        menuId: menu.id,
        name: name.trim(),
        description: description?.trim() || null,
        sortOrder: (maxSort._max.sortOrder ?? -1) + 1,
      },
    });

    revalidatePath("/dashboard/menu");
    revalidateTag("public-menu", "max");
    return { success: true as const, data: category };
  } catch (error: unknown) {
    console.error("Error in createCategory Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function deleteCategory(id: string) {
  try {
    await prisma.category.delete({
      where: { id },
    });
    revalidatePath("/dashboard/menu");
    revalidateTag("public-menu", "max");
    return { success: true as const };
  } catch (error: unknown) {
    console.error("Error in deleteCategory Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// LIVE ORDERS ACTIONS
// ============================================================================

export async function getOrders(branchId: string) {
  if (!branchId) {
    return { success: true as const, data: [] };
  }
  try {
    const dbOrders = await prisma.order.findMany({
      where: { branchId },
      orderBy: { createdAt: "desc" },
      include: {
        table: true,
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    const formattedOrders = dbOrders.map((ord) => ({
      id: ord.id,
      orderNumber: ord.orderNumber,
      customerName: ord.customerName || "Guest",
      customerPhone: ord.customerPhone || "0000000000",
      tableNumber: ord.table?.name || undefined,
      mode: ord.mode,
      status: ord.status,
      paymentStatus: ord.paymentStatus,
      total: Number(ord.total),
      notes: ord.notes || undefined,
      createdAt: ord.createdAt.toISOString(),
      items: ord.items.map((item) => ({
        name: item.menuItem?.name || "Unknown Item",
        qty: item.quantity,
        price: Number(item.price),
      })),
    }));

    return { success: true as const, data: formattedOrders };
  } catch (error: unknown) {
    console.error("Error in getOrders Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function updateOrderStatus(orderId: string, status: "PENDING" | "CONFIRMED" | "PREPARING" | "READY" | "DELIVERED" | "CANCELLED") {
  try {
    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { status },
    });
    revalidatePath("/dashboard/orders");
    return { success: true as const, data: updated };
  } catch (error: unknown) {
    console.error("Error in updateOrderStatus Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// CUSTOMER REVIEWS ACTIONS
// ============================================================================

export async function getReviews(branchId: string) {
  if (!branchId) {
    return { success: true as const, data: [] };
  }
  try {
    const dbReviews = await prisma.review.findMany({
      where: { branchId },
      orderBy: { createdAt: "desc" },
    });

    const formattedReviews = dbReviews.map((rev) => ({
      id: rev.id,
      customerName: rev.customerName || "Guest",
      avatar: (rev.customerName || "G").split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2),
      rating: rev.rating,
      content: rev.content || "",
      source: rev.source,
      status: rev.status,
      createdAt: rev.createdAt.toISOString(),
      reply: rev.businessReply || undefined,
      repliedAt: rev.repliedAt?.toISOString() || undefined,
      ratings: {
        food: rev.foodRating || undefined,
        service: rev.serviceRating || undefined,
        ambience: rev.ambienceRating || undefined,
        cleanliness: rev.cleanlinessRating || undefined,
      },
    }));

    return { success: true as const, data: formattedReviews };
  } catch (error: unknown) {
    console.error("Error in getReviews Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function replyToReview(reviewId: string, reply: string) {
  try {
    const updated = await prisma.review.update({
      where: { id: reviewId },
      data: {
        businessReply: reply,
        repliedAt: new Date(),
      },
    });
    revalidatePath("/dashboard/reviews");
    revalidateTag("public-menu", "max");
    revalidateTag("public-review", "max");
    return { success: true as const, data: updated };
  } catch (error: unknown) {
    console.error("Error in replyToReview Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function flagReview(reviewId: string, status: "FLAGGED" | "VISIBLE" | "HIDDEN_BY_ADMIN") {
  try {
    const updated = await prisma.review.update({
      where: { id: reviewId },
      data: { status },
    });
    revalidatePath("/dashboard/reviews");
    revalidateTag("public-menu", "max");
    revalidateTag("public-review", "max");
    return { success: true as const, data: updated };
  } catch (error: unknown) {
    console.error("Error in flagReview Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// QR CODES ACTIONS
// ============================================================================

type QRBranding = {
  label?: string;
  tableName?: string | null;
};

function defaultQRLabel(type: QRType, tableName?: string | null) {
  switch (type) {
    case "MENU":
      return "Digital Dining Menu";
    case "REVIEW":
      return "Customer Reviews";
    case "FEEDBACK":
      return "Customer Feedback";
    case "TABLE":
      return tableName ? `Table — ${tableName}` : "Table QR";
    default:
      return "QR Code";
  }
}

function resolveQRLabel(type: QRType, branding: Prisma.JsonValue | null, tableName?: string | null) {
  const meta = (branding ?? {}) as QRBranding;
  if (meta.label?.trim()) return meta.label.trim();
  return defaultQRLabel(type, tableName ?? meta.tableName ?? null);
}

async function createUniqueShortCode(prefix: string) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const shortCode = `${prefix}-${generateShortCode(6)}`.toLowerCase();
    const existing = await prisma.qRCode.findUnique({ where: { shortCode } });
    if (!existing) return shortCode;
  }
  throw new Error("Could not generate a unique QR short code. Please try again.");
}

export async function getQRCodes(branchId: string) {
  if (!branchId) {
    return { success: true as const, data: [] };
  }

  try {
    const dbQrs = await prisma.qRCode.findMany({
      where: { branchId },
      include: {
        branch: { select: { name: true } },
        table: { select: { name: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const formattedQrs = await Promise.all(
      dbQrs.map(async (qr) => {
        const scanCount = await prisma.analyticsEvent.count({
          where: { qrCodeId: qr.id, eventType: "QR_SCAN" },
        });
        const tableName = qr.table?.name ?? ((qr.branding as QRBranding | null)?.tableName ?? undefined);

        return {
          id: qr.id,
          name: resolveQRLabel(qr.type, qr.branding, tableName),
          type: qr.type,
          shortCode: qr.shortCode,
          targetUrl: qr.targetUrl,
          scans: scanCount,
          active: qr.active,
          createdAt: qr.createdAt.toISOString(),
          branchName: qr.branch?.name ?? "",
          tableName,
        };
      })
    );

    return { success: true as const, data: formattedQrs };
  } catch (error: unknown) {
    console.error("Error in getQRCodes Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function createQRCode(data: {
  businessId: string;
  branchId: string;
  type: "MENU" | "REVIEW" | "FEEDBACK" | "TABLE";
  targetUrl: string;
  shortCode?: string;
  label?: string;
  tableName?: string;
}) {
  try {
    if (!data.businessId || !data.branchId) {
      return { success: false as const, error: "Business and branch are required." };
    }
    if (!data.targetUrl?.trim()) {
      return { success: false as const, error: "Target URL is required." };
    }
    if (data.type === "TABLE" && !data.tableName?.trim()) {
      return { success: false as const, error: "Table name is required for table QR codes." };
    }

    let tableId: string | undefined;
    const trimmedTableName = data.tableName?.trim();

    if (data.type === "TABLE" && trimmedTableName) {
      const existingTable = await prisma.table.findFirst({
        where: { branchId: data.branchId, name: trimmedTableName },
      });

      if (existingTable) {
        tableId = existingTable.id;
      } else {
        const maxTable = await prisma.table.aggregate({
          where: { branchId: data.branchId },
          _max: { number: true },
        });
        const createdTable = await prisma.table.create({
          data: {
            branchId: data.branchId,
            name: trimmedTableName,
            number: (maxTable._max.number ?? 0) + 1,
          },
        });
        tableId = createdTable.id;
      }
    }

    const shortCode =
      data.shortCode?.trim() ||
      (await createUniqueShortCode(data.type.toLowerCase()));

    const label = data.label?.trim() || defaultQRLabel(data.type, trimmedTableName);

    const qr = await prisma.qRCode.create({
      data: {
        businessId: data.businessId,
        branchId: data.branchId,
        tableId,
        type: data.type,
        targetUrl: data.targetUrl.trim(),
        shortCode,
        branding: {
          label,
          tableName: trimmedTableName ?? null,
        },
      },
    });

    revalidatePath("/dashboard/qr-codes");
    return { success: true as const, data: qr };
  } catch (error: unknown) {
    console.error("Error in createQRCode Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function deleteQRCode(id: string, branchId: string) {
  try {
    if (!id || !branchId) {
      return { success: false as const, error: "QR code and branch are required." };
    }

    const existing = await prisma.qRCode.findFirst({
      where: { id, branchId },
    });
    if (!existing) {
      return { success: false as const, error: "QR code not found." };
    }

    await prisma.qRCode.delete({ where: { id } });
    revalidatePath("/dashboard/qr-codes");
    return { success: true as const };
  } catch (error: unknown) {
    console.error("Error in deleteQRCode Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function deleteQRCodes(ids: string[], branchId: string) {
  try {
    if (!branchId) {
      return { success: false as const, error: "Branch is required." };
    }
    if (!ids.length) {
      return { success: false as const, error: "Select at least one QR code to delete." };
    }

    const result = await prisma.qRCode.deleteMany({
      where: { id: { in: ids }, branchId },
    });

    revalidatePath("/dashboard/qr-codes");
    return { success: true as const, deleted: result.count };
  } catch (error: unknown) {
    console.error("Error in deleteQRCodes Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function updateQRCode(
  id: string,
  branchId: string,
  data: { active?: boolean }
) {
  try {
    if (!id || !branchId) {
      return { success: false as const, error: "QR code and branch are required." };
    }

    const existing = await prisma.qRCode.findFirst({
      where: { id, branchId },
    });
    if (!existing) {
      return { success: false as const, error: "QR code not found." };
    }

    const qr = await prisma.qRCode.update({
      where: { id },
      data: {
        ...(data.active !== undefined ? { active: data.active } : {}),
      },
    });

    revalidatePath("/dashboard/qr-codes");
    return { success: true as const, data: qr };
  } catch (error: unknown) {
    console.error("Error in updateQRCode Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// GENERAL SYSTEM HELPERS
// ============================================================================

function formatRelativeTime(date: Date): string {
  const diffMs = new Date().getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHrs = Math.floor(diffMin / 60);
  const diffDays = Math.floor(diffHrs / 24);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return `${diffDays}d ago`;
}

const getCachedPublicMenuData = unstable_cache(
  async (slug: string) => {
    return prisma.business.findUnique({
      where: { slug },
      include: {
        branches: {
          take: 1,
          include: {
            menus: {
              where: { active: true },
              take: 1,
              include: {
                categories: {
                  orderBy: { sortOrder: "asc" },
                  include: {
                    items: {
                      orderBy: { sortOrder: "asc" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });
  },
  ["public-menu-data"],
  {
    tags: ["public-menu"],
    revalidate: 60,
  }
);

export async function getPublicMenu(slug: string) {
  try {
    const business = await getCachedPublicMenuData(slug);

    if (!business) {
      return { success: false as const, error: "Restaurant not found" };
    }

    const branch = business.branches[0];
    const menu = branch?.menus[0];

    // Fetch average rating and count of reviews dynamically from visible reviews
    let rating = 5.0;
    let reviewsCount = 0;
    if (branch) {
      const avgRatingAggregate = await prisma.review.aggregate({
        where: { branchId: branch.id, status: "VISIBLE" },
        _avg: { rating: true },
      });
      rating = avgRatingAggregate._avg.rating 
        ? Math.round(avgRatingAggregate._avg.rating * 10) / 10 
        : 5.0;
      reviewsCount = await prisma.review.count({
        where: { branchId: branch.id, status: "VISIBLE" },
      });
    }

    // Build address from branch fields
    const addressParts = [branch?.address, branch?.city, branch?.state].filter(Boolean);
    const fullAddress = addressParts.length > 0 ? addressParts.join(", ") : "";

    // Phone: prefer branch phone, fallback to business phone
    const phoneNumber = branch?.phone || business.phone || "";

    // Hours: check business settings
    const settings = (business.settings && typeof business.settings === "object") ? business.settings as Record<string, unknown> : {};
    const hours = (settings.hours as string) || "";

    const restaurant = {
      name: business.name,
      tagline: business.description || "Authentic Cuisine",
      rating,
      reviews: reviewsCount,
      address: fullAddress,
      phone: phoneNumber,
      hours,
      logo: business.logoUrl || "🌶️",
    };

    if (!menu) {
      return { success: true as const, restaurant, categories: [] };
    }

    const categories = menu.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      emoji: "🍛",
      items: cat.items.map((item) => ({
        id: item.id,
        name: item.name,
        description: item.description || "",
        price: Number(item.price),
        discountPrice: item.discountPrice ? Number(item.discountPrice) : undefined,
        emoji: "🍛",
        tags: Array.isArray(item.dietaryTags) ? item.dietaryTags : JSON.parse(item.dietaryTags as string || "[]"),
        availability: item.availability,
        featured: item.featured,
      })),
    }));

    return { success: true as const, restaurant, categories };
  } catch (error: unknown) {
    console.error("Error in getPublicMenu:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// SETTINGS & PROFILE ACTIONS
// ============================================================================

export async function getBusinessSettings(businessId: string) {
  try {
    const business = await prisma.business.findUnique({
      where: { id: businessId },
    });
    if (!business) return { success: false as const, error: "Business not found" };
    return {
      success: true as const,
      data: {
        name: business.name,
        description: business.description || "",
        type: business.type,
        logoUrl: business.logoUrl || "",
        coverUrl: business.coverUrl || "",
        googleReviewLink: business.googleReviewLink || "",
        website: business.website || "",
        phone: business.phone || "",
        email: business.email || "",
        slug: business.slug,
      },
    };
  } catch (error: unknown) {
    console.error("Error in getBusinessSettings:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function updateBusinessSettings(
  businessId: string,
  data: {
    name: string;
    description: string;
    email: string;
    phone: string;
    website: string;
    googleReviewLink: string;
  }
) {
  try {
    const updated = await prisma.business.update({
      where: { id: businessId },
      data: {
        name: data.name,
        description: data.description,
        email: data.email,
        phone: data.phone,
        website: data.website,
        googleReviewLink: data.googleReviewLink,
      },
    });
    
    revalidatePath("/dashboard/settings");
    revalidatePath(`/menu/${updated.slug}`);
    revalidatePath(`/review/${updated.slug}`);
    revalidateTag("public-menu", "max");
    revalidateTag("public-review", "max");
    return { success: true as const, data: updated };
  } catch (error: unknown) {
    console.error("Error in updateBusinessSettings:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function updateUserProfile(userId: string, data: { name: string; phone: string }) {
  try {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        name: data.name,
        phone: data.phone,
      },
    });
    revalidatePath("/dashboard/settings");
    return { success: true as const, data: updated };
  } catch (error: unknown) {
    console.error("Error in updateUserProfile:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// DYNAMIC REVIEW PAGE ACTIONS
// ============================================================================

const getCachedPublicReviewPageData = unstable_cache(
  async (slug: string) => {
    return prisma.business.findUnique({
      where: { slug },
      include: {
        branches: {
          take: 1,
        },
      },
    });
  },
  ["public-review-data"],
  {
    tags: ["public-review"],
    revalidate: 60,
  }
);

export async function getPublicReviewPage(slug: string) {
  try {
    const business = await getCachedPublicReviewPageData(slug);

    if (!business) {
      return { success: false as const, error: "Restaurant not found" };
    }

    const branch = business.branches[0];
    if (!branch) {
      return { success: false as const, error: "No active branch found" };
    }

    return {
      success: true as const,
      data: {
        businessId: business.id,
        branchId: branch.id,
        businessName: business.name,
        googleReviewLink: business.googleReviewLink || "",
      },
    };
  } catch (error: unknown) {
    console.error("Error in getPublicReviewPage:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function submitPublicReview(data: {
  branchId: string;
  customerName?: string;
  rating: number;
  content?: string;
  foodRating?: number;
  serviceRating?: number;
  ambienceRating?: number;
  cleanlinessRating?: number;
  valueRating?: number;
  aiSuggestionUsed?: string;
  postedToGoogle?: boolean;
}) {
  try {
    const review = await prisma.review.create({
      data: {
        branchId: data.branchId,
        customerName: data.customerName || "Guest",
        rating: data.rating,
        content: data.content,
        foodRating: data.foodRating,
        serviceRating: data.serviceRating,
        ambienceRating: data.ambienceRating,
        cleanlinessRating: data.cleanlinessRating,
        valueRating: data.valueRating,
        aiSuggestionUsed: data.aiSuggestionUsed,
        postedToGoogle: data.postedToGoogle || false,
        source: data.postedToGoogle ? "GOOGLE" : "INTERNAL",
        status: "VISIBLE",
      },
    });

    // Also track an analytics event for the review submission
    await prisma.analyticsEvent.create({
      data: {
        branchId: data.branchId,
        eventType: "REVIEW_SUBMIT",
        metadata: {
          rating: data.rating,
          reviewId: review.id,
        },
      },
    });

    revalidatePath("/dashboard/overview");
    revalidatePath("/dashboard/reviews");
    revalidateTag("public-menu", "max");
    revalidateTag("public-review", "max");
    return { success: true as const, data: review };
  } catch (error: unknown) {
    console.error("Error in submitPublicReview:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function generateAiReviewReply(reviewContent: string, rating: number) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return { success: false as const, error: "OpenRouter API Key is not configured." };
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "https://rateme.ai",
        "X-Title": "Rateme AI Helper",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: "You are the manager of a premium restaurant. Write a professional, warm, and polite response thanking the customer for their review. If they had complaints (lower rating), address them politely and reassure them we will improve. Keep the response concise, maximum 2 to 3 sentences.",
          },
          {
            role: "user",
            content: `Rating: ${rating} stars\nReview Content: "${reviewContent}"`,
          },
        ],
        temperature: 0.7,
        max_tokens: 150,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const replyText = data?.choices?.[0]?.message?.content?.trim();

    if (!replyText) {
      throw new Error("No suggestion text generated from AI provider.");
    }

    return { success: true as const, reply: replyText };
  } catch (error: unknown) {
    console.error("Error in generateAiReviewReply Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function getLastOrderByPhoneOrOrderNumber(branchId: string, searchVal: string) {
  try {
    const trimmed = searchVal.trim();
    if (!trimmed) return { success: false as const, error: "Empty query" };

    const dbOrder = await prisma.order.findFirst({
      where: {
        branchId,
        OR: [
          { customerPhone: trimmed },
          { orderNumber: trimmed },
        ],
      },
      orderBy: { createdAt: "desc" },
      include: {
        items: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    if (!dbOrder) {
      return { success: false as const, error: "No order found matching this phone or order number." };
    }

    return {
      success: true as const,
      data: {
        orderNumber: dbOrder.orderNumber,
        customerName: dbOrder.customerName || "",
        items: dbOrder.items.map(item => item.menuItem?.name || "Unknown Item"),
      },
    };
  } catch (error: unknown) {
    console.error("Error in getLastOrderByPhoneOrOrderNumber:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function getDatabaseReviewTemplates(industry: string, rating: number): Promise<string[]> {
  try {
    let dbTemplates = await prisma.reviewTemplate.findMany({
      where: {
        industry: industry as BusinessType,
        rating,
        active: true,
      },
    });

    if (dbTemplates.length === 0) {
      const seedData = [
        // 5 Stars
        { rating: 5, category: "general", template: "Absolutely loved the food! The ambience was warm and inviting, and the service was prompt. Will definitely come back!" },
        { rating: 5, category: "general", template: "Great dining experience. Staff was courteous and attentive. Highly recommend for a wonderful meal." },
        { rating: 5, category: "general", template: "Amazing quality and excellent value for money. The place was spotlessly clean and the atmosphere was perfect. 10/10!" },
        
        // 4 Stars
        { rating: 4, category: "general", template: "Really good food and pleasant environment. The service was polite, and we had a great time." },
        { rating: 4, category: "general", template: "Delicious dishes and neat setup. Highly recommend trying their specials, worth a visit!" },
        { rating: 4, category: "general", template: "Very nice experience overall. The food was tasty and the staff was friendly. Will visit again." },
        
        // 3 Stars
        { rating: 3, category: "general", template: "The food was okay, but the service was a bit slow. The atmosphere was decent." },
        { rating: 3, category: "general", template: "Average experience. Some dishes were great, others could be improved. Polite staff." },
        { rating: 3, category: "general", template: "Decent place for a quick bite. Cleanliness was good, but value for money is average." },
        
        // 2 Stars
        { rating: 2, category: "general", template: "The service was slow and the food was cold when it arrived. Hope they improve." },
        { rating: 2, category: "general", template: "Disappointed with the overall experience. The wait time was too long and the food quality was subpar." },
        { rating: 2, category: "general", template: "The ambience was nice, but the food and service did not meet expectations for the price." },
        
        // 1 Star
        { rating: 1, category: "general", template: "Very poor service and the food quality was extremely disappointing. Would not recommend." },
        { rating: 1, category: "general", template: "Unhygienic tables and rude behavior from the staff. Had a terrible experience." },
        { rating: 1, category: "general", template: "Extremely slow service and bad food quality. Definitely not coming back." },
      ];

      await prisma.reviewTemplate.createMany({
        data: seedData.map((d) => ({
          industry: industry as BusinessType,
          rating: d.rating,
          category: d.category,
          template: d.template,
          language: "en",
          active: true,
        })),
      });

      dbTemplates = await prisma.reviewTemplate.findMany({
        where: {
          industry: industry as BusinessType,
          rating,
          active: true,
        },
      });
    }

    return dbTemplates.map((t) => t.template);
  } catch (err) {
    console.error("Error in getDatabaseReviewTemplates:", err);
    // Hard fallback if database query or write fails completely
    const hardFallback: Record<number, string[]> = {
      5: [
        "Absolutely loved the food! The ambience was warm and inviting, and the service was prompt. Will definitely come back!",
        "Great dining experience. Staff was courteous and attentive. Highly recommend for a wonderful meal.",
        "Amazing quality and excellent value for money. The place was spotlessly clean and the atmosphere was perfect. 10/10!"
      ],
      4: [
        "Really good food and pleasant environment. The service was polite, and we had a great time.",
        "Delicious dishes and neat setup. Highly recommend trying their specials, worth a visit!",
        "Very nice experience overall. The food was tasty and the staff was friendly. Will visit again."
      ],
      3: [
        "The food was okay, but the service was a bit slow. The atmosphere was decent.",
        "Average experience. Some dishes were great, others could be improved. Polite staff.",
        "Decent place for a quick bite. Cleanliness was good, but value for money is average."
      ],
      2: [
        "The service was slow and the food was cold when it arrived. Hope they improve.",
        "Disappointed with the overall experience. The wait time was too long and the food quality was subpar.",
        "The ambience was nice, but the food and service did not meet expectations for the price."
      ],
      1: [
        "Very poor service and the food quality was extremely disappointing. Would not recommend.",
        "Unhygienic tables and rude behavior from the staff. Had a terrible experience.",
        "Extremely slow service and bad food quality. Definitely not coming back."
      ]
    };
    return hardFallback[rating] || hardFallback[5];
  }
}

export async function generatePublicReviewSuggestions(
  branchId: string,
  rating: number,
  categoryRatings?: Record<string, number>,
  orderItems?: string[]
) {
  // Resolve branch and industry first
  let industry = "RESTAURANT";
  try {
    const branch = await prisma.branch.findUnique({
      where: { id: branchId },
      include: { business: true },
    });
    if (branch?.business?.type) {
      industry = branch.business.type;
    }
  } catch (e) {
    console.error("Error fetching branch for industry resolve:", e);
  }

  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      // Direct database fallback
      console.warn("OpenRouter API Key not configured. Using database templates fallback.");
      const dbFallback = await getDatabaseReviewTemplates(industry, rating);
      return { success: true as const, suggestions: dbFallback.slice(0, 3) };
    }

    // Resolve restaurant name
    const branch = await prisma.branch.findUnique({
      where: { id: branchId },
      include: { business: true },
    });
    const restaurantName = branch?.business?.name || "the restaurant";

    // If orderItems is not provided, fetch up to 5 menu items from the branch to reference
    let menuItemsContext = "";
    if (!orderItems || orderItems.length === 0) {
      const dbItems = await prisma.menuItem.findMany({
        where: {
          category: {
            menu: {
              branchId,
              active: true,
            },
          },
          active: true,
        },
        take: 5,
        select: { name: true },
      });
      if (dbItems.length > 0) {
        menuItemsContext = `Some dishes they serve: ${dbItems.map((i) => i.name).join(", ")}.`;
      }
    } else {
      menuItemsContext = `The customer specifically ordered: ${orderItems.join(", ")}. Make sure to praise or mention these specific items in the drafts.`;
    }

    const categoriesContext = categoryRatings 
      ? `Detailed area ratings given: ${Object.entries(categoryRatings)
          .map(([k, v]) => `${k}: ${v}/5`)
          .join(", ")}.`
      : "";

    const systemPrompt = `You are an AI assistant helping a customer draft a review suggestion for a restaurant named "${restaurantName}".
Generate exactly 3 diverse, natural-sounding, first-person review suggestions based on the overall rating: ${rating} stars out of 5.
${menuItemsContext}
${categoriesContext}

Guidelines:
- Each draft should be short (1 to 2 sentences max) and sound like a real customer (not overly verbose or robotic).
- Use natural language, friendly emojis, and first-person tone (e.g. "I", "We", "my").
- For high ratings (4 or 5 stars), be warm and highly appreciative.
- If order items are specified, write about enjoying those specific dishes.
- Return ONLY a valid JSON array of exactly 3 strings. Do not include any markdown styling, explanation, or code blocks.
Example format:
["First suggestion here.", "Second suggestion here.", "Third suggestion here."]`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "https://rateme.ai",
        "X-Title": "Rateme AI Helper",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "user",
            content: systemPrompt,
          },
        ],
        temperature: 0.8,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    let replyText = data?.choices?.[0]?.message?.content?.trim();

    if (!replyText) {
      throw new Error("No suggestions generated from AI provider.");
    }

    // Try to parse the response
    if (replyText.startsWith("```")) {
      replyText = replyText.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
    }

    let parsedSuggestions: string[] = [];
    try {
      const parsed = JSON.parse(replyText);
      if (Array.isArray(parsed)) {
        parsedSuggestions = parsed;
      } else if (parsed && Array.isArray(parsed.suggestions)) {
        parsedSuggestions = parsed.suggestions;
      } else if (parsed && typeof parsed === "object") {
        parsedSuggestions = Object.values(parsed).filter((v) => typeof v === "string") as string[];
      }
    } catch (parseErr) {
      console.warn("Failed to parse JSON suggestions directly, attempting regex extraction:", parseErr);
      const matches = replyText.match(/"([^"\\]|\\.)*"/g);
      if (matches && matches.length >= 3) {
        parsedSuggestions = matches.map((m: string) => m.slice(1, -1));
      }
    }

    if (parsedSuggestions.length < 3) {
      throw new Error("Parsed suggestions array is incomplete.");
    }

    return { success: true as const, suggestions: parsedSuggestions.slice(0, 3) };
  } catch (error: unknown) {
    console.warn("Error in generatePublicReviewSuggestions, falling back to database templates:", error);
    const dbFallback = await getDatabaseReviewTemplates(industry, rating);
    return { success: true as const, suggestions: dbFallback.slice(0, 3) };
  }
}

// ============================================================================
// DIRECT FEEDBACK ACTIONS
// ============================================================================

export async function getFeedback(branchId: string) {
  try {
    let dbFeedback = await prisma.feedback.findMany({
      where: { branchId },
      orderBy: { createdAt: "desc" },
      include: {
        customer: true,
      },
    });

    // Auto-seed direct feedback if empty
    if (dbFeedback.length === 0) {
      const mockFeedbacks = [
        {
          type: "COMPLAINT" as const,
          content: "The Butter Paneer Masala was a bit too sweet today. Service was excellent though!",
          rating: 3,
          anonymous: false,
          status: "NEW" as const,
        },
        {
          type: "SUGGESTION" as const,
          content: "Please add a vegan or dairy-free alternative for the mango lassi.",
          rating: 4,
          anonymous: true,
          status: "NEW" as const,
        },
        {
          type: "COMPLAINT" as const,
          content: "Waiting time for Dine-in table #4 was more than 30 minutes on Saturday evening.",
          rating: 2,
          anonymous: false,
          status: "RESOLVED" as const,
        }
      ];

      // Get first user in DB to assign as customer if not anonymous
      const firstUser = await prisma.user.findFirst({ where: { role: "CUSTOMER" } });
      
      for (const fb of mockFeedbacks) {
        await prisma.feedback.create({
          data: {
            branchId,
            customerId: fb.anonymous ? null : firstUser?.id,
            type: fb.type,
            content: fb.content,
            rating: fb.rating,
            anonymous: fb.anonymous,
            status: fb.status,
          }
        });
      }

      dbFeedback = await prisma.feedback.findMany({
        where: { branchId },
        orderBy: { createdAt: "desc" },
        include: {
          customer: true,
        },
      });
    }

    const formatted = dbFeedback.map((fb) => ({
      id: fb.id,
      customerName: fb.anonymous ? "Anonymous Guest" : fb.customer?.name || "Karan Malhotra",
      customerEmail: fb.anonymous ? "" : fb.customer?.email || "karan@gmail.com",
      type: fb.type,
      content: fb.content,
      rating: fb.rating,
      status: fb.status,
      createdAt: fb.createdAt.toISOString(),
    }));

    return { success: true as const, data: formatted };
  } catch (error: unknown) {
    console.error("Error in getFeedback:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function updateFeedbackStatus(feedbackId: string, status: "NEW" | "REVIEWED" | "RESOLVED") {
  try {
    const updated = await prisma.feedback.update({
      where: { id: feedbackId },
      data: { status },
    });
    revalidatePath("/dashboard/feedback");
    return { success: true as const, data: updated };
  } catch (error: unknown) {
    console.error("Error in updateFeedbackStatus:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// CUSTOMER LOYALTY ACTIONS
// ============================================================================

export async function getLoyaltyData(branchId: string) {
  try {
    let visits = await prisma.customerVisit.findMany({
      where: { branchId },
      include: {
        customer: {
          include: {
            loyaltyPoints: true,
          },
        },
      },
      orderBy: { visitDate: "desc" },
    });

    // Auto-seed visits and loyalty profiles if empty
    if (visits.length === 0) {
      // Find or create customer users
      const seedCustomers = [
        { name: "Rahul Verma", email: "rahul.verma@example.com", phone: "9876543210", points: 250, tier: "SILVER" as const },
        { name: "Sneha Reddy", email: "sneha.reddy@example.com", phone: "8765432109", points: 650, tier: "GOLD" as const },
        { name: "Amit Patel", email: "amit.patel@example.com", phone: "7654321098", points: 1200, tier: "PLATINUM" as const },
        { name: "Priya Das", email: "priya.das@example.com", phone: "6543210987", points: 50, tier: "BRONZE" as const },
      ];

      for (const sc of seedCustomers) {
        let user = await prisma.user.findUnique({ where: { email: sc.email } });
        if (!user) {
          user = await prisma.user.create({
            data: {
              name: sc.name,
              email: sc.email,
              phone: sc.phone,
              role: "CUSTOMER",
            }
          });
        }

        // Seed loyalty points
        await prisma.loyaltyPoints.upsert({
          where: { customerId: user.id },
          update: {},
          create: {
            customerId: user.id,
            points: sc.points,
            totalEarned: sc.points,
            totalSpent: 0,
            tier: sc.tier,
          }
        });

        // Seed customer visits
        await prisma.customerVisit.create({
          data: {
            customerId: user.id,
            branchId,
            source: "QR_SCAN",
          }
        });
      }

      visits = await prisma.customerVisit.findMany({
        where: { branchId },
        include: {
          customer: {
            include: {
              loyaltyPoints: true,
            },
          },
        },
        orderBy: { visitDate: "desc" },
      });
    }

    interface CustomerLoyaltyProfile {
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

    // Group by customer to get unique profiles
    const customerMap = new Map<string, CustomerLoyaltyProfile>();
    for (const v of visits) {
      if (!v.customerId || !v.customer) continue;
      if (!customerMap.has(v.customerId)) {
        const lp = v.customer.loyaltyPoints[0];
        customerMap.set(v.customerId, {
          id: v.customerId,
          name: v.customer.name,
          email: v.customer.email,
          phone: v.customer.phone || "N/A",
          points: lp?.points ?? 0,
          tier: lp?.tier ?? "BRONZE",
          totalEarned: lp?.totalEarned ?? 0,
          totalSpent: lp?.totalSpent ?? 0,
          visitCount: 0,
          lastVisit: v.visitDate.toISOString(),
        });
      }
      const profile = customerMap.get(v.customerId);
      if (profile) {
        profile.visitCount += 1;
      }
    }

    const customers = Array.from(customerMap.values());

    // Fetch active reward campaigns, seed standard rewards if empty
    let rewards = await prisma.loyaltyReward.findMany({
      where: { active: true },
      orderBy: { pointsCost: "asc" },
    });

    if (rewards.length === 0) {
      const mockRewards = [
        { name: "Free Mango Lassi", description: "Get a free delicious Mango Lassi on your next order", pointsCost: 100 },
        { name: "15% discount coupon", description: "Get a 15% discount on dine-in bills", pointsCost: 250 },
        { name: "Free Main Course Chicken Biryani", description: "Redeem for a delicious Hyderabadi Chicken Biryani", pointsCost: 500 },
      ];

      for (const r of mockRewards) {
        await prisma.loyaltyReward.create({
          data: {
            name: r.name,
            description: r.description,
            pointsCost: r.pointsCost,
            active: true,
          }
        });
      }

      rewards = await prisma.loyaltyReward.findMany({
        where: { active: true },
        orderBy: { pointsCost: "asc" },
      });
    }

    return { success: true as const, data: { customers, rewards } };
  } catch (error: unknown) {
    console.error("Error in getLoyaltyData:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function adjustCustomerPoints(customerId: string, pointsChange: number, tier?: "BRONZE" | "SILVER" | "GOLD" | "PLATINUM") {
  try {
    const existing = await prisma.loyaltyPoints.findUnique({
      where: { customerId },
    });

    let updated;
    if (existing) {
      const newPoints = Math.max(0, existing.points + pointsChange);
      const newEarned = pointsChange > 0 ? existing.totalEarned + pointsChange : existing.totalEarned;
      const newSpent = pointsChange < 0 ? existing.totalSpent + Math.abs(pointsChange) : existing.totalSpent;
      
      // Determine tier automatically based on total earned if not explicitly passed
      let newTier = existing.tier;
      if (!tier) {
        if (newEarned >= 1000) newTier = "PLATINUM" as const;
        else if (newEarned >= 500) newTier = "GOLD" as const;
        else if (newEarned >= 200) newTier = "SILVER" as const;
        else newTier = "BRONZE" as const;
      } else {
        newTier = tier;
      }

      updated = await prisma.loyaltyPoints.update({
        where: { customerId },
        data: {
          points: newPoints,
          totalEarned: newEarned,
          totalSpent: newSpent,
          tier: newTier,
        },
      });
    } else {
      const initialPoints = Math.max(0, pointsChange);
      const newEarned = initialPoints;
      let initialTier: "BRONZE" | "SILVER" | "GOLD" | "PLATINUM" = "BRONZE";
      if (newEarned >= 1000) initialTier = "PLATINUM";
      else if (newEarned >= 500) initialTier = "GOLD";
      else if (newEarned >= 200) initialTier = "SILVER";
      
      updated = await prisma.loyaltyPoints.create({
        data: {
          customerId,
          points: initialPoints,
          totalEarned: newEarned,
          totalSpent: 0,
          tier: tier || initialTier,
        },
      });
    }

    revalidatePath("/dashboard/loyalty");
    return { success: true as const, data: updated };
  } catch (error: unknown) {
    console.error("Error in adjustCustomerPoints:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// STAFF MANAGEMENT ACTIONS
// ============================================================================

export async function getStaffData(branchId: string) {
  try {
    let staff = await prisma.staffAssignment.findMany({
      where: { branchId },
      include: {
        user: true,
      },
      orderBy: { createdAt: "desc" },
    });

    // Auto-seed staff assignments if empty
    if (staff.length === 0) {
      const mockStaff = [
        { name: "Kunal Kapoor", email: "kunal@spicegarden.com", phone: "9988776655", role: "STAFF" as const, permissions: { menuEdit: true, reviewView: true } },
        { name: "Aditi Roy", email: "aditi@spicegarden.com", phone: "8877665544", role: "STAFF" as const, permissions: { menuEdit: false, reviewView: true } },
      ];

      for (const ms of mockStaff) {
        let user = await prisma.user.findUnique({ where: { email: ms.email } });
        if (!user) {
          user = await prisma.user.create({
            data: {
              name: ms.name,
              email: ms.email,
              phone: ms.phone,
              role: ms.role,
            }
          });
        }

        await prisma.staffAssignment.create({
          data: {
            userId: user.id,
            branchId,
            permissions: ms.permissions,
          }
        });
      }

      staff = await prisma.staffAssignment.findMany({
        where: { branchId },
        include: {
          user: true,
        },
        orderBy: { createdAt: "desc" },
      });
    }

    const formatted = staff.map((sa) => ({
      id: sa.id,
      userId: sa.userId,
      name: sa.user.name,
      email: sa.user.email,
      phone: sa.user.phone || "N/A",
      permissions: sa.permissions ? (typeof sa.permissions === "string" ? JSON.parse(sa.permissions) : sa.permissions) : {},
      createdAt: sa.createdAt.toISOString(),
    }));

    return { success: true as const, data: formatted };
  } catch (error: unknown) {
    console.error("Error in getStaffData:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function updateStaffPermissions(assignmentId: string, permissions: Record<string, boolean>) {
  try {
    const updated = await prisma.staffAssignment.update({
      where: { id: assignmentId },
      data: {
        permissions: permissions,
      },
    });
    revalidatePath("/dashboard/staff");
    return { success: true as const, data: updated };
  } catch (error: unknown) {
    console.error("Error in updateStaffPermissions:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// BRANCH MANAGEMENT ACTIONS
// ============================================================================

export async function getBranches(businessId: string) {
  try {
    const branches = await prisma.branch.findMany({
      where: { businessId },
      orderBy: { name: "asc" },
    });
    return { success: true as const, data: branches };
  } catch (error: unknown) {
    console.error("Error in getBranches:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

export async function createBranch(businessId: string, data: { name: string; address?: string; phone?: string }) {
  try {
    const branch = await prisma.branch.create({
      data: {
        businessId,
        name: data.name,
        address: data.address,
        phone: data.phone,
        active: true,
      },
    });
    revalidatePath("/dashboard/branches");
    return { success: true as const, data: branch };
  } catch (error: unknown) {
    console.error("Error in createBranch:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// CUSTOMER ORDER PLACEMENT
// ============================================================================

export async function placeOrder(data: {
  slug: string;
  customerPhone: string;
  customerName?: string;
  tableNumber?: string;
  items: Array<{ menuItemId: string; quantity: number; price: number }>;
  mode?: OrderMode;
  notes?: string;
}) {
  try {
    const business = await prisma.business.findUnique({
      where: { slug: data.slug },
      include: {
        branches: {
          take: 1,
        },
      },
    });

    if (!business || business.branches.length === 0) {
      return { success: false as const, error: "Restaurant branch not found" };
    }

    const branchId = business.branches[0].id;

    // Resolve or find Table if tableNumber is provided
    let tableId: string | null = null;
    if (data.tableNumber) {
      const normalizedNum = parseInt(data.tableNumber.replace(/\D/g, ""), 10);
      if (!isNaN(normalizedNum)) {
        let table = await prisma.table.findFirst({
          where: {
            branchId: branchId,
            number: normalizedNum,
          },
        });
        
        // If table doesn't exist, let's auto-create it so orders don't crash
        if (!table) {
          table = await prisma.table.create({
            data: {
              branchId: branchId,
              name: `Table ${normalizedNum}`,
              number: normalizedNum,
            },
          });
        }
        tableId = table.id;
      }
    }

    // Generate unique order number (e.g., #ORD-12345)
    const orderNumber = `ORD-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1000)}`;

    const subtotal = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.05; // 5% GST
    const total = subtotal + tax;

    const order = await prisma.order.create({
      data: {
        branchId,
        tableId,
        orderNumber,
        mode: data.mode || "DINE_IN",
        status: "PENDING",
        paymentStatus: "PENDING",
        subtotal: subtotal,
        tax: tax,
        total: total,
        customerPhone: data.customerPhone,
        customerName: data.customerName || "Guest",
        notes: data.notes,
        items: {
          create: data.items.map((item) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    });

    revalidatePath("/dashboard/orders");

    return { success: true as const, order };
  } catch (error: unknown) {
    console.error("Error in placeOrder Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// CUSTOMER ORDER TRACKING
// ============================================================================

export async function getOrderStatus(orderNumber: string, customerPhone: string) {
  try {
    if (!orderNumber || !customerPhone) {
      return { success: false as const, error: "Order number and phone are required." };
    }

    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        items: {
          include: {
            menuItem: {
              select: { name: true, imageUrl: true },
            },
          },
        },
        table: {
          select: { name: true, number: true },
        },
        branch: {
          select: {
            name: true,
            business: {
              select: { name: true, slug: true },
            },
          },
        },
      },
    });

    if (!order) {
      return { success: false as const, error: "Order not found." };
    }

    // Verify phone matches for security
    if (order.customerPhone !== customerPhone) {
      return { success: false as const, error: "Phone number does not match this order." };
    }

    return {
      success: true as const,
      data: {
        orderNumber: order.orderNumber,
        status: order.status,
        mode: order.mode,
        customerName: order.customerName,
        table: order.table ? { name: order.table.name, number: order.table.number } : null,
        items: order.items.map((item) => ({
          name: item.menuItem.name,
          quantity: item.quantity,
          price: Number(item.price),
        })),
        subtotal: Number(order.subtotal),
        tax: Number(order.tax),
        total: Number(order.total),
        createdAt: order.createdAt.toISOString(),
        updatedAt: order.updatedAt.toISOString(),
        restaurantName: order.branch.business.name,
        branchName: order.branch.name,
        slug: order.branch.business.slug,
      },
    };
  } catch (error: unknown) {
    console.error("Error in getOrderStatus:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}

// ============================================================================
// CUSTOMER FEEDBACK SUBMISSION
// ============================================================================

export async function submitFeedback(data: {
  slug: string;
  customerName: string;
  customerEmail?: string;
  type: FeedbackType;
  content: string;
  rating?: number;
  anonymous?: boolean;
}) {
  try {
    const business = await prisma.business.findUnique({
      where: { slug: data.slug },
      include: {
        branches: {
          take: 1,
        },
      },
    });

    if (!business || business.branches.length === 0) {
      return { success: false as const, error: "Restaurant branch not found" };
    }

    const branchId = business.branches[0].id;

    let customerId: string | null = null;
    if (!data.anonymous && data.customerEmail) {
      let user = await prisma.user.findUnique({
        where: { email: data.customerEmail },
      });
      if (!user) {
        user = await prisma.user.create({
          data: {
            email: data.customerEmail,
            name: data.customerName || "Guest Customer",
            role: "CUSTOMER",
          },
        });
      }
      customerId = user.id;
    }

    const fb = await prisma.feedback.create({
      data: {
        branchId,
        customerId,
        type: data.type,
        content: data.content,
        rating: data.rating,
        anonymous: data.anonymous || false,
        status: "NEW",
      },
    });

    revalidatePath("/dashboard/feedback");

    return { success: true as const, data: fb };
  } catch (error: unknown) {
    console.error("Error in submitFeedback Server Action:", error);
    return { success: false as const, error: error instanceof Error ? error.message : String(error) };
  }
}



