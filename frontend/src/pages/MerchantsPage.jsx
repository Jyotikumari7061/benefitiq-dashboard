import { motion } from "framer-motion";
import { useApi } from "@/hooks/useApi";
import { merchantsApi } from "@/services/api";
import { KPICard, LoadingState, ErrorMessage, SectionHeader, ProgressBar } from "@/components/ui";

const KPI_DATA = [
  { label: "Merchants tracked", value: "1,847", change: "+124 this wk", trend: "up", icon: "📡" },
  { label: "High-potential",    value: "38",    change: "+6 this wk",   trend: "up", icon: "📈" },
  { label: "Avg growth rate",   value: "+22%",  change: "+5pp this wk", trend: "up", icon: "📊" },
  { label: "New integrations",  value: "14",    change: "this month",   trend: "up", icon: "🔌" },
];

const POT_STYLE = {
  High:   { bg: "rgba(45,164,78,.12)",   border: "rgba(45,164,78,.3)",   text: "#2da44e" },
  Medium: { bg: "rgba(210,153,34,.12)",  border: "rgba(210,153,34,.3)",  text: "#d29922" },
  Low:    { bg: "rgba(201,60,55,.12)",   border: "rgba(201,60,55,.3)",   text: "#c93c37" },
};

const CAT_COLORS = {
  Entertainment: "#7c3aed",
  Travel:        "#378ADD",
  Health:        "#2da44e",
  "F&B":         "#d29922",
  Services:      "#c9963a",
  Retail:        "#c93c37",
};

export default function MerchantsPage() {
  const { data, loading, error, refetch } = useApi(() => merchantsApi.list(), []);

  return (
    <div className="space-y-3 animate-slide-up">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {KPI_DATA.map((k, i) => <KPICard key={k.label} {...k} index={i} />)}
      </div>

      <div className="card">
        <SectionHeader
          title="Emerging merchant radar"
          subtitle="Sorted by composite growth score"
          action={
            <button className="btn-ghost text-[10px] flex items-center gap-1">
              ↓ Export list
            </button>
          }
        />

        {loading && <LoadingState message="Scanning merchant signals…" />}
        {error   && <ErrorMessage message={error} onRetry={refetch} />}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-1">
            {(data ?? []).map((m, i) => {
              const color = CAT_COLORS[m.category] ?? "#c9963a";
              const pot   = POT_STYLE[m.potential] ?? POT_STYLE.Low;
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-[#07090e] border border-[#1a2535] rounded-xl p-3.5
                             hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
                >
                  {/* Header */}
                  <div className="flex justify-between items-start mb-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold"
                      style={{ background: `${color}18`, color }}
                    >
                      {m.name[0]}
                    </div>
                    <span
                      className="text-[9px] font-semibold rounded-full px-2 py-0.5 border"
                      style={{ background: pot.bg, borderColor: pot.border, color: pot.text }}
                    >
                      {m.potential}
                    </span>
                  </div>

                  {/* Name + category */}
                  <p className="text-sm font-semibold text-[#ccdae8] mb-0.5">{m.name}</p>
                  <p className="text-[10px] text-[#3d5068] mb-3">{m.category}</p>

                  {/* Score bar */}
                  <div className="mb-1.5">
                    <div className="h-1 bg-[#1a2535] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${m.score}%` }}
                        transition={{ delay: i * 0.05 + 0.2, duration: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Score + growth */}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[#3d5068]">
                      Score:{" "}
                      <span className="font-mono font-bold text-[#ccdae8]">{m.score}</span>
                    </span>
                    <span className="text-[10px] font-semibold text-green-400">
                      +{m.growth}%
                    </span>
                  </div>

                  {/* CTA */}
                  <button
                    className="mt-3 w-full text-[9px] rounded-md py-1.5 border transition-all
                               bg-transparent hover:bg-[#c9963a]/08"
                    style={{ borderColor: `${color}40`, color }}
                  >
                    Analyze partner fit →
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
