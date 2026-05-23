import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { negotiateApi } from "@/services/api";
import { useDebounce } from "@/hooks/useDebounce";
import { AIInsightBox, SectionHeader, Spinner } from "@/components/ui";
import NegotiationRadar from "@/components/charts/NegotiationRadar";

const SLIDERS = [
  { key: "duration_months",       label: "Contract duration", min: 6,  max: 60,  step: 6,  fmt: (v) => `${v} mo` },
  { key: "revenue_share_pct",     label: "Revenue share %",   min: 5,  max: 35,  step: 1,  fmt: (v) => `${v}%`   },
  { key: "tier_commitment",       label: "Tier commitment",   min: 1,  max: 5,   step: 1,  fmt: (v) => `T${v}`   },
  { key: "customer_coverage_pct", label: "Customer coverage", min: 10, max: 100, step: 5,  fmt: (v) => `${v}%`   },
];

const INITIAL = { duration_months: 24, revenue_share_pct: 18, tier_commitment: 3, customer_coverage_pct: 65 };

function riskLabel(score) {
  if (score < 35) return { text: "Low risk",    color: "#2da44e" };
  if (score < 60) return { text: "Medium risk", color: "#d29922" };
  return              { text: "High risk",   color: "#c93c37" };
}

export default function NegotiatePage() {
  const [params,  setParams]  = useState(INITIAL);
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);

  const debounced = useDebounce(params, 350);

  const simulate = useCallback(async (p) => {
    setLoading(true);
    try {
      const res = await negotiateApi.simulate(p);
      setResult(res.data);
    } catch {
      /* silently fall back to client-side calc if backend is offline */
      setResult(clientCalc(p));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { simulate(debounced); }, [debounced, simulate]);

  function handleSlider(key, value) {
    setParams((prev) => ({ ...prev, [key]: Number(value) }));
  }

  /* Radar chart values — normalise each param 0–100 */
  const radarValues = result
    ? [
        Math.round((params.duration_months  / 60)  * 100),
        Math.round((params.revenue_share_pct / 35)  * 100),
        Math.round((params.tier_commitment   / 5)   * 100),
        Math.round(params.customer_coverage_pct),
        result ? Math.round(100 - result.risk_score) : 50,
      ]
    : [40, 50, 60, 65, 58];

  const risk = result ? riskLabel(result.risk_score) : null;

  return (
    <div className="space-y-3 animate-slide-up">
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-3">

        {/* Left — sliders + radar */}
        <div className="card">
          <SectionHeader title="Deal parameters" subtitle="Adjust variables to model outcomes" />

          <div className="space-y-5">
            {SLIDERS.map((s) => (
              <div key={s.key}>
                <div className="flex justify-between mb-2">
                  <label
                    htmlFor={`slider-${s.key}`}
                    className="text-xs text-[#7a94ad]"
                  >
                    {s.label}
                  </label>
                  <span className="font-mono text-xs font-bold text-[#ccdae8]">
                    {s.fmt(params[s.key])}
                  </span>
                </div>
                <input
                  id={`slider-${s.key}`}
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={params[s.key]}
                  onChange={(e) => handleSlider(s.key, e.target.value)}
                  className="w-full h-1 rounded-full bg-[#1a2535] appearance-none cursor-pointer
                             [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3.5
                             [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:rounded-full
                             [&::-webkit-slider-thumb]:bg-[#c9963a] [&::-webkit-slider-thumb]:cursor-pointer"
                  aria-valuetext={s.fmt(params[s.key])}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-[9px] text-[#3d5068]">{s.fmt(s.min)}</span>
                  <span className="text-[9px] text-[#3d5068]">{s.fmt(s.max)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <p className="text-[9px] uppercase tracking-wider text-[#3d5068] mb-2">Deal radar</p>
            <NegotiationRadar values={radarValues} />
          </div>
        </div>

        {/* Right — results */}
        <div className="space-y-3">
          {/* ROI callout */}
          <div className="bg-[#0c1828] border border-[#c9963a]/30 rounded-xl p-4">
            <p className="text-[9px] uppercase tracking-wider text-[#c9963a] mb-2 flex items-center gap-1.5">
              {loading && <Spinner size="sm" />}
              Projected ROI
            </p>
            <motion.p
              key={result?.projected_roi_pct}
              initial={{ opacity: 0.5, scale: 0.97 }}
              animate={{ opacity: 1,   scale: 1     }}
              className="font-mono text-4xl font-bold text-[#c9963a] leading-none"
            >
              {result ? `${result.projected_roi_pct}%` : "—"}
            </motion.p>
            {result && (
              <div className="mt-3 h-1.5 bg-[#1a2535] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-[#c9963a]"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.round((result.projected_roi_pct / 40) * 100)}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            )}
          </div>

          {/* Metric grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { label: "Risk score",  value: result ? `${result.risk_score}/100` : "—",       color: risk?.color },
              { label: "Break-even",  value: result ? `${result.breakeven_months} mo`  : "—", color: "#ccdae8"   },
              { label: "Net margin",  value: result ? `${result.net_margin_pct}%`      : "—", color: "#2da44e"   },
              { label: "Est. reach",  value: result ? `${(result.estimated_reach / 1000).toFixed(0)}K` : "—", color: "#ccdae8" },
            ].map((m) => (
              <div key={m.label} className="bg-[#07090e] border border-[#1a2535] rounded-lg p-3">
                <p className="text-[9px] uppercase tracking-wider text-[#3d5068] mb-1">{m.label}</p>
                <p className="font-mono text-sm font-bold" style={{ color: m.color }}>
                  {m.value}
                </p>
              </div>
            ))}
          </div>

          {/* Risk badge */}
          {risk && (
            <div
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium border"
              style={{ background: `${risk.color}12`, borderColor: `${risk.color}30`, color: risk.color }}
            >
              <span aria-hidden="true">◉</span>
              {risk.text} — score {result?.risk_score}/100
            </div>
          )}

          {/* AI recommendation */}
          {result?.recommendation && (
            <AIInsightBox text={result.recommendation} />
          )}
        </div>
      </div>
    </div>
  );
}

/* Client-side fallback when backend is offline */
function clientCalc(p) {
  const roi = Math.min(
    (p.duration_months / 24) * 13.8 +
    (p.revenue_share_pct / 20) * 8.2 +
    (p.tier_commitment / 5) * 6.0 +
    (p.customer_coverage_pct / 100) * 9.8,
    40
  );
  const risk = Math.max(8, Math.min(92,
    Math.round(100 - p.revenue_share_pct * 1.4 - p.duration_months * 0.7 + p.customer_coverage_pct * 0.35)
  ));
  return {
    projected_roi_pct: Math.round(roi * 10) / 10,
    risk_score: risk,
    breakeven_months: Math.ceil(p.duration_months * 0.38),
    net_margin_pct: Math.round(roi * 0.62 * 10) / 10,
    estimated_reach: Math.round(p.customer_coverage_pct * 31000),
    recommendation: roi >= 25
      ? "Strong deal — proceed. ROI clears the 25% Priority Partner threshold."
      : roi >= 15
        ? "Solid foundation. Consider increasing revenue share to 22%+ to unlock Priority status."
        : "Below target. Extend duration or increase tier commitment to improve returns.",
  };
}
