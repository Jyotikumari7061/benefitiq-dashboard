import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useApi } from "@/hooks/useApi";
import { partnersApi } from "@/services/api";
import { KPICard, LoadingState, ErrorMessage } from "@/components/ui";
import PartnerTable from "@/components/tables/PartnerTable";

const KPI_DATA = [
  { label: "Partners tracked",  value: "247",    change: "+8 this qtr",  trend: "up",   icon: "🏬" },
  { label: "Avg partner score", value: "82.4",   change: "+3.1 pts",     trend: "up",   icon: "⭐" },
  { label: "Total partner rev", value: "$58.2M", change: "+11.4%",       trend: "up",   icon: "💰" },
  { label: "At-risk partners",  value: "12",     change: "−3 this qtr",  trend: "up",   icon: "⚠️" },
];

const TIER_FILTERS = ["All", "Platinum", "Gold", "Silver", "Bronze"];

export default function PartnersPage() {
  const [params, setParams]       = useState({ sort_by: "score", order: "desc" });
  const [tierFilter, setTierFilter] = useState("All");

  const apiParams = {
    ...params,
    ...(tierFilter !== "All" ? { tier: tierFilter } : {}),
  };

  const { data, loading, error, refetch } = useApi(
    () => partnersApi.list(apiParams),
    [params, tierFilter]
  );

  const handleSort = useCallback((p) => setParams(p), []);

  return (
    <div className="space-y-3 animate-slide-up">

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {KPI_DATA.map((k, i) => (
          <KPICard key={k.label} {...k} index={i} />
        ))}
      </div>

      <div className="card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-semibold text-[#ccdae8]">Partner performance index</h2>
            <p className="text-[10px] text-[#3d5068] mt-0.5">Composite scoring model — click column headers to sort</p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Tier filter pills */}
            <div className="flex gap-1.5" role="group" aria-label="Filter by tier">
              {TIER_FILTERS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTierFilter(t)}
                  className={`text-[10px] rounded-md px-2.5 py-1 border transition-all ${
                    tierFilter === t
                      ? "bg-[#c9963a]/10 border-[#c9963a] text-[#c9963a]"
                      : "bg-transparent border-[#1a2535] text-[#3d5068] hover:border-[#3d5068] hover:text-[#7a94ad]"
                  }`}
                  aria-pressed={tierFilter === t}
                >
                  {t}
                </button>
              ))}
            </div>

            <button className="btn-ghost flex items-center gap-1 text-[10px]">
              ↓ Export CSV
            </button>
          </div>
        </div>

        {loading && <LoadingState message="Loading partners…" />}
        {error   && <ErrorMessage message={error} onRetry={refetch} />}
        {!loading && !error && (
          <PartnerTable partners={data ?? []} onSortChange={handleSort} />
        )}
      </div>
    </div>
  );
}
