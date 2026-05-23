import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";

const NAV = [
  { to: "/overview",        icon: "⊞", label: "MIS Dashboard" },
  { to: "/partners",        icon: "◈", label: "Partner Scoring" },
  { to: "/segments",        icon: "◎", label: "Segmentation" },
  { to: "/negotiate",       icon: "⇌", label: "Negotiation Sim" },
  { to: "/merchants",       icon: "◉", label: "Merchant Radar" },
  { to: "/recommendations", icon: "✦", label: "AI Insights" },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { logout } = useAuth();

  return (
    <motion.nav
      animate={{ width: collapsed ? 56 : 208 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="flex flex-col bg-[#0b0f1a] border-r border-[#1a2535] overflow-hidden flex-shrink-0"
      aria-label="Main navigation"
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-3 py-[14px] border-b border-[#1a2535] overflow-hidden">
        <div className="w-7 h-7 min-w-[28px] rounded-lg bg-[#c9963a] flex items-center justify-center text-[13px] font-black text-[#0a0600]">
          B
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <p className="text-sm font-semibold text-[#ccdae8] whitespace-nowrap leading-tight">
                BenefitIQ
              </p>
              <p className="text-[9px] text-[#3d5068] tracking-widest uppercase whitespace-nowrap">
                Loyalty Platform
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <div className="flex-1 px-1.5 py-2 space-y-0.5">
        {NAV.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""} ${collapsed ? "justify-center" : ""}`
            }
            title={collapsed ? label : undefined}
          >
            <span className="text-base leading-none min-w-[16px] text-center" aria-hidden="true">
              {icon}
            </span>
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="truncate text-xs"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </div>

      {/* Footer */}
      <div className="px-1.5 py-2 border-t border-[#1a2535] space-y-0.5">
        <button
          className={`nav-item ${collapsed ? "justify-center" : ""}`}
          onClick={logout}
          title={collapsed ? "Sign out" : undefined}
        >
          <span className="text-base leading-none min-w-[16px] text-center" aria-hidden="true">⇥</span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                className="truncate text-xs"
              >
                Sign out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <button
          className={`nav-item ${collapsed ? "justify-center" : ""}`}
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className="text-base leading-none min-w-[16px] text-center" aria-hidden="true">
            {collapsed ? "»" : "«"}
          </span>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.12 }}
                className="truncate text-xs"
              >
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.nav>
  );
}
