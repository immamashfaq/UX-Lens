"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Flame, Palette, ShieldAlert, FileText, Smartphone } from "lucide-react";

interface RecommendationSectionProps {
  quickFixes: string[];
  design: string[];
  accessibility: string[];
  content: string[];
  mobile: string[];
}

export default function RecommendationCard({
  quickFixes,
  design,
  accessibility,
  content,
  mobile,
}: RecommendationSectionProps) {
  // Setup checked items list to make it interactive
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});

  const toggleComplete = (item: string) => {
    setCompletedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  const categories = [
    {
      key: "quickFixes",
      title: "Quick Fixes",
      icon: <Flame className="w-4 h-4 text-accent-red" />,
      items: quickFixes,
      color: "border-l-accent-red",
    },
    {
      key: "design",
      title: "Design Improvements",
      icon: <Palette className="w-4 h-4 text-accent-gold" />,
      items: design,
      color: "border-l-accent-gold",
    },
    {
      key: "accessibility",
      title: "Accessibility Improvements",
      icon: <ShieldAlert className="w-4 h-4 text-accent-blue" />,
      items: accessibility,
      color: "border-l-accent-blue",
    },
    {
      key: "content",
      title: "Content Improvements",
      icon: <FileText className="w-4 h-4 text-accent-gold" />,
      items: content,
      color: "border-l-accent-gold",
    },
    {
      key: "mobile",
      title: "Mobile UX Improvements",
      icon: <Smartphone className="w-4 h-4 text-accent-green" />,
      items: mobile,
      color: "border-l-accent-green",
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {categories.map((category) => (
        <motion.div
          key={category.key}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className={`border border-border-editorial bg-surface/30 p-6 rounded-sm relative flex flex-col justify-between hover:bg-surface transition-all duration-350 shadow-sm border-l-4 ${category.color}`}
        >
          {/* Header */}
          <div>
            <div className="flex items-center justify-between border-b border-border-editorial pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 border border-border-editorial bg-surface rounded-sm">
                  {category.icon}
                </div>
                <h4 className="font-serif text-sm font-bold text-ink">
                  {category.title}
                </h4>
              </div>
              <span className="text-[9px] font-sans font-bold text-ink-muted uppercase tracking-widest">
                {category.items.length} Items
              </span>
            </div>

            {/* Checklist items */}
            <div className="space-y-3">
              {category.items.map((item, idx) => {
                const isCompleted = !!completedItems[item];
                return (
                  <div
                    key={idx}
                    onClick={() => toggleComplete(item)}
                    className="flex items-start gap-3 cursor-pointer group select-none"
                  >
                    <div
                      className={`w-4 h-4 border border-border-editorial flex items-center justify-center bg-bg rounded-sm mt-0.5 flex-shrink-0 transition-colors ${
                        isCompleted 
                          ? "bg-ink border-ink text-bg" 
                          : "group-hover:border-border-editorial-focus"
                      }`}
                    >
                      {isCompleted && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span
                      className={`font-sans text-xs transition-all ${
                        isCompleted
                          ? "text-ink-muted line-through opacity-60"
                          : "text-ink font-medium hover:text-accent-gold"
                      }`}
                    >
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Progress gauge at bottom of card */}
          <div className="mt-6 pt-3 border-t border-border-editorial/60 flex items-center justify-between text-[9px] uppercase font-sans tracking-widest font-bold text-ink-muted">
            <span>Progress</span>
            <span>
              {category.items.filter((item) => completedItems[item]).length}/
              {category.items.length} Resolved
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
