import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { analyzeWebsite } from "@/lib/analyzeWebsite";
import { generateUxReport } from "@/lib/generateUxReport";
import { PageReport } from "@/lib/types";

/**
 * Helper to extract a human-readable page name from its sub-link path.
 */
function getPageNameFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname.replace(/\/+$/, "");
    if (!pathname || pathname === "/") return "Home";
    
    const parts = pathname.split("/").filter(Boolean);
    return parts
      .map(p => p.charAt(0).toUpperCase() + p.slice(1))
      .join(" - ");
  } catch (_) {
    return "Page";
  }
}

/**
 * GET /api/cron
 * Simulated weekly cron trigger. Locates unique audited domains in the database
 * and executes a fresh audit for them in the background.
 */
export async function GET(request: NextRequest) {
  try {
    // 1. Fetch unique URLs that exist in our database audit history
    const uniqueRecords = await prisma.auditRecord.findMany({
      select: {
        url: true,
      },
      distinct: ["url"],
    });

    const urls = uniqueRecords.map(r => r.url);
    console.log(`[Cron Monitor] Discovered ${urls.length} unique websites to recrawl.`);

    if (urls.length === 0) {
      return NextResponse.json(
        { message: "No websites found in audit logs. Idle monitoring active." },
        { status: 200 }
      );
    }

    // Limit to the first 2 unique websites to avoid browser request overflow in manual test triggers
    const targets = urls.slice(0, 2);
    const auditResults = [];

    // Crawl each website sequentially to prevent CPU spike on headless browser loads
    for (const url of targets) {
      console.log(`[Cron Monitor] Recrawling: ${url}`);
      try {
        const scans = await analyzeWebsite(url);
        
        const pages: PageReport[] = await Promise.all(
          scans.map(async (scan, idx) => {
            const pageReport = await generateUxReport(scan);
            return {
              name: idx === 0 ? "Home" : getPageNameFromUrl(scan.url),
              url: scan.url,
              scores: pageReport.scores,
              summary: pageReport.summary,
              issues: pageReport.issues,
              recommendations: pageReport.recommendations,
              screenshotUrl: pageReport.screenshotUrl || undefined,
              visualCritique: pageReport.visualCritique || undefined,
            };
          })
        );

        const homepage = pages[0];
        const newRecord = await prisma.auditRecord.create({
          data: {
            url: homepage.url,
            uxScore: homepage.scores.ux,
            accessibility: homepage.scores.accessibility,
            conversion: homepage.scores.conversion,
            mobileScore: homepage.scores.mobile,
            summary: homepage.summary,
            issuesJson: JSON.stringify(homepage.issues),
            fixesJson: JSON.stringify(homepage.recommendations),
            screenshotUrl: homepage.screenshotUrl || null,
            visualCritique: homepage.visualCritique || null,
            pagesJson: JSON.stringify(pages),
          }
        });

        auditResults.push({ url, recordId: newRecord.id, status: "Successful" });
      } catch (err: any) {
        console.error(`[Cron Monitor] Failed recrawl of ${url}:`, err);
        auditResults.push({ url, status: "Failed", error: err.message });
      }
    }

    return NextResponse.json({
      message: "Scheduled cron audits complete.",
      processedCount: targets.length,
      results: auditResults
    }, { status: 200 });

  } catch (error: any) {
    console.error("Cron API Error:", error);
    return NextResponse.json(
      { error: "Failed to run cron monitoring routine." },
      { status: 500 }
    );
  }
}
