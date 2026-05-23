import { motion } from "framer-motion";
import { useApi } from "@/hooks/useApi";
import { recommendationsApi } from "@/services/api";
import { LoadingState, ErrorMessage, SectionHeader } from "@/components/ui";

const SEG_META = {
  "Premium Loyalists": { color: "#c9963a", icon: "⭐", priority: "High",   action: "Retain" },
  "Standard Members":  { color: "#378ADD", icon: "◈",  priority: "Medium", action: "Upgrade" },
  "Value Seekers":     { color: "#2da44e", icon: "◉",  priority: "Medium", action: "Engage" },
  "At-Risk Members":   { color: "#c93c37", icon: "⚠",  priority: "High",   action: "Rescue" },
};

const PRI_STYLE = {
  High:   "bg-red-900/20 border-red-800/40 text-red-400",
  Medium: "bg-amber-900/20 border-amber-800/40 text-amber-400",
  Low:    "bg-green-900/20 border-green-800/40 text-green-400",
};

export default function RecommendationsPage() {
  const { data, loading, error, refetch } = useApi(() => recommendationsApi.list(), []);

  return (
    <div className="space-y-3 animate-slide-up">
      {/* Header banner */}
      <div className="card border-[#c9963a]/20 bg-[#0c1020]">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#c9963a]/10 text-[#c9963a] flex items-center justify-center text-base flex-shrink-0">
            ✦
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#ccdae8] mb-1">AI recommendation center</h2>
            <p className="text-xs text-[#7a94ad] leading-relaxed">
              Segment-level intelligent actions generated from behavioral analytics, spend velocity,
              and churn probability models. Refreshed daily.
            </p>
          </div>
          <div className="ml-auto flex-shrink-0">
            <span className="text-[9px] bg-green-900/30 border border-green-800/40 text-green-400 rounded-full px-2 py-0.5">
              ● Updated today
            </span>
          </div>
        </div>
      </div>

      {loading && <LoadingState message="Generating recommendations…" />}
      {error   && <ErrorMessage message={error} onRetry={refetch} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {(data ?? []).map((rec, i) => {
            const meta = SEG_META[rec.segment] ?? { color: "#c9963a", icon: "◎", priority: "Medium", action: "Act" };
            return (
              <motion.div
                key={rec.segment}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="card hover:-translate-y-0.5 transition-all duration-200"
                style={{ borderColor: `${meta.color}20` }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: `${meta.color}18`, color: meta.color }}
                  >
                    {meta.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                      <p className="text-xs font-semibold text-[#ccdae8]">{rec.segment}</p>
                      <span className={`badge border text-[9px] ${PRI_STYLE[meta.priority]}`}>
                        {meta.priority} priority
                      </span>
                    </div>
                    <p className="text-[9px] text-[#3d5068]">Recommended action: {meta.action}</p>
                  </div>
                </div>

                {/* Recommendation text */}
                <div className="bg-[#07090e] border border-[#1a2535] rounded-lg p-3 mb-3">
                  <p className="text-xs text-[#7a94ad] leading-relaxed">{rec.recommendation}</p>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  <button
                    className="flex-1 text-[10px] rounded-lg py-1.5 border transition-all hover:opacity-80"
                    style={{ background: `${meta.color}10`, borderColor: `${meta.color}30`, color: meta.color }}
                  >
                    Apply to campaign
                  </button>
                  <button className="btn-ghost text-[10px] px-3">
                    Dismiss
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Methodology note */}
      {!loading && !error && (
        <div className="card border-[#1a2535] opacity-60">
          <p className="text-[9px] text-[#3d5068] leading-relaxed">
            <span className="text-[#c9963a]">Model note:</span> Recommendations are generated using
            a composite of 90-day spend velocity, cohort churn probability, and partner affinity
            scoring. Confidence interval ±4%. Production deployments should integrate live event
            streams for real-time signal updates.
          </p>
        </div>
      )}
    </div>
  );
}
