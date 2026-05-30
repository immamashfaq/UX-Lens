import { Page } from "playwright";
import fs from "fs";
import path from "path";

export interface AccessibilityIssue {
  id: string;
  impact: string;
  description: string;
  helpUrl: string;
  nodesCount: number;
  selector?: string; // CSS selector of the first violation node
  htmlSnippet?: string; // HTML tag snippet of the first violation node
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

/**
 * Runs automated accessibility checks on the active Playwright page object
 * matching WCAG 2.0 and WCAG 2.1 Level A/AA regulations.
 * Fetches bounding box coordinates for each flagged issue.
 * 
 * @param page The active Playwright page instance
 * @returns List of parsed accessibility findings with selectors, snippets, and coordinates
 */
export async function runAccessibilityCheck(page: Page): Promise<AccessibilityIssue[]> {
  console.log(`[axe-core] Launching accessibility audits on active viewport`);

  try {
    // Manually inject axe-core to avoid Next.js/Turbopack bundle-wrapping errors
    const axePath = path.join(process.cwd(), "node_modules", "axe-core", "axe.min.js");
    if (!fs.existsSync(axePath)) {
      throw new Error(`axe-core script not found at expected path: ${axePath}`);
    }
    const axeSource = fs.readFileSync(axePath, "utf8");
    
    // Inject the raw source code of axe-core into the browser page context
    await page.evaluate((source) => {
      const script = document.createElement("script");
      script.textContent = source;
      document.documentElement.appendChild(script);
      script.remove();
    }, axeSource);

    // Run axe.run inside the browser context
    const results = await page.evaluate(() => {
      if (!(window as any).axe) {
        throw new Error("axe-core failed to load in the browser window context.");
      }
      return (window as any).axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
      });
    });

    const violations = await Promise.all(
      results.violations.map(async (violation: any) => {
        const firstNode = violation.nodes[0];
        const selector = firstNode ? firstNode.target.join(" > ") : undefined;
        
        let boundingBox = undefined;
        if (selector) {
          try {
            // Query elements client rectangle relative to top-left of viewport
            const box = await page.evaluate((sel) => {
              const el = document.querySelector(sel);
              if (!el) return null;
              const r = el.getBoundingClientRect();
              return { x: r.x, y: r.y, width: r.width, height: r.height };
            }, selector);
            
            if (box && box.width > 0 && box.height > 0) {
              boundingBox = box;
            }
          } catch (_) {
            // Silently ignore bounding box evaluation errors
          }
        }

        return {
          id: violation.id,
          impact: violation.impact || "moderate",
          description: violation.description,
          helpUrl: violation.helpUrl,
          nodesCount: violation.nodes.length,
          selector,
          htmlSnippet: firstNode ? firstNode.html : undefined,
          boundingBox,
        };
      })
    );

    console.log(`[axe-core] Completed audit. Logged ${violations.length} compliance violations.`);
    return violations;
  } catch (error: any) {
    console.error(`[axe-core Error] Automated check failed. Detail: ${error.message}`);
    return [];
  }
}
