import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProgressBar } from "@/components/ui";
import { formatChange, trendColor, tierBadgeClass } from "@/utils/formatters";

const COLS = [
  { key: "name",    label: "Partner",  sortable: false },
  { key: "score",   label: "Score",    sortable: true  },
  { key: "revenue", label: "Revenue",  sortable: true  },
  { key: "growth",  label: "Growth",   sortable: true  },
  { key: "_bar",    label: "Index",    sortable: false },
];

export default function PartnerTable({ partners = [], onSortChange }) {
  const [sortKey, setSortKey] = useState("score");
  const [sortDir, setSortDir] = useState("desc");

  function handleSort(key) {
    if (!key) return;
    const newDir = sortKey === key && sortDir === "desc" ? "asc" : "desc";
    setSortKey(key);
    setSortDir(newDir);
    onSortChange?.({ sort_by: key, order: newDir });
  }

  return (
    <div role="table" aria-label="Partner performance table">
      {/* Head */}
      <div
        role="row"
        className="grid gap-3 px-2 pb-2 border-b border-[#1a2535]"
        style={{ gridTemplateColumns: "2fr 0.6fr 0.7fr 0.7fr 1.8fr" }}
      >
        {COLS.map((c) => (
          <button
            key={c.key}
            role="columnheader"
            aria-sort={sortKey === c.key ? (sortDir === "desc" ? "descending" : "ascending") : "none"}
            onClick={() => c.sortable && handleSort(c.key)}
            className={`table-head-cell text-left flex items-center gap-1 bg-transparent border-none p-0 font-inherit ${
              c.sortable ? "cursor-pointer hover:text-[#7a94ad]" : "cursor-default"
            } ${sortKey === c.key ? "text-[#c9963a]" : ""}`}
          >
            {c.label}
            {c.sortable && (
              <span className="text-[8px]">
                {sortKey === c.key ? (sortDir === "desc" ? "↓" : "↑") : "↕"}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Rows */}
      <div role="rowgroup">
        <AnimatePresence initial={false}>
          {partners.map((p, i) => (
            <motion.div
              key={p.id}
              role="row"
              className="table-row grid gap-3 px-2 py-2.5 items-center"
              style={{ gridTemplateColumns: "2fr 0.6fr 0.7fr 0.7fr 1.8fr" }}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              {/* Partner name + tier */}
              <div className="flex items-center gap-2.5">
                <div
                  className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: `${tierColor(p.tier)}18`, color: tierColor(p.tier) }}
                  aria-hidden="true"
                >
                  {p.name[0]}
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#ccdae8]">{p.name}</p>
                  <span className={tierBadgeClass(p.tier)}>{p.tier}</span>
                </div>
              </div>

              {/* Score */}
              <span className="font-mono font-bold text-xs text-[#ccdae8]">{p.score}</span>

              {/* Revenue */}
              <span className="font-mono text-xs text-[#7a94ad]">${p.revenue}M</span>

              {/* Growth */}
              <span className={`text-xs font-medium ${trendColor(p.growth)}`}>
                {formatChange(p.growth)}
              </span>

              {/* Progress bar */}
              <div className="flex items-center gap-2">
                <ProgressBar value={p.score} />
                <span className="text-[9px] text-[#3d5068] min-w-[24px]">{p.score}%</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function tierColor(tier) {
  const map = { Platinum: "#e8b95a", Gold: "#c9963a", Silver: "#7a94ad", Bronze: "#9a6c3a" };
  return map[tier] || "#7a94ad";
}
