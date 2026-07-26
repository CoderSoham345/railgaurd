import React from "react";
import {
  BarChart3,
  TrendingUp,
  PieChart as PieChartIcon,
  Clock,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  AreaChart,
  Area,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const INCIDENTS_BY_DAY = [
  { day: "Mon", incidents: 12, pickpocket: 4, trespass: 3, luggage: 5 },
  { day: "Tue", incidents: 8, pickpocket: 2, trespass: 2, luggage: 4 },
  { day: "Wed", incidents: 15, pickpocket: 6, trespass: 4, luggage: 5 },
  { day: "Thu", incidents: 10, pickpocket: 3, trespass: 2, luggage: 5 },
  { day: "Fri", incidents: 22, pickpocket: 9, trespass: 6, luggage: 7 },
  { day: "Sat", incidents: 28, pickpocket: 12, trespass: 8, luggage: 8 },
  { day: "Sun", incidents: 19, pickpocket: 8, trespass: 5, luggage: 6 },
];

const RESPONSE_TIME_TREND = [
  { time: "08:00", avgMinutes: 2.8 },
  { time: "10:00", avgMinutes: 2.1 },
  { time: "12:00", avgMinutes: 1.8 },
  { time: "14:00", avgMinutes: 1.5 },
  { time: "16:00", avgMinutes: 1.9 },
  { time: "18:00", avgMinutes: 1.2 }, // Peak speed
  { time: "20:00", avgMinutes: 1.6 },
];

const ALERT_DISTRIBUTION = [
  { name: "Pickpocketing", value: 38, color: "#ef4444" },
  { name: "Abandoned Luggage", value: 24, color: "#f97316" },
  { name: "Restricted Area Trespass", value: 18, color: "#eab308" },
  { name: "Unauthorized Platform Crossing", value: 12, color: "#06b6d4" },
  { name: "Vandalism / Panic", value: 8, color: "#8b5cf6" },
];

const TOP_CAMERAS = [
  { camera: "CAM-07 (Plat 2 Escalator)", count: 42 },
  { camera: "CAM-05 (Ticket Hall B)", count: 28 },
  { camera: "CAM-03 (Plat 1 East)", count: 21 },
  { camera: "CAM-12 (Sub Tunnel)", count: 18 },
  { camera: "CAM-01 (Main Concourse)", count: 14 },
];

export const AnalyticsView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-cyan-500/20 text-cyan-300 rounded-xl border border-cyan-500/30">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Security Performance & Analytics Intelligence
            </h2>
            <p className="text-xs text-slate-400">
              Aggregated Computer Vision Detections, Incident Response Metrics & Alert Analytics
            </p>
          </div>
        </div>
      </div>

      {/* Grid Row 1: Incidents by Day & Response Time */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Incidents by Day Bar Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <span>Incidents Detected by Day of Week</span>
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INCIDENTS_BY_DAY}>
                <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="incidents" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Response Times Line Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <Clock className="w-4 h-4 text-emerald-400" />
            <span>Average Officer Response Time (Minutes)</span>
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={RESPONSE_TIME_TREND}>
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
                <Line
                  type="monotone"
                  dataKey="avgMinutes"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ fill: "#10b981", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid Row 2: Alert Distribution & Most Active Cameras */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alert Category Pie Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <PieChartIcon className="w-4 h-4 text-purple-400" />
            <span>Alert Category Breakdown</span>
          </h3>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ALERT_DISTRIBUTION}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ALERT_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Legend formatter={(value) => <span className="text-xs text-slate-300">{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Active Cameras Horizontal Bar Chart */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Cameras with Highest Incident Triggers</span>
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TOP_CAMERAS} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={12} />
                <YAxis dataKey="camera" type="category" stroke="#64748b" fontSize={10} width={130} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="count" fill="#f59e0b" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
