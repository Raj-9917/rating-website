import { NextResponse } from "next/server";
import { db } from "@/lib/drizzle";
import { count } from "drizzle-orm";
import { users } from "@/lib/drizzle/schema";

export async function GET() {
  try {
    // Verify connection by counting users
    const userCountResult = await db.select({ count: count() }).from(users);
    const userCount = userCountResult[0]?.count ?? 0;
    
    return NextResponse.json({
      status: "success",
      message: "Database connection is healthy and active!",
      data: {
        userCount: userCount,
        timestamp: new Date().toISOString(),
      }
    });
  } catch (error: unknown) {
    return NextResponse.json({
      status: "error",
      message: "Database connection failed",
      error: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}
