import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Verify connection by counting users
    const count = await prisma.user.count();
    
    return NextResponse.json({
      status: "success",
      message: "Prisma database connection is healthy and active!",
      data: {
        userCount: count,
        timestamp: new Date().toISOString(),
      }
    });
  } catch (error: unknown) {
    return NextResponse.json({
      status: "error",
      message: "Prisma database connection failed",
      error: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}
