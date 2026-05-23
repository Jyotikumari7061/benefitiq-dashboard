/**
 * Format a number as currency, e.g. 55.7 → "$55.7M"
 */
export function formatCurrency(value, suffix = "M") {
  return `$${value}${suffix}`;
}

/**
 * Format a percentage change with sign, e.g. 8.2 → "+8.2%"
 */
export function formatChange(value) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value}%`;
}

/**
 * Return Tailwind text-color class for a trend direction.
 */
export function trendColor(value) {
  return value >= 0 ? "text-green-400" : "text-red-400";
}

/**
 * Return Tailwind text-color class for a churn risk level.
 */
export function riskColor(level) {
  const map = { Low: "text-green-400", Medium: "text-amber-400", High: "text-red-400" };
  return map[level] || "text-[#7a94ad]";
}

/**
 * Return Tailwind badge class for partner tier.
 */
export function tierBadgeClass(tier) {
  const map = {
    Platinum: "badge-gold",
    Gold:     "badge-warn",
    Silver:   "badge-info",
    Bronze:   "bg-orange-900/30 text-orange-400",
  };
  return `badge ${map[tier] || "badge-info"}`;
}

/**
 * Abbreviate large numbers — 1100000 → "1.1M"
 */
export function formatCount(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}K`;
  return String(n);
}
