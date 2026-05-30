import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromSession } from "@/lib/auth";

/**
 * GET /api/history
 * Returns the 8 most recent website audits from SQLite.
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    const userId = user ? user.id : null;

    const records = await prisma.auditRecord.findMany({
      where: {
        userId: userId
      },
      select: {
        id: true,
        url: true,
        createdAt: true,
        uxScore: true,
        accessibility: true,
        conversion: true,
        mobileScore: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 8,
    });

    // Format timestamps for display
    const formattedHistory = records.map((rec) => ({
      id: rec.id,
      url: rec.url,
      scores: {
        ux: rec.uxScore,
        accessibility: rec.accessibility,
        conversion: rec.conversion,
        mobile: rec.mobileScore,
      },
      date: rec.createdAt.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    }));

    return NextResponse.json(formattedHistory, { status: 200 });
  } catch (error: any) {
    console.error("History API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch audit history." },
      { status: 500 }
    );
  }
}
