"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";
import FeatureSection from "@/components/FeatureCard";
import ReportPreview from "@/components/ReportPreview";
import { SearchCode, Eye, Cpu, FileSpreadsheet, ArrowRight, History, ExternalLink } from "lucide-react";

interface HistoryItem {
  id: string;
  url: string;
  scores: {
    ux: number;
    accessibility: number;
    conversion: number;
    mobile: number;
  };
  date: string;
}

export default function Home() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await fetch("/api/history");
        if (res.ok) {
          const data = await res.json();
          setHistory(data);
        }
      } catch (err) {
        console.error("Failed to fetch history:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchHistory();
  }, []);

  const methodSteps = [
    {
      icon: <SearchCode className="w-5 h-5" />,
      step: "01",
      title: "Automated DOM Scan",
      desc: "Connects to target addresses to capture layouts, analyze raw DOM hierarchies, and check tag distributions.",
    },
    {
      icon: <Eye className="w-5 h-5" />,
      step: "02",
      title: "Accessibility Check",
      desc: "Performs full color-contrast ratio audits and ARIA tag verifications matching WCAG guidelines.",
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      step: "03",
      title: "AI Interpretation",
      desc: "Feeds DOM and visual scan data into LLM evaluation models to highlight design issues and hierarchy gaps.",
    },
    {
      icon: <FileSpreadsheet className="w-5 h-5" />,
      step: "04",
      title: "Structured Audit Report",
      desc: "Assembles finding categories, severity levels, and actionable fixes into a developer-ready workbench.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* 1. Hero section & URL Audit Form */}
      <Hero />

      {/* 2. Recent Audits History Section (displays if database records exist) */}
      <AnimatePresence>
        {!isLoading && history.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="py-12 border-b border-border-editorial bg-surface/10"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 mb-8 pb-3 border-b border-border-editorial">
                <History className="w-4 h-4 text-accent-gold" />
                <h3 className="font-serif text-lg font-bold text-ink">
                  Recent Audits Log
                </h3>
                <span className="text-[9px] uppercase font-sans tracking-widest font-bold text-ink-muted/65 ml-auto">
                  SQLite Cache ({history.length} records)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {history.map((item) => (
                  <Link
                    key={item.id}
                    href={`/audit?url=${encodeURIComponent(item.url)}`}
                    className="p-5 border border-border-editorial bg-surface/30 hover:bg-surface transition-all duration-200 rounded-sm block group hover:y-[-2px] relative shadow-sm"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <span className="text-[10px] text-ink-muted font-bold font-mono">
                          {item.date}
                        </span>
                        <ExternalLink className="w-3 h-3 text-ink-muted group-hover:text-accent-gold transition-colors" />
                      </div>
                      
                      <h4 className="font-serif text-sm font-bold text-ink truncate group-hover:text-accent-gold transition-colors">
                        {item.url.replace(/^https?:\/\//i, "")}
                      </h4>

                      {/* Score metrics row */}
                      <div className="pt-2 border-t border-border-editorial/60 flex items-center justify-between text-[10px] font-sans font-bold uppercase tracking-wider text-ink-muted">
                        <div className="flex flex-col">
                          <span>UX</span>
                          <span className="text-ink text-xs">{item.scores.ux}</span>
                        </div>
                        <div className="flex flex-col">
                          <span>A11y</span>
                          <span className="text-ink text-xs">{item.scores.accessibility}</span>
                        </div>
                        <div className="flex flex-col">
                          <span>Conv</span>
                          <span className="text-ink text-xs">{item.scores.conversion}</span>
                        </div>
                        <div className="flex flex-col">
                          <span>Mob</span>
                          <span className="text-ink text-xs">{item.scores.mobile}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* 3. Feature grid section */}
      <FeatureSection />

      {/* 4. Interactive Report Preview dashboard preview */}
      <ReportPreview />

      {/* 5. Method section (Future analysis pipeline) */}
      <section id="method" className="py-20 sm:py-28 bg-bg border-b border-border-editorial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="mb-16 md:flex md:items-end md:justify-between border-b border-border-editorial pb-6">
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-sans tracking-widest font-bold text-accent-gold">
                Process Flow
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
                Auditing Methodology
              </h2>
            </div>
            <p className="mt-4 md:mt-0 max-w-sm font-sans text-sm text-ink-muted">
              How the upcoming UXLens pipeline will perform automated layout scans and structural design checks.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {methodSteps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="border border-border-editorial bg-surface/30 p-6 rounded-sm hover:bg-surface transition-all duration-300 relative group"
              >
                {/* Vintage bookmark index */}
                <span className="absolute -top-3 left-6 bg-accent-gold text-bg text-[9px] uppercase tracking-widest px-2 py-0.5 border border-border-editorial font-bold font-mono">
                  Step {step.step}
                </span>

                <div className="w-10 h-10 border border-border-editorial text-ink-muted bg-surface rounded-sm flex items-center justify-center mb-6 mt-2 group-hover:text-accent-gold group-hover:border-accent-gold transition-colors">
                  {step.icon}
                </div>

                <h4 className="font-serif text-lg font-bold text-ink mb-3 group-hover:text-accent-gold transition-colors">
                  {step.title}
                </h4>

                <p className="font-sans text-xs sm:text-sm text-ink-muted leading-relaxed">
                  {step.desc}
                </p>

                {/* Grid Connection Arrow indicators for desktop */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-10 text-border-editorial">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}
