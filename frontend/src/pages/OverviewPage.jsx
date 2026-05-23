import { motion } from "framer-motion";
import { useApi } from "@/hooks/useApi";
import { overviewApi, segmentsApi } from "@/services/api";
import { KPICard, LoadingState, ErrorMessage, SectionHeader, ProgressBar } from "@/components/ui";
import RevenueChart from "@/components/charts/RevenueChart";
import SegmentDonut from "@/components/charts/SegmentDonut";

const UTILIZATION = [
  { label: "Travel & hotel",     pct: 78, color: "#c9963a" },
  { label: "Dining & F&B",       pct: 65, color: "#378ADD" },
  { label: "Entertainment",      pct: 54, color: "#7c3aed" },
  { label: "Shopping",           pct: 42, color: "#2da44e" },
  { label: "Health & wellness",  pct: 31, color: "#c93c37" },
];

const CHURN = [
  { label: "High risk",   count: "480K", pct: 15, color: "#c93c37" },
  { label: "Medium risk", count: "703K", pct: 22, color: "#d29922" },
  { label: "Low risk",    count: "1.99M", pct: 63, color: "#2da44e" },
];

/* ── Icon map from API icon strings ───────────────────────── */
const ICONS = { cash: "💰", "building-store": "🏬", users: "👥", star: "⭐" };

export default function OverviewPage() {
  const overview  = useApi(() => overviewApi.get(),    []);
  const segments  = useApi(() => segmentsApi.list(),   []);

  if (overview.loading) return <LoadingState message="Loading executive overview…" />;
  if (overview.error)   return <ErrorMessage message={overview.error} onRetry={overview.refetch} />;

  const { kpis, revenue_series } = overview.data;
  const segData = segments.data || [];

  return (
    <div className="space-y-3 animate-slide-up">

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map((k, i) => (
          <KPICard
            key={k.label}
            label={k.label}
            value={k.value}
            change={k.change}
            trend={k.trend}
            icon={ICONS[k.icon] ?? "📊"}
            index={i}
          />
        ))}
      </div>

      {/* Revenue chart + segment donut */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-3">
        <div className="card">
          <SectionHeader
            title="Revenue vs target"
            subtitle="Monthly performance — FY 2026"
            action={
              <button className="btn-ghost flex items-center gap-1">
                ↓ Export
              </button>
            }
          />
          <div className="flex gap-4 mb-3">
            <Legend color="#c9963a" label="Actual" />
            <Legend color="#3d5068" label="Target" dashed />
          </div>
          <RevenueChart series={revenue_series} />
        </div>

        <div className="card">
          <SectionHeader title="Member segments" subtitle="Distribution by tier" />
          {segments.loading ? (
            <LoadingState />
          ) : (
            <>
              <SegmentDonut segments={segData} />
              <div className="mt-3 space-y-1.5">
                {segData.map((s) => (
                  <div key={s.id} className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: s.color }}
                    />
                    <span className="text-[10px] text-[#7a94ad] flex-1 truncate">{s.name}</span>
                    <span className="font-mono text-[10px] font-bold text-[#ccdae8]">
                      {s.percentage}%
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Top earners */}
        <div className="card">
          <SectionHeader title="Top earners" subtitle="Revenue leaders this quarter" />
          <div className="space-y-3">
            {[
              { name: "Marriott",   rev: "$12.4M", pct: 94, tier: "Platinum" },
              { name: "Delta Air",  rev: "$10.8M", pct: 91, tier: "Platinum" },
              { name: "Hilton",     rev: "$9.2M",  pct: 88, tier: "Gold" },
              { name: "Hertz",      rev: "$7.6M",  pct: 82, tier: "Gold" },
            ].map((p) => (
              <div key={p.name} className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-[#c9963a]/10 text-[#c9963a] flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {p.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#ccdae8] truncate">{p.name}</p>
                  <p className="text-[9px] text-[#3d5068]">{p.rev}</p>
                </div>
                <ProgressBar value={p.pct} />
              </div>
            ))}
          </div>
        </div>

        {/* Churn risk */}
        <div className="card">
          <SectionHeader title="Churn risk distribution" subtitle="Members needing attention" />
          <div className="space-y-4">
            {CHURN.map((c) => (
              <div key={c.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-[#ccdae8]">{c.label}</span>
                  <span className="font-mono text-xs font-bold" style={{ color: c.color }}>
                    {c.count}
                  </span>
                </div>
                <ProgressBar value={c.pct} color={c.color} />
              </div>
            ))}
          </div>
        </div>

        {/* Benefit utilization */}
        <div className="card">
          <SectionHeader title="Benefit utilization" subtitle="Category breakdown" />
          <div className="space-y-3">
            {UTILIZATION.map((u) => (
              <div key={u.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-[10px] text-[#7a94ad]">{u.label}</span>
                  <span className="font-mono text-[10px] text-[#ccdae8]">{u.pct}%</span>
                </div>
                <ProgressBar value={u.pct} color={u.color} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Legend({ color, label, dashed }) {
  return (
    <span className="flex items-center gap-1.5 text-[10px] text-[#7a94ad]">
      <span
        className="w-5 h-px inline-block"
        style={{
          background: color,
          borderTop: dashed ? `1.5px dashed ${color}` : undefined,
        }}
      />
      {label}
    </span>
  );
}
