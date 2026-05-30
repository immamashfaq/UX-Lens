"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Eye, Compass, TrendingUp } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}

export function FeatureCard({ icon, title, description, index }: FeatureCardProps) {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: index * 0.1,
      },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="p-8 border border-border-editorial bg-surface/40 hover:bg-surface transition-all duration-300 rounded-sm group relative"
    >
      {/* Editorial aesthetic line detail */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-border-editorial scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
      
      {/* Icon Frame */}
      <div className="w-12 h-12 flex items-center justify-center border border-border-editorial rounded-sm text-accent-gold bg-surface mb-6 group-hover:bg-ink group-hover:text-bg group-hover:border-ink transition-all duration-350">
        {icon}
      </div>

      {/* Heading */}
      <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink mb-3 group-hover:text-accent-gold transition-colors duration-250">
        {title}
      </h3>

      {/* Description */}
      <p className="font-sans text-sm text-ink-muted leading-relaxed">
        {description}
      </p>

      {/* Index card number in bottom right */}
      <span className="absolute bottom-4 right-6 text-[10px] uppercase font-sans tracking-widest font-bold text-ink-muted/30 group-hover:text-accent-gold/40 transition-colors">
        [0{index + 1}]
      </span>
    </motion.div>
  );
}

export default function FeatureSection() {
  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "UX Heuristic Review",
      description: "Evaluation against Nielsen's 10 usability heuristics, analyzing consistency, system status visibility, error prevention, and user control.",
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Accessibility Insights",
      description: "Inspection of color contrast metrics, readable typography, structural landmarks, and keyboard focus states to align with WCAG guidelines.",
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "Visual Hierarchy Analysis",
      description: "Assessment of spatial layouts, heading cascades, relative item spacing, and visual scan-paths to identify key focal points.",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Conversion Clarity",
      description: "Analysis of Call-to-Actions (CTAs), landing conversion flows, distracting clutter, and overall user friction along core action paths.",
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-28 border-b border-border-editorial bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 md:flex md:items-end md:justify-between border-b border-border-editorial pb-6">
          <div className="space-y-3">
            <span className="text-[10px] uppercase font-sans tracking-widest font-bold text-accent-gold">
              Core Capabilities
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink">
              Structured Audit Modules
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-sm font-sans text-sm text-ink-muted">
            Our multi-dimensional scanning pipeline tests key factors affecting modern usability, clarity, and conversions.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
