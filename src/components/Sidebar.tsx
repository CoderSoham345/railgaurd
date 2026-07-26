import React from "react";
import {
  LayoutDashboard,
  Video,
  Upload,
  Users,
  Search,
  AlertTriangle,
  BarChart3,
  MapPin,
  Lock,
  Radio,
  Power,
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeAlertsCount: number;
  watchlistMatchesCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  activeAlertsCount,
  watchlistMatchesCount,
}) => {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "cctv", label: "CCTV Live Monitoring", icon: Video, badge: "16 Live" },
    { id: "upload", label: "Upload & Analyze", icon: Upload },
    { id: "crowd", label: "Crowd Intelligence", icon: Users },
    {
      id: "watchlist",
      label: "Watchlist Matching",
      icon: Search,
      badge: watchlistMatchesCount > 0 ? `${watchlistMatchesCount} Verification` : undefined,
      badgeColor: "bg-amber-500/10 text-amber-300 border-amber-500/30",
    },
    {
      id: "incidents",
      label: "Incident Logs & AI Reports",
      icon: AlertTriangle,
      badge: activeAlertsCount > 0 ? `${activeAlertsCount} Active` : undefined,
      badgeColor: "bg-red-500/10 text-red-300 border-red-500/30",
    },
    { id: "map", label: "Station Map & Patrol", icon: MapPin },
    { id: "analytics", label: "Analytics & Trends", icon: BarChart3 },
    { id: "audit", label: "Audit & Security", icon: Lock },
  ];

  return (
    <aside className="w-full md:w-64 bg-[#020408] border-b md:border-b-0 md:border-r border-slate-800/80 flex flex-col justify-between shrink-0">
      <div className="p-3 space-y-1">
        <div className="px-3 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-widest font-mono">
          Command Modules
        </div>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-blue-600/20 text-blue-300 border border-blue-500/40 shadow-[0_0_12px_rgba(37,99,235,0.25)]"
                    : "text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 border border-transparent"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-blue-400" : "text-slate-500"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                      item.badgeColor || "bg-slate-900 text-slate-400 border-slate-800"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Emergency Lockdown Action */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/40">
        <div className="p-3 bg-red-950/20 border border-red-900/40 rounded-xl space-y-2">
          <div className="flex items-center space-x-2 text-red-400">
            <Radio className="w-4 h-4 animate-pulse text-red-500" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Emergency Response
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-tight">
            Initiate station-wide PA warning or lockdown protocol.
          </p>
          <button
            onClick={() =>
              alert("Station Security Protocol Triggered: Broadcast dispatched to RPF Patrol Unit 4.")
            }
            className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white font-bold text-xs py-2 rounded-lg shadow-lg shadow-red-900/30 transition active:scale-95 cursor-pointer"
          >
            <Power className="w-3.5 h-3.5" />
            <span>DISPATCH EMERGENCY PA</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
