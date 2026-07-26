import React from "react";
import {
  Users,
  TrendingUp,
  AlertTriangle,
  Flame,
  ArrowRight,
  ShieldAlert,
  BarChart2,
  PieChart as PieChartIcon,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { CrowdMetrics } from "../types";

interface CrowdIntelligenceViewProps {
  metrics: CrowdMetrics;
}

const FLOW_HOURLY_DATA = [
  { time: "14:00", passengers: 4200, density: 35 },
  { time: "15:00", passengers: 5800, density: 45 },
  { time: "16:00", passengers: 8900, density: 62 },
  { time: "17:00", passengers: 12400, density: 82 },
  { time: "18:00", passengers: 15800, density: 94 }, // Peak Rush
  { time: "19:00", passengers: 11200, density: 72 },
  { time: "20:00", passengers: 7100, density: 50 },
];

export const CrowdIntelligenceView: React.FC<CrowdIntelligenceViewProps> = ({
  metrics,
}) => {
  return (
    <div className="space-y-6">
      {/* Top Banner KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total People Detected */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Station Passenger Count</p>
            <p className="text-2xl font-bold text-white font-mono mt-1">
              {metrics.totalPeople.toLocaleString()}
            </p>
            <p className="text-[10px] text-cyan-400 mt-1 font-mono">
              Flow Rate: {metrics.passengerFlowRatePerHour}/hr
            </p>
          </div>
          <div className="p-3 bg-indigo-500/20 text-indigo-300 rounded-2xl border border-indigo-500/30">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Station Crowd Density */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Average Crowd Density</p>
            <p className="text-2xl font-bold text-amber-300 font-mono mt-1">
              {metrics.densityPercentage}%
            </p>
            <p className="text-[10px] text-amber-400 font-semibold uppercase mt-1">
              Status: {metrics.crowdStatus}
            </p>
          </div>
          <div className="p-3 bg-amber-500/20 text-amber-300 rounded-2xl border border-amber-500/30">
            <Flame className="w-6 h-6" />
          </div>
        </div>

        {/* Active Congestion Zones */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Congestion Bottlenecks</p>
            <p className="text-2xl font-bold text-red-400 font-mono mt-1">
              {metrics.congestionZones.length} Zones
            </p>
            <p className="text-[10px] text-slate-400 mt-1 truncate max-w-[140px]">
              {metrics.congestionZones[0]}
            </p>
          </div>
          <div className="p-3 bg-red-500/20 text-red-400 rounded-2xl border border-red-500/30">
            <AlertTriangle className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        {/* AI Stampede Risk Index */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium">Stampede Hazard Index</p>
            <p className="text-2xl font-bold text-emerald-400 font-mono mt-1">LOW (18%)</p>
            <p className="text-[10px] text-emerald-300 mt-1 font-medium">Flow Safe</p>
          </div>
          <div className="p-3 bg-emerald-500/20 text-emerald-300 rounded-2xl border border-emerald-500/30">
            <ShieldAlert className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Section: Platform Occupancy & Density Heatmap Simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Occupancy Breakdown */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Users className="w-4 h-4 text-cyan-400" />
            <span>Platform Capacity & Passenger Density</span>
          </h3>

          <div className="space-y-3">
            {metrics.platformOccupancy.map((plat) => {
              const isOvercrowded = plat.percentage >= 85;
              return (
                <div
                  key={plat.platform}
                  className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white">{plat.platform}</span>
                      {isOvercrowded && (
                        <span className="bg-red-600 text-white text-[9px] font-mono px-1.5 py-0.5 rounded animate-pulse">
                          OVERCROWDING HAZARD
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-slate-300">
                      {plat.count} / {plat.capacity} passengers ({plat.percentage}%)
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isOvercrowded
                          ? "bg-red-500"
                          : plat.percentage >= 60
                          ? "bg-amber-400"
                          : "bg-emerald-400"
                      }`}
                      style={{ width: `${plat.percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Station Crowd Density Heatmap Simulator */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>Station Thermal Density Map</span>
          </h3>

          {/* Interactive Heatmap Canvas Simulation */}
          <div className="relative aspect-video bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center">
            {/* Grid background */}
            <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:20px_20px] opacity-30"></div>

            {/* Platform 2 Hotspot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-red-600/30 rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-amber-500/40 rounded-full blur-xl"></div>

            {/* Platform 1 Hotspot */}
            <div className="absolute top-1/4 left-1/3 w-24 h-24 bg-amber-500/20 rounded-full blur-xl"></div>

            <div className="relative z-10 text-center space-y-1 font-mono">
              <p className="text-xs font-bold text-white">Platform 2 Escalator Junction</p>
              <p className="text-[10px] text-red-400 font-bold">
                CRITICAL DENSITY SPOT (4.8 People / m²)
              </p>
            </div>

            {/* Legend */}
            <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-mono text-slate-300 flex items-center space-x-2 border border-slate-700">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Normal</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                <span>Moderate</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span>Dense</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recharts Hourly Flow Rate Chart */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <span>Hourly Passenger Flow & Rush-Hour Trend Prediction</span>
        </h3>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={FLOW_HOURLY_DATA}>
              <defs>
                <linearGradient id="flowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#0f172a",
                  borderColor: "#334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Area
                type="monotone"
                dataKey="passengers"
                stroke="#06b6d4"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#flowGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
