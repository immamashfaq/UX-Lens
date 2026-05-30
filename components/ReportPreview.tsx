"use client";

import { motion as fm } from "framer-motion";
import { CheckCircle2, AlertTriangle, ShieldCheck, Accessibility, Check } from "lucide-react";

export default function ReportPreview() {
  return (
    <section id="preview" className="py-20 sm:py-28 border-b border-border-editorial bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text details column */}
          <div className="lg:col-span-5 space-y-6 lg:pr-8">
            <span className="text-[10px] uppercase font-sans tracking-widest font-bold text-accent-gold block">
              The Output
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
              Structured reports, ready to act on.
            </h2>
            <p className="font-sans text-sm text-ink-muted leading-relaxed">
              No endless prose or generic feedback. UXLens extracts exact layout points, evaluates WCAG standards, measures hierarchy gaps, and converts them into clear checklists.
            </p>

            <div className="h-px bg-border-editorial w-16" />

            <div className="space-y-3.5">
              {[
                "Categorized findings with concrete reasoning",
                "Color-independent severity tags (High, Medium, Low)",
                "Actionable code and design recommendations",
                "Overall theme and mobile responsiveness grading"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs font-sans text-ink">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full border border-accent-gold/40 flex items-center justify-center text-accent-gold bg-bg">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-medium tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Graphical Mock Audit Dashboard Column */}
          <div className="lg:col-span-7">
            <fm.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="w-full border border-border-editorial bg-bg p-6 sm:p-8 rounded-sm shadow-md relative"
            >
              {/* Art report details */}
              <div className="absolute top-0 right-10 -translate-y-1/2 bg-accent-gold text-bg font-sans text-[8px] uppercase tracking-widest px-2 py-0.5 border border-border-editorial font-bold">
                Live Preview
              </div>

              {/* Grid Header */}
              <div className="flex items-center justify-between border-b border-border-editorial pb-4 mb-6">
                <div>
                  <h4 className="font-serif text-base font-bold text-ink">
                    uxlens-audit-sample.pdf
                  </h4>
                  <p className="text-[10px] font-sans text-ink-muted uppercase tracking-wider font-semibold">
                    Scope: Accessibility & Usability
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-block text-[10px] font-sans font-bold border border-accent-red text-accent-red px-2 py-0.5 rounded-sm uppercase tracking-wide">
                    Score Deficit
                  </span>
                </div>
              </div>

              {/* Mock Dashboard Widgets Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                
                {/* Score Widget */}
                <div className="border border-border-editorial bg-surface/50 p-4 rounded-sm flex items-center gap-4">
                  <div className="relative flex items-center justify-center w-16 h-16">
                    <svg className="w-full h-full transform -rotate-95" viewBox="0 0 36 36">
                      <path
                        className="text-border-editorial"
                        strokeWidth="2.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <fm.path
                        className="text-accent-red"
                        strokeDasharray="66, 100"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute font-serif text-lg font-bold text-ink">66</div>
                  </div>
                  <div>
                    <h5 className="font-serif text-xs font-bold text-ink">Accessibility Score</h5>
                    <p className="text-[10px] text-ink-muted leading-tight mt-1 font-sans">
                      WCAG 2.1 Contrast ratios & structure deficient.
                    </p>
                  </div>
                </div>

                {/* Severity Info Box */}
                <div className="border border-border-editorial bg-surface/50 p-4 rounded-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-serif font-bold text-ink">Audit Quality</span>
                    <span className="text-[9px] uppercase font-sans tracking-wider font-bold text-accent-red">
                      High Impact
                    </span>
                  </div>
                  <div className="text-[11px] text-ink-muted leading-relaxed font-sans mt-2">
                    Secondary texts fail standard contrast checks. Darken background or text elements.
                  </div>
                </div>

              </div>

              {/* Mock Issue Row */}
              <div className="border border-border-editorial bg-surface/40 p-4 rounded-sm mb-6">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-accent-red flex-shrink-0" />
                    <h5 className="font-serif text-xs font-bold text-ink">
                      Low color contrast in secondary copy
                    </h5>
                  </div>
                  <span className="text-[9px] font-sans font-bold bg-accent-red/10 border border-accent-red text-accent-red px-2 py-0.5 rounded-sm uppercase tracking-wide flex-shrink-0">
                    High Severity
                  </span>
                </div>
                <p className="text-[11px] font-sans text-ink-muted leading-relaxed pl-6">
                  Contrast ratio measures at 2.8:1, failing normal accessibility bounds. Make secondary headers darker.
                </p>
              </div>

              {/* Mock Checklist Card */}
              <div className="border border-border-editorial bg-surface/40 p-4 rounded-sm">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border-editorial">
                  <CheckCircle2 className="w-4 h-4 text-accent-green" />
                  <h5 className="font-serif text-xs font-bold text-ink">Accessibility Recommendations</h5>
                </div>
                <div className="space-y-2">
                  {[
                    "Improve text color contrast in secondary body descriptions",
                    "Add detailed aria-label attributes to icon button layouts"
                  ].map((rec, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-[10px] font-sans text-ink-muted">
                      <div className="w-3.5 h-3.5 border border-border-editorial flex items-center justify-center bg-bg rounded-sm mt-0.5 flex-shrink-0">
                        <Check className="w-2.5 h-2.5 text-accent-green" />
                      </div>
                      <span className="leading-tight font-medium">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

            </fm.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
