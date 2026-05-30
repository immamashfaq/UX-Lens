import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserFromSession } from "@/lib/auth";

/**
 * GET /api/audit/history
 * Fetches all past scores (UX, A11y, Conversion, Mobile) recorded for a given URL
 * to populate the score trends line chart.
 */
export async function GET(request: NextRequest) {
  try {
    const user = await getUserFromSession(request);
    const userId = user ? user.id : null;

    const { searchParams } = new URL(request.url);
    const targetUrl = searchParams.get("url");

    if (!targetUrl) {
      return NextResponse.json(
        { error: "Missing required query parameter: 'url'" },
        { status: 400 }
      );
    }

    // Normalize URL and extract root host to query all historic runs
    let normalizedUrl = targetUrl.trim().toLowerCase();
    if (!/^https?:\/\//i.test(normalizedUrl)) {
      normalizedUrl = "https://" + normalizedUrl;
    }
    normalizedUrl = normalizedUrl.replace(/\/+$/, ""); // remove trailing slash
    const domainSearch = normalizedUrl.replace(/^https?:\/\//i, "");

    const records = await prisma.auditRecord.findMany({
      where: {
        url: {
          contains: domainSearch
        },
        userId: userId // Scope timeline query to logged-in user or guest
      },
      select: {
        createdAt: true,
        uxScore: true,
        accessibility: true,
        conversion: true,
        mobileScore: true,
      },
      orderBy: {
        createdAt: "asc"
      }
    });

    const trendData = records.map((rec) => ({
      date: rec.createdAt.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      rawDate: rec.createdAt,
      ux: rec.uxScore,
      accessibility: rec.accessibility,
      conversion: rec.conversion,
      mobile: rec.mobileScore,
    }));

    return NextResponse.json(trendData, { status: 200 });
  } catch (error: any) {
    console.error("Historical Trend API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch historical audit records." },
      { status: 500 }
    );
  }
}
