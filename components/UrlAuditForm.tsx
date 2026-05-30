"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Globe, Loader2, AlertCircle } from "lucide-react";

export default function UrlAuditForm() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const router = useRouter();

  const loadingMessages = [
    "Establishing sandbox connection...",
    "Scanning document object model (DOM)...",
    "Running layout heuristic engine...",
    "Compiling structured UX audit report...",
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < loadingMessages.length - 1 ? prev + 1 : prev));
      }, 350);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const validateUrl = (value: string) => {
    if (!value) {
      return "Please enter a website URL.";
    }
    
    // Simple regex to check if it looks like a URL/domain name
    const urlPattern = /^(https?:\/\/)?([\w\-]+\.)+[\w\-]+(\/[\w\-./?%&=]*)?$/i;
    if (!urlPattern.test(value)) {
      return "Please enter a valid URL (e.g., https://example.com).";
    }
    
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateUrl(url);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsLoading(true);

    // Save url in localStorage
    localStorage.setItem("uxlens_last_url", url);

    // Mock API analysis delay of 1.5 seconds
    setTimeout(() => {
      setIsLoading(false);
      const queryUrl = encodeURIComponent(url);
      router.push(`/audit?url=${queryUrl}`);
    }, 1500);
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label 
            htmlFor="website-url" 
            className="block text-xs uppercase font-sans font-bold tracking-widest text-ink mb-2"
          >
            Website URL for Audit
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-muted">
              <Globe className="w-5 h-5" />
            </div>
            <input
              id="website-url"
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              disabled={isLoading}
              className={`w-full pl-10 pr-4 py-3.5 bg-surface text-ink border rounded-sm font-sans text-sm tracking-wide focus:outline-none transition-all duration-200 ${
                error 
                  ? "border-accent-red focus:border-accent-red focus:ring-1 focus:ring-accent-red" 
                  : "border-border-editorial focus:border-border-editorial-focus"
              }`}
            />
          </div>
          
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="mt-2 text-xs font-medium text-accent-red flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                {error}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full relative flex items-center justify-center gap-2 px-6 py-4 border border-ink bg-ink text-bg hover:bg-bg hover:text-ink hover:border-ink transition-all duration-300 font-sans text-xs sm:text-sm font-bold uppercase tracking-widest rounded-sm focus:outline-none disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-accent-gold" />
              <span>Analyzing website...</span>
            </>
          ) : (
            <>
              <span>Analyze Website</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </form>

      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg/95 backdrop-blur-sm p-4 text-center"
          >
            <div className="max-w-md w-full border border-border-editorial bg-surface p-8 sm:p-12 text-center rounded-sm shadow-sm relative">
              {/* Corner brackets simulating editorial viewfinders */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-border-editorial" />
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-border-editorial" />
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-border-editorial" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-border-editorial" />

              <Loader2 className="w-10 h-10 animate-spin text-accent-gold mx-auto mb-6" />
              
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink tracking-tight mb-2">
                Preparing Audit
              </h3>
              
              <div className="h-6 overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={loadingStep}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs uppercase font-sans tracking-wider text-accent-gold font-bold"
                  >
                    {loadingMessages[loadingStep]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="w-full bg-border-editorial/45 h-[2px] mt-8 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                  className="bg-accent-gold h-full"
                />
              </div>
              
              <p className="text-[10px] text-ink-muted uppercase tracking-widest mt-4 font-semibold">
                UXLens Auditing Engine v1.0.0
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
