"use client";

import { motion } from "framer-motion";
import UrlAuditForm from "./UrlAuditForm";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border-editorial py-16 sm:py-24 lg:py-32">
      {/* Editorial Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-border-editorial/20 hidden md:block" />
        <div className="absolute right-1/4 top-0 bottom-0 w-px bg-border-editorial/20 hidden md:block" />
        <div className="absolute left-0 right-0 top-1/3 h-px bg-border-editorial/20 hidden md:block" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Issue Badge / Numbering indicator (Vintage index cards style) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-3 py-1 border border-border-editorial bg-surface/50 text-[11px] font-sans tracking-widest uppercase text-ink-muted rounded-sm"
          >
            <span className="font-bold text-accent-gold">Vol. I — Issue 01</span>
            <span className="w-1.5 h-1.5 rounded-full bg-border-editorial" />
            <span>Digital Heuristics</span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-ink leading-[1.05]"
            >
              AI-powered UX audits <br />
              <span className="italic text-accent-gold font-normal">with an editorial eye.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl mx-auto font-sans text-base sm:text-lg text-ink-muted tracking-wide"
            >
              Enter a website URL and receive a structured UX audit covering usability, 
              accessibility, visual hierarchy, content clarity, and conversion friction.
            </motion.p>
          </div>

          {/* Decorative Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-24 h-px bg-border-editorial mx-auto"
          />

          {/* URL Form Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-lg mx-auto p-6 sm:p-8 bg-surface border border-border-editorial rounded-sm shadow-sm relative"
          >
            {/* Viewfinder brackets */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-border-editorial/60" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-border-editorial/60" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-border-editorial/60" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-border-editorial/60" />

            <UrlAuditForm />
          </motion.div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-[11px] uppercase font-sans font-bold tracking-widest text-ink-muted/80"
          >
            Built for designers, developers, founders, and students.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
