import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const PAGE_TITLES = {
  "/overview":        { title: "MIS Dashboard",          sub: "Executive overview — May 2026" },
  "/partners":        { title: "Partner value scoring",  sub: "Ranked by composite performance index" },
  "/segments":        { title: "Behavioral segmentation",sub: "AI-clustered customer loyalty profiles" },
  "/negotiate":       { title: "Negotiation simulator",  sub: "Model partnership outcomes before commitment" },
  "/merchants":       { title: "Emerging merchant radar",sub: "High-potential discovery engine" },
  "/recommendations": { title: "AI recommendation center", sub: "Segment-level intelligent actions" },
};

export default function Topbar() {
  const { pathname } = useLocation();
  const { user } = useAuth();
  const [notifCount, setNotifCount] = useState(3);
  const page = PAGE_TITLES[pathname] || { title: "BenefitIQ", sub: "" };

  return (
    <header className="flex items-center justify-between px-4 py-2.5 bg-[#0b0f1a] border-b border-[#1a2535] flex-shrink-0">
      <div>
        <h1 className="text-[15px] font-semibold text-[#ccdae8] leading-tight">{page.title}</h1>
        <p className="text-[10px] text-[#3d5068] mt-0.5 tracking-wide">{page.sub}</p>
      </div>

      <div className="flex items-center gap-2">
        {/* Live indicator */}
        <div className="flex items-center gap-1.5 bg-[#0f1524] border border-[#1a2535] rounded-full px-2.5 py-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" aria-hidden="true" />
          <span className="text-[10px] text-[#3d5068]">Live</span>
        </div>

        {/* Notification bell */}
        <button
          className="relative bg-[#0f1524] border border-[#1a2535] rounded-lg p-1.5 text-[#3d5068] hover:text-[#7a94ad] transition-colors"
          onClick={() => setNotifCount(0)}
          aria-label={`${notifCount} unread notifications`}
        >
          <span className="text-sm leading-none" aria-hidden="true">🔔</span>
          {notifCount > 0 && (
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-[8px] font-bold text-white flex items-center justify-center">
              {notifCount}
            </span>
          )}
        </button>

        {/* Avatar */}
        <div
          className="w-7 h-7 rounded-full bg-[#c9963a] flex items-center justify-center text-[10px] font-bold text-[#0a0600] cursor-pointer"
          aria-label={user?.full_name || "User profile"}
        >
          {(user?.full_name?.[0] || "J").toUpperCase()}
        </div>
      </div>
    </header>
  );
}
