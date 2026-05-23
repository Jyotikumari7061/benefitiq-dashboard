import { useState } from "react";
import { motion } from "framer-motion";
import { useApi } from "@/hooks/useApi";
import { segmentsApi } from "@/services/api";
import { LoadingState, ErrorMessage, AIInsightBox, SectionHeader } from "@/components/ui";
import SpendBarChart from "@/components/charts/SpendBarChart";
import { formatChange, trendColor, riskColor, formatCount } from "@/utils/formatters";

const AI_RECS = {
  "Premium Loyalists": "Engage with exclusive Centurion events and concierge upgrades to maintain premium loyalty.",
  "Standard Members":  "Introduce milestone bonuses at the 18-month mark to convert Standard members to Premium tier.",
  "Value Seekers":     "Offer double points on recurring spend categories to deepen engagement patterns.",
  "At-Risk Members":   "Activate retention campaign — 45-day re-engagement window detected for this cohort.",
};

export default function SegmentsPage() {
  const { data, loading, error, refetch } = useApi(() => segmentsApi.list(), []);
  const [selected, setSelected] = useState(0);

  if (loading) return <LoadingState message="Loading segmentation data…" />;
  if (error)   return <ErrorMessage message={error} onRetry={refetch} />;

  const segments = data ?? [];
  const active   = segments[selected];

  return (
    <div className="space-y-3 animate-slide-up">

      {/* Segment selector cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {segments.map((s, i) => (
          <motion.button
            key={s.id}
            onClick={() => setSelected(i)}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            style={{
              borderColor: i === selected ? s.color : "#1a2535",
              borderWidth:  i === selected ? 1.5 : 1,
            }}
            aria-pressed={i === selected}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mb-2 text-sm"
              style={{ background: `${s.color}18`, color: s.color }}
            >
              ◎
            </div>
            <p className="text-[10px] text-[#7a94ad] mb-1 truncate">{s.name}</p>
            <p className="font-mono text-xl font-bold text-[#ccdae8] leading-none">{s.percentage}%</p>
            <p className={`text-[10px] mt-1 font-medium ${trendColor(s.growth)}`}>
              {formatChange(s.growth)}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Chart + detail */}
      {segments.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-3">
          <div className="card">
            <SectionHeader
              title="Average spend by segment"
              subtitle="Lifetime value analysis"
            />
            <div className="flex flex-wrap gap-3 mb-3">
              {segments.map((s) => (
                <span key={s.id} className="flex items-center gap-1.5 text-[10px] text-[#7a94ad]">
                  <span className="w-2 h-2 rounded-sm" style={{ background: s.color }} />
                  {s.name} · ${s.avg_spend.toLocaleString()}
                </span>
              ))}
            </div>
            <SpendBarChart segments={segments} />
          </div>

          {active && (
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              className="card"
            >
              <SectionHeader
                title={active.name}
                subtitle="Segment deep-dive"
              />

              <div className="grid grid-cols-2 gap-2 mb-3">
                {[
                  ["Members",    formatCount(active.member_count)],
                  ["Avg spend",  `$${active.avg_spend.toLocaleString()}`],
                  ["QoQ growth", formatChange(active.growth)],
                  ["Churn risk", active.churn_risk],
                ].map(([label, value]) => (
                  <div key={label} className="bg-[#07090e] border border-[#1a2535] rounded-lg p-2.5">
                    <p className="text-[9px] uppercase tracking-wider text-[#3d5068] mb-1">{label}</p>
                    <p
                      className="font-mono text-sm font-bold"
                      style={{ color: label === "Churn risk" ? churnColor(active.churn_risk) : "#ccdae8" }}
                    >
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Segment distribution mini-bar */}
              <div className="mb-1">
                <div className="flex justify-between mb-1">
                  <span className="text-[9px] text-[#3d5068]">Share of total members</span>
                  <span className="font-mono text-[9px] text-[#ccdae8]">{active.percentage}%</span>
                </div>
                <div className="h-1.5 bg-[#1a2535] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: active.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${active.percentage}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
              </div>

              <AIInsightBox text={AI_RECS[active.name] ?? "Analysis in progress."} />
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}

function churnColor(level) {
  return { Low: "#2da44e", Medium: "#d29922", High: "#c93c37" }[level] ?? "#7a94ad";
}
