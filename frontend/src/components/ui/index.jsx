import { motion } from "framer-motion";

// ─── KPI Card ──────────────────────────────────────────────────────────────

export function KPICard({ label, value, change, trend, icon, index = 0 }) {
  const up = trend === "up";
  return (
    <motion.div
      className="kpi-card"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
    >
      <p className="text-[9px] uppercase tracking-widest text-[#3d5068] mb-1.5">{label}</p>
      <p className="font-mono text-xl font-bold text-[#ccdae8] leading-none mb-1.5">{value}</p>
      <p className="flex items-center gap-1 text-[10px] text-[#3d5068]">
        <span className={up ? "text-green-400" : "text-red-400"}>{up ? "↑" : "↓"}</span>
        <span className={up ? "text-green-400" : "text-red-400"}>{change}</span>
        <span>vs prior qtr</span>
      </p>
      <div className="absolute top-2.5 right-2.5 bg-[#c9963a]/10 rounded-md p-1 text-[#c9963a] text-sm leading-none">
        {icon}
      </div>
    </motion.div>
  );
}


// ─── Spinner ───────────────────────────────────────────────────────────────

export function Spinner({ size = "md" }) {
  const s = { sm: "w-4 h-4", md: "w-6 h-6", lg: "w-8 h-8" }[size];
  return (
    <div
      className={`${s} border-2 border-[#1a2535] border-t-[#c9963a] rounded-full animate-spin`}
      role="status"
      aria-label="Loading"
    />
  );
}


// ─── Loading state ─────────────────────────────────────────────────────────

export function LoadingState({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3 text-[#3d5068]">
      <Spinner size="lg" />
      <p className="text-xs">{message}</p>
    </div>
  );
}


// ─── Error state ───────────────────────────────────────────────────────────

export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <p className="text-red-400 text-sm">⚠ {message}</p>
      {onRetry && (
        <button className="btn-ghost" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}


// ─── Section Header ────────────────────────────────────────────────────────

export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex justify-between items-start mb-3">
      <div>
        <h2 className="text-sm font-semibold text-[#ccdae8]">{title}</h2>
        {subtitle && <p className="text-[10px] text-[#3d5068] mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}


// ─── Badge ─────────────────────────────────────────────────────────────────

export function Badge({ children, variant = "info" }) {
  const variantClass = {
    gold:    "badge-gold",
    success: "badge-success",
    warn:    "badge-warn",
    danger:  "badge-danger",
    info:    "badge-info",
  }[variant] || "badge-info";
  return <span className={`badge ${variantClass}`}>{children}</span>;
}


// ─── Progress Bar ──────────────────────────────────────────────────────────

export function ProgressBar({ value, max = 100, color = "#c9963a" }) {
  const pct = Math.round(Math.min((value / max) * 100, 100));
  return (
    <div className="h-1 bg-[#1a2535] rounded-full overflow-hidden flex-1">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}


// ─── AI Insight Box ────────────────────────────────────────────────────────

export function AIInsightBox({ text }) {
  return (
    <div className="bg-[#07090e] border border-[#c9963a]/25 rounded-lg p-3 mt-3">
      <p className="text-[9px] uppercase tracking-widest text-[#c9963a] mb-1.5 flex items-center gap-1">
        <span aria-hidden="true">✦</span> AI recommendation
      </p>
      <p className="text-xs text-[#7a94ad] leading-relaxed">{text}</p>
    </div>
  );
}
