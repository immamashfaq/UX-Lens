"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Accessibility, TrendingUp, Smartphone, LucideIcon } from "lucide-react";

interface ScoreCardProps {
  label: string;
  score: number;
  iconType: "ux" | "accessibility" | "conversion" | "mobile";
  interpretation: string;
}

const icons: Record<ScoreCardProps["iconType"], LucideIcon> = {
  ux: ShieldAlert,
  accessibility: Accessibility,
  conversion: TrendingUp,
  mobile: Smartphone,
};

export default function ScoreCard({ label, score, iconType, interpretation }: ScoreCardProps) {
  const Icon = icons[iconType];

  // Scoring ranges coloring
  const getScoreColorClass = (val: number) => {
    if (val >= 80) return "text-accent-green";
    if (val >= 70) return "text-accent-gold";
    return "text-accent-red";
  };

  const getScoreBgClass = (val: number) => {
    if (val >= 80) return "bg-accent-green/5";
    if (val >= 70) return "bg-accent-gold/5";
    return "bg-accent-red/5";
  };

  const colorClass = getScoreColorClass(score);
  const bgClass = getScoreBgClass(score);

  // SVG parameters
  const radius = 24;
  const strokeWidth = 3;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      className="p-6 border border-border-editorial bg-surface/40 hover:bg-surface rounded-sm relative flex flex-col justify-between h-full group transition-all duration-300 shadow-sm"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        {/* Metric Label */}
        <div className="space-y-1">
          <span className="text-[9px] uppercase font-sans tracking-widest font-bold text-ink-muted">
            Audit Parameter
          </span>
          <h3 className="font-serif text-lg font-bold text-ink group-hover:text-accent-gold transition-colors duration-200">
            {label}
          </h3>
        </div>

        {/* Diagnostic Icon */}
        <div className={`p-2 border border-border-editorial rounded-sm text-ink-muted bg-surface group-hover:text-bg group-hover:bg-ink group-hover:border-ink transition-all duration-300`}>
          <Icon className="w-4 h-4" />
        </div>
      </div>

      <div className="flex items-center gap-6 mt-2">
        {/* Radial Progress Gauge */}
        <div className="relative flex items-center justify-center w-16 h-16 flex-shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 60 60">
            {/* Background circle */}
            <circle
              className="text-border-editorial/45"
              strokeWidth={strokeWidth}
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx="30"
              cy="30"
            />
            {/* Active circle with animate stroke */}
            <motion.circle
              className={colorClass}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
              r={radius}
              cx="30"
              cy="30"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: strokeDashoffset }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center font-serif text-lg font-bold text-ink">
            {score}
          </div>
        </div>

        {/* Interpretation Details */}
        <div className="space-y-1">
          <span className="text-[9px] uppercase font-sans tracking-widest font-bold text-ink-muted/70">
            Audit Reading
          </span>
          <p className="font-sans text-xs text-ink leading-tight font-medium">
            {interpretation}
          </p>
        </div>
      </div>

      {/* Decorative corner tag details */}
      <span className="absolute bottom-2 right-3 text-[8px] font-mono text-ink-muted/30 uppercase tracking-widest pointer-events-none">
        Param {score}/100
      </span>
    </motion.div>
  );
}
