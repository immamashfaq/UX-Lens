"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AuditIssue, BoundingBox, Severity } from "@/lib/types";
import { AlertOctagon, AlertTriangle, Info, X } from "lucide-react";

interface SpotlightOverlayProps {
  screenshotUrl: string;
  issues: AuditIssue[];
  activeIssueId: string | null;
  setActiveIssueId: (id: string | null) => void;
}

export default function SpotlightOverlay({
  screenshotUrl,
  issues,
  activeIssueId,
  setActiveIssueId,
}: SpotlightOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Find currently active issue
  const activeIssue = issues.find((issue) => issue.id === activeIssueId);
  const activeBox = activeIssue?.boundingBox;

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case "High":
        return "text-accent-red border-accent-red/30 bg-accent-red/5";
      case "Medium":
        return "text-accent-gold border-accent-gold/30 bg-accent-gold/5";
      case "Low":
        return "text-accent-green border-accent-green/30 bg-accent-green/5";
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

  // Virtual width of Playwright scan viewport is 1280x800.
  // We estimate HUD card virtual width is 380px in this space.
  // Half-width is 190px.
  // We clamp X-center between 190 and 1090 to keep HUD card inside image borders.
  let hudLeftPercent = 50;
  let hudTopStyle: React.CSSProperties = {};
  let isHudAbove = false;

  if (activeBox) {
    const boxXCenter = activeBox.x + activeBox.width / 2;
    const clampedX = Math.max(190, Math.min(1090, boxXCenter));
    hudLeftPercent = (clampedX / 1280) * 100;

    // Determine vertical clearance
    isHudAbove = activeBox.y > 250;
    if (isHudAbove) {
      hudTopStyle = {
        bottom: `${100 - (activeBox.y / 800) * 100 + 2}%`,
      };
    } else {
      hudTopStyle = {
        top: `${((activeBox.y + activeBox.height) / 800) * 100 + 2}%`,
      };
    }
  }

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-auto select-none overflow-visible rounded-sm"
    >
      {/* 1. Underlying screenshot image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={screenshotUrl}
        alt="Page layout screenshot audit viewport"
        className="w-full h-auto block select-none pointer-events-none"
        draggable={false}
      />

      {/* 2. SVG Spotlight layer */}
      <svg
        viewBox="0 0 1280 800"
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Dynamic SVG Mask for spotlight cutout */}
          {activeBox && (
            <mask id="spotlight-mask-cutout">
              {/* Entire screen is white (shows mask opacity/dim overlay) */}
              <rect x="0" y="0" width="1280" height="800" fill="white" />
              {/* Active element is black (carves cutout, showing bright image below) */}
              <rect
                x={activeBox.x}
                y={activeBox.y}
                width={activeBox.width}
                height={activeBox.height}
                fill="black"
                rx="4"
              />
            </mask>
          )}
        </defs>

        {/* Dimming overlay applied using the mask */}
        <AnimatePresence>
          {activeBox && (
            <motion.rect
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              x="0"
              y="0"
              width="1280"
              height="800"
              fill="black"
              mask="url(#spotlight-mask-cutout)"
            />
          )}
        </AnimatePresence>

        {/* Highlight border around spotlight element */}
        <AnimatePresence>
          {activeBox && (
            <motion.rect
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              x={activeBox.x - 2}
              y={activeBox.y - 2}
              width={activeBox.width + 4}
              height={activeBox.height + 4}
              fill="none"
              stroke="#d4af37"
              strokeWidth="3.5"
              strokeDasharray="6 3"
              rx="6"
              className="origin-center"
            />
          )}
        </AnimatePresence>
      </svg>

      {/* 3. Radar Pins for all documented issues (HTML relative overlay) */}
      <div className="absolute inset-0 w-full h-full z-20 pointer-events-none">
        {issues.map((issue) => {
          if (!issue.boundingBox) return null;
          
          const box = issue.boundingBox;
          const leftVal = ((box.x + box.width / 2) / 1280) * 100;
          const topVal = ((box.y + box.height / 2) / 800) * 100;
          const isHighlighted = activeIssueId === issue.id;

          return (
            <div
              key={issue.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer pointer-events-auto group/pin"
              style={{ left: `${leftVal}%`, top: `${topVal}%` }}
              onMouseEnter={() => setActiveIssueId(issue.id)}
              onMouseLeave={() => setActiveIssueId(null)}
            >
              <div className="relative flex items-center justify-center w-8 h-8">
                {/* Outer pulsing ring */}
                <span className={`absolute inline-flex h-7 w-7 rounded-full transition-all duration-300 ${
                  isHighlighted 
                    ? "bg-accent-gold/60 scale-125 animate-ping" 
                    : "bg-accent-gold/25 group-hover/pin:bg-accent-gold/45 group-hover/pin:scale-110 animate-pulse"
                }`} />

                {/* Outer border ring */}
                <span className={`absolute inline-flex h-5 w-5 rounded-full border transition-all duration-300 ${
                  isHighlighted 
                    ? "border-accent-gold scale-110 bg-accent-gold/10" 
                    : "border-accent-gold/50 group-hover/pin:border-accent-gold"
                }`} />

                {/* Central active core point */}
                <span className={`relative inline-flex rounded-full h-3 w-3 shadow-md border border-white transition-all duration-300 ${
                  isHighlighted 
                    ? "bg-accent-gold scale-125" 
                    : "bg-ink-muted group-hover/pin:bg-accent-gold"
                }`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Cinematic Floating Glassmorphic HUD Card */}
      <AnimatePresence>
        {activeIssue && activeBox && (
          <motion.div
            initial={{ opacity: 0, y: isHudAbove ? 10 : -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isHudAbove ? 5 : -5, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute z-30 w-80 sm:w-[380px] shadow-2xl bg-surface/95 backdrop-blur-md border border-border-editorial-focus rounded-sm p-6 pointer-events-auto flex flex-col gap-4 text-left font-sans"
            style={{
              left: `${hudLeftPercent}%`,
              transform: "translateX(-50%)",
              ...hudTopStyle,
            }}
          >
            {/* Header: Category & Severity Badge */}
            <div className="flex items-center justify-between border-b border-border-editorial/60 pb-2.5">
              <span className="text-xs uppercase tracking-widest font-sans font-bold text-ink-muted">
                {activeIssue.category}
              </span>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[10px] font-sans font-bold uppercase tracking-wider rounded-sm ${getSeverityColor(activeIssue.severity)}`}>
                  {getSeverityIcon(activeIssue.severity)}
                  {activeIssue.severity}
                </span>
                <button 
                  onClick={() => setActiveIssueId(null)}
                  className="text-ink-muted hover:text-ink transition-colors p-1 border border-transparent hover:border-border-editorial rounded-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content: Title & Summary */}
            <div className="space-y-2">
              <h4 className="font-serif text-base sm:text-lg font-bold text-ink leading-snug">
                {activeIssue.title}
              </h4>
              <p className="text-xs sm:text-sm text-ink-muted leading-relaxed font-medium">
                {activeIssue.explanation}
              </p>
            </div>

            {/* Footer: Recommendation */}
            <div className="bg-surface-hover/80 border border-border-editorial/60 p-3.5 rounded-sm">
              <span className="text-[10px] uppercase tracking-widest font-sans font-bold text-accent-gold block mb-1">
                Recommendation:
              </span>
              <p className="text-xs sm:text-sm text-ink leading-relaxed font-semibold">
                {activeIssue.recommendation}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
