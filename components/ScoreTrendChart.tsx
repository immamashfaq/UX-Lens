"use client";

import React, { useEffect, useState } from "react";
import { Activity, RefreshCw, AlertCircle } from "lucide-react";

interface TrendPoint {
  date: string;
  rawDate: string;
  ux: number;
  accessibility: number;
  conversion: number;
  mobile: number;
}

export default function ScoreTrendChart({ url, refreshTrigger }: { url: string; refreshTrigger: number }) {
  const [data, setData] = useState<TrendPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Toggle visible metrics
  const [visibleMetrics, setVisibleMetrics] = useState({
    ux: true,
    accessibility: true,
    conversion: true,
    mobile: true,
  });

  const [hoveredPoint, setHoveredPoint] = useState<{
    point: TrendPoint;
    x: number;
    y: number;
    index: number;
  } | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchHistory() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`/api/audit/history?url=${encodeURIComponent(url)}`);
        
        if (!res.ok) {
          throw new Error("Failed to fetch historical audit data.");
        }
        
        const json = await res.json();
        if (active) {
          setData(json);
        }
      } catch (err: any) {
        console.error("Historical score load error:", err);
        if (active) {
          setError(err.message || "Failed to load audit timeline trends.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (url) {
      fetchHistory();
    }

    return () => {
      active = false;
    };
  }, [url, refreshTrigger]);

  if (loading) {
    return (
      <div className="border border-border-editorial bg-surface/30 p-8 rounded-sm h-[260px] flex flex-col items-center justify-center space-y-3">
        <RefreshCw className="w-8 h-8 animate-spin text-accent-gold" />
        <span className="font-serif text-xs font-bold text-ink-muted uppercase tracking-widest">
          Assembling historical score timeline...
        </span>
      </div>
    );
  }

  if (error || data.length === 0) {
    return null; // Silently omit chart section if fetch fails or database is empty
  }

  // Graph Layout Calculations
  const width = 800;
  const height = 260;
  const paddingX = 60;
  const paddingY = 40;
  const maxPoints = data.length;

  const getCoordinates = (metric: "ux" | "accessibility" | "conversion" | "mobile") => {
    return data.map((d, i) => {
      const x = maxPoints > 1 
        ? paddingX + (i * (width - 2 * paddingX)) / (maxPoints - 1)
        : width / 2;
      
      const score = d[metric];
      // Map score from [10, 100] scale to SVG Y-coordinates [paddingY, height - paddingY]
      const y = height - paddingY - ((score - 10) / 90) * (height - 2 * paddingY);
      return { x, y, score, d, index: i };
    });
  };

  const getLinePath = (coords: { x: number; y: number }[]) => {
    if (coords.length < 2) return "";
    return `M ${coords[0].x} ${coords[0].y} ` + coords.slice(1).map(c => `L ${c.x} ${c.y}`).join(" ");
  };

  const metricsInfo = [
    { key: "ux" as const, label: "UX Heuristics", stroke: "#b45309" },
    { key: "accessibility" as const, label: "Accessibility", stroke: "#15803d" },
    { key: "conversion" as const, label: "Conversion", stroke: "#b91c1c" },
    { key: "mobile" as const, label: "Mobile UX", stroke: "#1d4ed8" },
  ];

  return (
    <div className="border border-border-editorial bg-surface/30 p-6 sm:p-8 rounded-sm shadow-sm space-y-6 relative">
      {/* Decorative details */}
      <div className="absolute top-4 left-4 text-[9px] font-sans font-bold uppercase tracking-widest text-accent-gold flex items-center gap-1.5">
        <Activity className="w-3.5 h-3.5" />
        <span>Performance Monitoring Log</span>
      </div>
      <div className="absolute top-4 right-4 text-[9px] font-mono text-ink-muted/30">
        SEC. C // 03
      </div>

      <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-ink">Historical Audit Trends</h3>
          <p className="font-sans text-xs text-ink-muted leading-relaxed">
            Historical audit logs showing performance scores charted over time across repeated crawls.
          </p>
        </div>

        {/* Metric checkboxes legend */}
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {metricsInfo.map(m => (
            <label 
              key={m.key} 
              className="flex items-center gap-2 cursor-pointer select-none text-[11px] font-sans font-bold uppercase tracking-wider text-ink-muted hover:text-ink transition-colors"
            >
              <input
                type="checkbox"
                checked={visibleMetrics[m.key]}
                onChange={() => setVisibleMetrics(prev => ({ ...prev, [m.key]: !prev[m.key] }))}
                className="rounded-sm border-border-editorial text-accent-gold focus:ring-accent-gold cursor-pointer"
              />
              <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: m.stroke }} />
              <span>{m.key}</span>
            </label>
          ))}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full min-w-[650px] h-auto font-serif text-[10px] text-ink-muted">
          {/* Y Axis Guide Lines */}
          {[10, 25, 40, 55, 70, 85, 100].map(val => {
            const y = height - paddingY - ((val - 10) / 90) * (height - 2 * paddingY);
            return (
              <g key={val} className="opacity-40">
                <line
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth="0.5"
                  strokeDasharray="4 4"
                />
                <text x={paddingX - 10} y={y + 3.5} textAnchor="end" className="fill-ink-muted font-bold font-mono">
                  {val}
                </text>
              </g>
            );
          })}

          {/* Grid Borders */}
          <line
            x1={paddingX}
            y1={paddingY}
            x2={paddingX}
            y2={height - paddingY}
            stroke="var(--border)"
            strokeWidth="1"
          />
          <line
            x1={paddingX}
            y1={height - paddingY}
            x2={width - paddingX}
            y2={height - paddingY}
            stroke="var(--border)"
            strokeWidth="1"
          />

          {/* X Axis ticks & date labels */}
          {data.map((d, i) => {
            const x = maxPoints > 1 
              ? paddingX + (i * (width - 2 * paddingX)) / (maxPoints - 1)
              : width / 2;
            
            // Only render visual label for start, middle, and end indexes to prevent overlapping
            const shouldRenderLabel = maxPoints <= 5 || i === 0 || i === maxPoints - 1 || (maxPoints > 5 && i === Math.floor(maxPoints / 2));

            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={height - paddingY}
                  x2={x}
                  y2={height - paddingY + 4}
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                {shouldRenderLabel && (
                  <text
                    x={x}
                    y={height - paddingY + 16}
                    textAnchor="middle"
                    className="fill-ink-muted font-sans font-semibold text-[8px] uppercase tracking-wider"
                  >
                    {d.date.split(",")[0]}
                  </text>
                )}
              </g>
            );
          })}

          {/* Plotted score lines and dots */}
          {metricsInfo.map(metric => {
            if (!visibleMetrics[metric.key]) return null;
            const coords = getCoordinates(metric.key);
            const pathD = getLinePath(coords);

            return (
              <g key={metric.key}>
                {/* Dotted helper line for single elements, solid path for multiple data logs */}
                {coords.length > 1 && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke={metric.stroke}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-all duration-300"
                  />
                )}

                {/* Point dot markers */}
                {coords.map((c, i) => (
                  <circle
                    key={i}
                    cx={c.x}
                    cy={c.y}
                    r={hoveredPoint?.index === i ? "6" : "4"}
                    fill="var(--background)"
                    stroke={metric.stroke}
                    strokeWidth="2.5"
                    className="cursor-pointer transition-all duration-200"
                    onMouseEnter={() => {
                      setHoveredPoint({
                        point: c.d,
                        x: c.x,
                        y: c.y,
                        index: i,
                      });
                    }}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                ))}
              </g>
            );
          })}
        </svg>

        {/* Absolute Floating Tooltip Overlay */}
        {hoveredPoint && (
          <div
            className="absolute z-10 p-4 bg-surface/95 backdrop-blur-sm border border-border-editorial-focus text-xs font-sans font-bold uppercase tracking-wider text-ink rounded-sm shadow-xl pointer-events-none transition-all duration-150"
            style={{
              left: `${Math.min(90, Math.max(10, (hoveredPoint.x / width) * 100))}%`,
              top: `${(hoveredPoint.y / height) * 100}%`,
              transform: hoveredPoint.y < height / 2 ? "translate(-50%, 15px)" : "translate(-50%, -115%)",
            }}
          >
            <div className="border-b border-border-editorial pb-1 mb-2 text-accent-gold text-[10px] font-mono">
              Audit Run: {hoveredPoint.point.date}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#b45309]" />
                <span>UX: {hoveredPoint.point.ux}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#15803d]" />
                <span>A11y: {hoveredPoint.point.accessibility}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
                <span>Conv: {hoveredPoint.point.conversion}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#1d4ed8]" />
                <span>Mob: {hoveredPoint.point.mobile}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recrawl Suggestion Message */}
      {data.length === 1 && (
        <div className="p-4 border border-dashed border-border-editorial bg-surface/50 rounded-sm text-center flex items-center justify-center gap-2 text-ink-muted">
          <AlertCircle className="w-4 h-4 text-accent-gold" />
          <p className="font-sans text-[10px] uppercase font-bold tracking-wider leading-relaxed">
            Only one audit record logged. Click the <strong>Recrawl Website</strong> button above to track your historical score trends.
          </p>
        </div>
      )}
    </div>
  );
}
