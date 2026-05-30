"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuditIssue, Severity } from "@/lib/types";
import { ChevronDown, ChevronUp, AlertOctagon, AlertTriangle, Info, Search, Filter, Code } from "lucide-react";

interface IssueTableProps {
  issues: AuditIssue[];
  activeIssueId?: string | null;
  setActiveIssueId?: (id: string | null) => void;
}

export default function IssueTable({
  issues,
  activeIssueId = null,
  setActiveIssueId,
}: IssueTableProps) {
  const [expandedIssueId, setExpandedIssueId] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<Severity | "All">("All");
  const [searchTerm, setSearchTerm] = useState("");

  const toggleExpand = (id: string) => {
    setExpandedIssueId((prev) => (prev === id ? null : id));
  };

  const getSeverityBadgeClass = (severity: Severity) => {
    switch (severity) {
      case "High":
        return "bg-accent-red/10 border-accent-red text-accent-red";
      case "Medium":
        return "bg-accent-gold/10 border-accent-gold text-accent-gold";
      case "Low":
        return "bg-accent-green/10 border-accent-green text-accent-green";
    }
  };

  const getSeverityIcon = (severity: Severity) => {
    switch (severity) {
      case "High":
        return <AlertOctagon className="w-3.5 h-3.5" />;
      case "Medium":
        return <AlertTriangle className="w-3.5 h-3.5" />;
      case "Low":
        return <Info className="w-3.5 h-3.5" />;
    }
  };

  // Filter issues
  const filteredIssues = issues.filter((issue) => {
    const matchesSeverity = severityFilter === "All" || issue.severity === severityFilter;
    const matchesSearch =
      issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.explanation.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSeverity && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Filters Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-border-editorial pb-4" data-html2canvas-ignore="true">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
          <input
            type="text"
            placeholder="Search issues, categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-surface text-ink border border-border-editorial focus:border-border-editorial-focus focus:outline-none rounded-sm font-sans text-xs tracking-wide"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase font-sans tracking-widest font-bold text-ink-muted flex items-center gap-1">
            <Filter className="w-3 h-3" /> Severity Filter:
          </span>
          <div className="flex bg-surface border border-border-editorial p-0.5 rounded-sm">
            {(["All", "High", "Medium", "Low"] as const).map((level) => (
              <button
                key={level}
                onClick={() => setSeverityFilter(level)}
                className={`px-3 py-1 text-[10px] font-sans font-bold uppercase tracking-wider rounded-sm transition-all ${
                  severityFilter === level
                    ? "bg-ink text-bg"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Issues Count Banner */}
      <div className="text-xs font-sans text-ink-muted font-medium flex items-center justify-between">
        <span>
          Showing <span className="text-ink font-bold">{filteredIssues.length}</span> of{" "}
          <span className="text-ink font-bold">{issues.length}</span> documented issues.
        </span>
        <span className="hidden sm:inline text-[9px] uppercase tracking-widest text-ink-muted/50 font-mono">
          Click row to inspect code snippet
        </span>
      </div>

      {/* Desktop Table view */}
      <div className="hidden md:block border border-border-editorial overflow-hidden rounded-sm bg-surface/10">
        <table className="w-full border-collapse text-left font-sans">
          <thead>
            <tr className="bg-surface border-b border-border-editorial text-[10px] uppercase tracking-widest font-bold text-ink-muted">
              <th className="py-4 px-6 w-8" />
              <th className="py-4 px-4">Finding</th>
              <th className="py-4 px-4 w-48">Category</th>
              <th className="py-4 px-4 w-32 text-center">Severity</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {filteredIssues.map((issue) => {
                const isExpanded = expandedIssueId === issue.id;
                return (
                  <React.Fragment key={issue.id}>
                    <motion.tr
                      layoutId={`tr-${issue.id}`}
                      className={`border-b border-border-editorial/60 hover:bg-surface/50 cursor-pointer transition-all duration-150 ${
                        activeIssueId === issue.id 
                          ? "bg-surface-hover border-accent-gold/40 shadow-inner" 
                          : ""
                      }`}
                      onClick={() => toggleExpand(issue.id)}
                      onMouseEnter={() => setActiveIssueId?.(issue.id)}
                      onMouseLeave={() => setActiveIssueId?.(null)}
                    >
                      {/* Expansion Trigger */}
                      <td className="py-4 px-6 text-center text-ink-muted">
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 mx-auto" />
                        ) : (
                          <ChevronDown className="w-4 h-4 mx-auto" />
                        )}
                      </td>
                      
                      {/* Finding Title */}
                      <td className="py-4 px-4">
                        <span className="font-serif text-sm font-bold text-ink block">
                          {issue.title}
                        </span>
                      </td>

                      {/* Category */}
                      <td className="py-4 px-4">
                        <span className="text-xs font-semibold text-ink-muted">
                          {issue.category}
                        </span>
                      </td>

                      {/* Severity */}
                      <td className="py-4 px-4 text-center">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[9px] font-sans font-bold uppercase tracking-wider rounded-sm ${getSeverityBadgeClass(
                            issue.severity
                          )}`}
                        >
                          {getSeverityIcon(issue.severity)}
                          {issue.severity}
                        </span>
                      </td>
                    </motion.tr>

                    {/* Explanatory Dropdown Row */}
                    {isExpanded && (
                      <tr className="bg-surface/30 border-b border-border-editorial/60">
                        <td />
                        <td colSpan={3} className="py-6 pr-6 pl-4">
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                            className="space-y-6 text-sm leading-relaxed"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h6 className="text-[10px] uppercase font-sans tracking-widest font-bold text-accent-gold mb-1">
                                  Findings Explanation
                                </h6>
                                <p className="text-xs text-ink-muted leading-relaxed font-medium">
                                  {issue.explanation}
                                </p>
                              </div>
                              <div>
                                <h6 className="text-[10px] uppercase font-sans tracking-widest font-bold text-accent-green mb-1">
                                  Actionable Recommendation
                                </h6>
                                <p className="text-xs text-ink font-semibold leading-relaxed">
                                  {issue.recommendation}
                                </p>

                                {issue.boundingBox && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      const viewport = document.getElementById("layout-screenshot-viewport");
                                      if (viewport) {
                                        viewport.scrollIntoView({ behavior: "smooth", block: "center" });
                                      }
                                      setActiveIssueId?.(issue.id);
                                    }}
                                    className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 border border-accent-gold text-[10px] font-sans font-bold uppercase tracking-wider text-accent-gold hover:bg-accent-gold hover:text-bg transition-colors rounded-sm focus:outline-none cursor-pointer"
                                  >
                                    <Search className="w-3.5 h-3.5" />
                                    <span>Locate on Screenshot</span>
                                  </button>
                                )}
                              </div>
                            </div>

                            {/* Code Inspector Block (Feature 2: DOM inspector) */}
                            {(issue.selector || issue.htmlSnippet) && (
                              <div className="pt-5 border-t border-border-editorial/50 mt-4 space-y-3">
                                <div className="flex items-center gap-1.5">
                                  <Code className="w-3.5 h-3.5 text-accent-gold" />
                                  <h6 className="text-[10px] uppercase font-sans tracking-widest font-bold text-ink">
                                    DOM Element Code Inspector
                                  </h6>
                                </div>
                                
                                <div className="space-y-3">
                                  {issue.selector && (
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs font-mono">
                                      <span className="text-[8px] font-sans font-bold text-ink-muted uppercase tracking-wider bg-surface border border-border-editorial px-2 py-0.5 rounded-sm flex-shrink-0 w-fit">
                                        CSS Selector
                                      </span>
                                      <span className="text-accent-gold font-bold break-all select-all font-mono">
                                        {issue.selector}
                                      </span>
                                    </div>
                                  )}
                                  {issue.htmlSnippet && (
                                    <div className="flex flex-col gap-1 text-xs font-mono">
                                      <span className="text-[8px] font-sans font-bold text-ink-muted uppercase tracking-wider bg-surface border border-border-editorial px-2 py-0.5 rounded-sm w-fit">
                                        HTML Tag Excerpt
                                      </span>
                                      <pre className="overflow-x-auto p-4 bg-zinc-950 border border-zinc-800 text-zinc-300 rounded-sm text-[11px] leading-relaxed max-w-full font-mono select-all shadow-inner">
                                        <code>{issue.htmlSnippet}</code>
                                      </pre>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </motion.div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>

        {filteredIssues.length === 0 && (
          <div className="text-center py-12 text-sm text-ink-muted font-sans font-medium">
            No issues found matching search criteria.
          </div>
        )}
      </div>

      {/* Mobile Card stack fallback */}
      <div className="md:hidden space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredIssues.map((issue) => {
            const isExpanded = expandedIssueId === issue.id;
            return (
              <motion.div
                layoutId={`card-${issue.id}`}
                key={issue.id}
                className={`border p-5 rounded-sm relative space-y-3 transition-all duration-150 ${
                  activeIssueId === issue.id 
                    ? "border-accent-gold bg-surface-hover/80" 
                    : "border-border-editorial bg-surface/30"
                }`}
                onMouseEnter={() => setActiveIssueId?.(issue.id)}
                onMouseLeave={() => setActiveIssueId?.(null)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[8px] uppercase tracking-widest font-sans font-bold text-ink-muted">
                      {issue.category}
                    </span>
                    <h4 
                      onClick={() => toggleExpand(issue.id)}
                      className="font-serif text-sm font-bold text-ink cursor-pointer hover:text-accent-gold flex items-center gap-1.5"
                    >
                      {issue.title}
                    </h4>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 border text-[8px] font-sans font-bold uppercase tracking-wider rounded-sm flex-shrink-0 ${getSeverityBadgeClass(
                      issue.severity
                    )}`}
                  >
                    {getSeverityIcon(issue.severity)}
                    {issue.severity}
                  </span>
                </div>

                <button
                  onClick={() => toggleExpand(issue.id)}
                  className="text-[10px] font-sans font-bold uppercase tracking-widest text-accent-gold flex items-center gap-1"
                >
                  {isExpanded ? "Hide Details" : "Show Details"}
                  {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>

                {isExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="pt-3 border-t border-border-editorial/65 space-y-4 text-xs leading-relaxed"
                  >
                    <div>
                      <h6 className="text-[9px] uppercase font-sans tracking-widest font-bold text-accent-gold mb-0.5">
                        Findings Explanation
                      </h6>
                      <p className="text-ink-muted font-medium">{issue.explanation}</p>
                    </div>
                    
                    <div>
                      <h6 className="text-[9px] uppercase font-sans tracking-widest font-bold text-accent-green mb-0.5">
                        Actionable Recommendation
                      </h6>
                      <p className="text-ink font-bold">{issue.recommendation}</p>

                      {issue.boundingBox && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            const viewport = document.getElementById("layout-screenshot-viewport");
                            if (viewport) {
                              viewport.scrollIntoView({ behavior: "smooth", block: "center" });
                            }
                            setActiveIssueId?.(issue.id);
                          }}
                          className="mt-3 inline-flex items-center gap-1 px-3 py-1.5 border border-accent-gold text-[9px] font-sans font-bold uppercase tracking-wider text-accent-gold rounded-sm w-fit focus:outline-none cursor-pointer hover:bg-accent-gold hover:text-bg transition-colors"
                        >
                          <Search className="w-3 h-3" />
                          <span>Locate on Screenshot</span>
                        </button>
                      )}
                    </div>

                    {/* Code Inspector Block for mobile cards */}
                    {(issue.selector || issue.htmlSnippet) && (
                      <div className="pt-3 border-t border-border-editorial/60 space-y-2 font-mono">
                        {issue.selector && (
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[7px] uppercase font-sans font-bold text-ink-muted tracking-wider bg-surface border border-border-editorial px-1.5 py-0.5 rounded-sm w-fit">
                              CSS Selector
                            </span>
                            <span className="text-accent-gold font-bold text-[10px] break-all select-all">
                              {issue.selector}
                            </span>
                          </div>
                        )}
                        {issue.htmlSnippet && (
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[7px] uppercase font-sans font-bold text-ink-muted tracking-wider bg-surface border border-border-editorial px-1.5 py-0.5 rounded-sm w-fit">
                              HTML snippet
                            </span>
                            <pre className="overflow-x-auto p-3 bg-zinc-950 border border-zinc-800 text-zinc-300 rounded-sm text-[10px] select-all max-w-full">
                              <code>{issue.htmlSnippet}</code>
                            </pre>
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredIssues.length === 0 && (
          <div className="text-center py-8 text-xs text-ink-muted font-sans font-medium">
            No issues found matching search criteria.
          </div>
        )}
      </div>
    </div>
  );
}
