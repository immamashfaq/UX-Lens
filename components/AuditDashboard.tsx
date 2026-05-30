"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Download, RefreshCw, Calendar, ExternalLink, Cpu, Loader2, AlertCircle } from "lucide-react";
import ScoreCard from "./ScoreCard";
import IssueTable from "./IssueTable";
import RecommendationCard from "./RecommendationCard";
import ScoreTrendChart from "./ScoreTrendChart";
import SpotlightOverlay from "./SpotlightOverlay";
import { AuditReport } from "@/lib/types";

function DashboardContent() {
  const searchParams = useSearchParams();
  const rawUrl = searchParams ? searchParams.get("url") : "";
  const auditUrl = rawUrl || "https://example.com";
  
  const [report, setReport] = useState<AuditReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [selectedPageIndex, setSelectedPageIndex] = useState(0);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [activeIssueId, setActiveIssueId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchAudit() {
      setIsLoading(true);
      setError(null);
      try {
        const queryUrl = encodeURIComponent(auditUrl);
        const res = await fetch(`/api/audit?url=${queryUrl}`);
        
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || `Server responded with status code: ${res.status}`);
        }

        const data = await res.json();
        
        if (active) {
          setReport(data);
          setSelectedPageIndex(0); // Reset page selector index on new fetch
          setIsLoading(false);
        }
      } catch (err: any) {
        console.error("Fetch Error:", err);
        if (active) {
          setError(err.message || "Failed to connect to the auditing service. Please check your internet connection.");
          setIsLoading(false);
        }
      }
    }

    fetchAudit();

    return () => {
      active = false;
    };
  }, [auditUrl]);

  // Derived state for the currently active page report
  const currentPage = report && report.pages && report.pages.length > 0
    ? report.pages[selectedPageIndex] || report.pages[0]
    : null;

  const handleRecrawl = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const queryUrl = encodeURIComponent(auditUrl);
      const res = await fetch(`/api/audit?url=${queryUrl}&refresh=true`);
      
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status code: ${res.status}`);
      }

      const data = await res.json();
      setReport(data);
      setSelectedPageIndex(0);
      setRefreshTrigger(prev => prev + 1); // increment refreshTrigger to update score trends chart
    } catch (err: any) {
      console.error("Recrawl Error:", err);
      setError(err.message || "Failed to recrawl website.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = async () => {
    if (!report || !currentPage) return;
    setIsExporting(true);

    try {
      // Dynamic import to bypass SSR issues on Next.js window checks
      // @ts-ignore
      const html2pdf = (await import("html2pdf.js")).default;
      
      const element = document.getElementById("audit-report-container");
      if (!element) {
        throw new Error("Target print element '#audit-report-container' not found.");
      }

      const domainName = report.url.replace(/^https?:\/\//i, "").replace(/[^a-zA-Z0-9]/g, "_");
      const pageName = currentPage.name.toLowerCase().replace(/[^a-z0-9]/g, "_");
      const filename = `UXLens-Audit-${domainName}-${pageName}.pdf`;
      
      const options = {
        margin: 10,
        filename,
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: {
          scale: 2, // higher resolution
          useCORS: true,
          letterRendering: true,
          backgroundColor: "#fefcfb", // Warm parchment background
        },
        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait" as const,
        },
      };

      await html2pdf().set(options).from(element).save();
    } catch (err: any) {
      console.error("Export error:", err);
      alert(`Export failed: ${err.message || err}`);
    } finally {
      setIsExporting(false);
    }
  };

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
        <div className="relative flex items-center justify-center">
          <Loader2 className="w-10 h-10 animate-spin text-accent-gold" />
          <div className="absolute inset-0 border border-border-editorial rounded-full animate-ping opacity-15" />
        </div>
        <div className="space-y-2 max-w-sm">
          <h3 className="font-serif text-xl font-bold text-ink">Analyzing Website Assets</h3>
          <p className="font-sans text-xs text-ink-muted leading-relaxed">
            Connecting to <span className="font-bold text-ink">{auditUrl}</span> to crawl DOM nodes, discover sitemap sub-links, and perform parallel page audits...
          </p>
        </div>
      </div>
    );
  }

  // 2. Error State
  if (error || !report || !currentPage) {
    return (
      <div className="max-w-md mx-auto border border-border-editorial bg-surface/50 p-8 sm:p-10 rounded-sm text-center space-y-6 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-accent-red/10 flex items-center justify-center text-accent-red mx-auto border border-accent-red/20">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-ink">Audit Failed</h3>
          <p className="font-sans text-xs text-ink-muted leading-relaxed">
            {error || "An unexpected error occurred during the analysis process."}
          </p>
        </div>
        <div className="flex flex-col gap-2 pt-2">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-5 py-3 border border-ink bg-ink text-bg hover:bg-bg hover:text-ink transition-all duration-300 font-sans text-xs font-bold uppercase tracking-widest rounded-sm focus:outline-none"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Try Another Website</span>
          </Link>
          <button
            onClick={() => {
              window.location.reload();
            }}
            className="px-5 py-2.5 text-xs font-sans font-bold uppercase tracking-widest text-ink-muted hover:text-ink transition-colors"
          >
            Retry Request
          </button>
        </div>
      </div>
    );
  }

  // 3. Normal Report State
  return (
    <div className="space-y-8">
      {/* Top section: Header & Navigation */}
      <div 
        className="border-b border-border-editorial pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        data-html2canvas-ignore="true"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest text-ink-muted">
            <Link 
              href="/" 
              className="hover:text-ink transition-colors flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-accent-gold focus:outline-none"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <span className="text-border-editorial">/</span>
            <span className="text-accent-gold">Audit Record</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-ink">
              UX Audit Report
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans text-ink-muted">
              <span className="flex items-center gap-1.5 font-bold">
                Target Origin: 
                <a 
                  href={report.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-ink hover:text-accent-gold underline inline-flex items-center gap-1 focus-visible:ring-1 focus-visible:ring-accent-gold focus:outline-none"
                >
                  <span className="max-w-[200px] sm:max-w-[300px] md:max-w-[400px] truncate block">
                    {report.url}
                  </span>
                  <ExternalLink className="w-3 h-3 flex-shrink-0" />
                </a>
              </span>
              <span className="hidden sm:inline w-1 h-1 rounded-full bg-border-editorial" />
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {report.createdAt}
              </span>
            </div>
          </div>
        </div>

        {/* Audit Actions */}
        <div className="flex flex-nowrap items-center gap-2.5 justify-start lg:justify-end w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-border-editorial bg-surface text-ink hover:bg-surface-hover hover:border-border-editorial-focus transition-all duration-200 font-sans text-xs font-bold uppercase tracking-widest rounded-sm focus:outline-none disabled:opacity-50 whitespace-nowrap flex-shrink-0"
          >
            {isExporting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-accent-gold" />
                <span>Exporting...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-accent-gold" />
                <span>Export Page PDF</span>
              </>
            )}
          </button>

          <button
            onClick={handleRecrawl}
            disabled={isExporting}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-border-editorial bg-surface text-ink hover:bg-surface-hover hover:border-border-editorial-focus transition-all duration-200 font-sans text-xs font-bold uppercase tracking-widest rounded-sm focus:outline-none disabled:opacity-50 whitespace-nowrap flex-shrink-0"
          >
            <RefreshCw className="w-4 h-4 text-accent-gold" />
            <span>Recrawl Website</span>
          </button>
          
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-ink bg-ink text-bg hover:bg-bg hover:text-ink transition-all duration-300 font-sans text-xs font-bold uppercase tracking-widest rounded-sm focus:outline-none whitespace-nowrap flex-shrink-0"
          >
            <span>Run Another Audit</span>
          </Link>
        </div>
      </div>

      {/* Page Selector Toolbar */}
      <div 
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-border-editorial bg-surface/30 rounded-sm"
        data-html2canvas-ignore="true"
      >
        <div className="flex items-center gap-3">
          <span className="font-serif text-xs font-bold uppercase tracking-widest text-ink-muted">
            Audited Pages:
          </span>
          <div className="relative">
            <select
              value={selectedPageIndex}
              onChange={(e) => setSelectedPageIndex(Number(e.target.value))}
              className="appearance-none font-serif text-xs font-bold uppercase tracking-wider text-ink bg-surface border border-border-editorial hover:border-border-editorial-focus px-4 py-2.5 pr-10 rounded-sm focus:outline-none focus:ring-1 focus:ring-accent-gold cursor-pointer transition-colors"
            >
              {report.pages.map((p, idx) => (
                <option key={idx} value={idx}>
                  {p.name} — {p.url.replace(/^https?:\/\//i, "").substring(0, 45)}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-accent-gold">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
        <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-ink-muted sm:text-right">
          Displaying critique for page {selectedPageIndex + 1} of {report.pages.length}
        </div>
      </div>

      {/* Main Report Container for PDF Printing */}
      <div id="audit-report-container" className="space-y-12 p-1 sm:p-2 bg-bg rounded-sm">
        {/* Print Header (Visible ONLY inside PDF, hidden in Web UI) */}
        <div className="hidden pdf-only border-b border-border-editorial pb-6 mb-8 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-ink">UXLens Audit</h2>
            <p className="font-sans text-xs text-ink-muted">AI-Assisted UX Auditing with an Editorial Eye</p>
          </div>
          <div className="text-right">
            <p className="font-sans text-xs text-ink font-bold">{currentPage.name} — {currentPage.url}</p>
            <p className="font-sans text-[10px] text-ink-muted">Crawl Date: {report.createdAt}</p>
          </div>
        </div>

        {/* Score overview grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ScoreCard
            label="UX Heuristics"
            score={currentPage.scores.ux}
            iconType="ux"
            interpretation="Clear interface structure with minor layout violations."
          />
          <ScoreCard
            label="Accessibility"
            score={currentPage.scores.accessibility}
            iconType="accessibility"
            interpretation="Low color contrast ratio values and missing keyboard focus states."
          />
          <ScoreCard
            label="Conversion clarity"
            score={currentPage.scores.conversion}
            iconType="conversion"
            interpretation="CTA contrast issues and cognitive clutter reduce conversions."
          />
          <ScoreCard
            label="Mobile responsive"
            score={currentPage.scores.mobile}
            iconType="mobile"
            interpretation="Good responsive layout, though spacing is tight on small viewports."
          />
        </div>

        {/* AI Summary Section */}
        <motion.div
          key={`summary-${selectedPageIndex}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="p-8 border border-border-editorial bg-surface/50 rounded-sm relative shadow-sm"
        >
          {/* Decorative elements */}
          <div className="absolute top-4 left-4 text-[9px] font-sans font-bold uppercase tracking-widest text-accent-gold flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" />
            <span>Automated AI Executive Synthesis — {currentPage.name}</span>
          </div>
          <div className="absolute top-4 right-4 text-[9px] font-mono text-ink-muted/30">
            SEC. A // 01
          </div>
          
          <p className="mt-4 font-serif text-lg sm:text-xl font-medium text-ink leading-relaxed italic text-center max-w-4xl mx-auto py-4">
            &ldquo;{currentPage.summary}&rdquo;
          </p>
        </motion.div>

        {/* Historical Score Trends (Feature 4: Continuous monitoring timeline) */}
        <div data-html2canvas-ignore="true" className="page-break-before">
          <ScoreTrendChart url={report.url} refreshTrigger={refreshTrigger} />
        </div>

        {/* Visual Design Review Section (Feature 1: Visual audits) */}
        {(currentPage.screenshotUrl || currentPage.visualCritique) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch page-break-before">
            {/* Screenshot viewport snapshot */}
            {currentPage.screenshotUrl && (
              <div className="lg:col-span-7 flex flex-col justify-between p-6 border border-border-editorial bg-surface/30 rounded-sm relative">
                <div className="text-[9px] uppercase font-sans font-bold tracking-widest text-ink-muted mb-4 flex items-center justify-between">
                  <span>[Fig 01 // Layout Snapshot — {currentPage.name}]</span>
                  <span className="text-accent-gold font-mono">1280 x 800 viewport</span>
                </div>
                
                <div id="layout-screenshot-viewport" className="relative border border-border-editorial overflow-visible bg-surface rounded-sm shadow-sm flex-grow">
                  <SpotlightOverlay
                    screenshotUrl={currentPage.screenshotUrl}
                    issues={currentPage.issues}
                    activeIssueId={activeIssueId}
                    setActiveIssueId={setActiveIssueId}
                  />
                </div>

                <div className="text-[8px] font-mono text-ink-muted/50 uppercase tracking-widest text-right mt-3">
                  Scanned by Playwright Engine
                </div>
              </div>
            )}

            {/* Visual critique analysis feedback */}
            {currentPage.visualCritique && (
              <div className={`p-8 border border-border-editorial bg-surface/30 rounded-sm relative flex flex-col justify-between shadow-sm ${currentPage.screenshotUrl ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
                <div className="absolute top-4 left-4 text-[9px] font-sans font-bold uppercase tracking-widest text-accent-gold flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Visual Aesthetic Critique — {currentPage.name}</span>
                </div>
                <div className="absolute top-4 right-4 text-[9px] font-mono text-ink-muted/30">
                  SEC. B // 02
                </div>

                <div className="mt-6 space-y-4 font-sans text-xs sm:text-sm text-ink leading-relaxed">
                  <p className="font-medium text-ink-muted whitespace-pre-line">
                    {currentPage.visualCritique}
                  </p>
                </div>

                <div className="border-t border-border-editorial/60 pt-4 mt-6 flex items-center justify-between text-[9px] uppercase font-sans tracking-widest font-bold text-ink-muted">
                  <span>Design System grading</span>
                  <span className="text-accent-gold font-bold">Standard Conformance Evaluated</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Issues Table Section */}
        <div className="space-y-6 page-break-before">
          <div className="border-b border-border-editorial pb-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Documented Issues
            </h2>
            <p className="font-sans text-xs sm:text-sm text-ink-muted mt-1">
              Browse and filter the individual findings logged by the heuristics analysis engine on page <strong>{currentPage.name}</strong>.
            </p>
          </div>
          <IssueTable 
            key={`issues-${selectedPageIndex}`} 
            issues={currentPage.issues} 
            activeIssueId={activeIssueId}
            setActiveIssueId={setActiveIssueId}
          />
        </div>

        {/* Recommendations Cards Section */}
        <div className="space-y-6 page-break-before">
          <div className="border-b border-border-editorial pb-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Actionable Recommendations
            </h2>
            <p className="font-sans text-xs sm:text-sm text-ink-muted mt-1">
              Grouped check-off guidelines to structure code modifications and design updates.
            </p>
          </div>
          <RecommendationCard key={`recs-${selectedPageIndex}`} {...currentPage.recommendations} />
        </div>
      </div>

      {/* Bottom Actions Row */}
      <div 
        className="border-t border-border-editorial pt-8 flex items-center justify-between"
        data-html2canvas-ignore="true"
      >
        <Link 
          href="/"
          className="text-xs font-sans font-bold uppercase tracking-widest text-ink-muted hover:text-ink transition-colors flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-accent-gold focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Landing Page</span>
        </Link>
        <span className="text-[10px] font-sans text-ink-muted tracking-widest uppercase font-bold">
          End of Audit Report
        </span>
      </div>
    </div>
  );
}

export default function AuditDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Wrapped in client-side suspense boundary to fetch search parameters safely */}
      <Suspense 
        fallback={
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <Loader2 className="w-10 h-10 animate-spin text-accent-gold" />
            <p className="font-serif text-lg font-bold text-ink">Assembling dashboard reports...</p>
          </div>
        }
      >
        <DashboardContent />
      </Suspense>
    </div>
  );
}
