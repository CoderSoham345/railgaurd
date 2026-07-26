import React from "react";
import {
  Camera,
  Users,
  AlertTriangle,
  Radio,
  Cpu,
  Activity,
  ShieldCheck,
  Eye,
  MapPin,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  Video,
  Upload,
  Play,
  Zap,
} from "lucide-react";
import { CameraFeed, Incident, SystemHealth, CrowdMetrics } from "../types";

interface DashboardViewProps {
  cameras: CameraFeed[];
  incidents: Incident[];
  systemHealth: SystemHealth;
  crowdMetrics: CrowdMetrics;
  onSelectCamera: (camId: string) => void;
  onSelectIncident: (inc: Incident) => void;
  onNavigateTab: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  cameras,
  incidents,
  systemHealth,
  crowdMetrics,
  onSelectCamera,
  onSelectIncident,
  onNavigateTab,
}) => {
  const activeIncidents = incidents.filter(
    (inc) => inc.status === "New" || inc.status === "Under Investigation" || inc.status === "Dispatched"
  );

  return (
    <div className="space-y-6">
      {/* Top Banner / Hero Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Total Active Cameras */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-3.5 shadow-xl flex flex-col justify-between hover:border-blue-500/40 transition">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Active CCTVs</span>
            <Camera className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-extrabold text-white font-mono">
              {systemHealth.activeCameras}
            </span>
            <span className="text-xs text-emerald-400 ml-1 font-mono">/ {systemHealth.totalCameras}</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-medium mt-1">100% Operational</span>
        </div>

        {/* Total People Detected */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-3.5 shadow-xl flex flex-col justify-between hover:border-blue-500/40 transition">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>People Count</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-extrabold text-white font-mono">
              {crowdMetrics.totalPeople.toLocaleString()}
            </span>
          </div>
          <span className="text-[10px] text-indigo-300 font-medium mt-1">
            Flow: {crowdMetrics.passengerFlowRatePerHour}/hr
          </span>
        </div>

        {/* Crowd Density */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-3.5 shadow-xl flex flex-col justify-between hover:border-blue-500/40 transition">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Crowd Density</span>
            <Activity className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline space-x-1">
            <span className="text-2xl font-extrabold text-amber-300 font-mono">
              {crowdMetrics.densityPercentage}%
            </span>
            <span className="text-[10px] text-amber-400 font-semibold uppercase">
              ({crowdMetrics.crowdStatus})
            </span>
          </div>
          <div className="w-full bg-slate-950 h-1.5 rounded-full mt-2 overflow-hidden border border-slate-800">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${crowdMetrics.densityPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Active Alerts */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-3.5 shadow-xl flex flex-col justify-between hover:border-red-500/40 transition">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Active Alerts</span>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-extrabold text-red-400 font-mono">
              {activeIncidents.length}
            </span>
          </div>
          <span className="text-[10px] text-red-400 font-medium mt-1 animate-pulse">
            High Priority Flagged
          </span>
        </div>

        {/* Today's Total Incidents */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-3.5 shadow-xl flex flex-col justify-between hover:border-blue-500/40 transition">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Today's Incidents</span>
            <Eye className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-extrabold text-white font-mono">
              {systemHealth.todayIncidentsCount}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-medium mt-1">Logged & Processed</span>
        </div>

        {/* AI Health Status */}
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-3.5 shadow-xl flex flex-col justify-between hover:border-blue-500/40 transition">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>AI Engine Health</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2">
            <span className="text-xl font-extrabold text-emerald-300 font-mono">OPTIMAL</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-medium mt-1">YOLOv11 + Gemini 2.5</span>
        </div>
      </div>

      {/* Responsible AI & Behavior Analytics Guardrail Banner */}
      <div className="bg-slate-900/60 border border-blue-500/30 rounded-2xl p-4 shadow-xl flex items-start space-x-3">
        <div className="p-2 bg-blue-500/20 text-blue-300 rounded-xl border border-blue-500/30 shrink-0 mt-0.5">
          <ShieldCheck className="w-5 h-5 text-blue-400" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h3 className="text-xs font-bold text-blue-300 uppercase tracking-wider font-mono">
              Responsible AI & Behaviour-Based Analytics Policy
            </h3>
            <span className="text-[9px] font-mono bg-blue-500/20 text-blue-300 border border-blue-500/40 px-2 py-0.5 rounded-full">
              Human-in-the-Loop Decision Support
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-normal">
            RailGuard AI detects potential incidents strictly through observable physical behaviors (abandoned baggage, loitering, track crossing, violent altercations, crowd stampedes). The platform <strong className="text-white">does not classify individuals by religion, ethnicity, race, nationality, or protected clothing</strong>, nor does it make automated enforcement decisions. All flags are recommendations for officer review.
          </p>
        </div>
      </div>

      {/* Two Large Core Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Card 1: Live Camera Feed */}
        <div
          onClick={() => onNavigateTab("cctv")}
          className="group relative bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-blue-950/30 border border-slate-800 hover:border-blue-500/60 rounded-2xl p-5 shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl group-hover:bg-blue-600/20 transition"></div>
          
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.3)] group-hover:scale-110 transition">
                  <Video className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition flex items-center space-x-2">
                    <span>Live Camera Analysis</span>
                    <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Real-Time IP Feed & Local Webcam Stream</p>
                </div>
              </div>
              <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                16 Streams Active
              </span>
            </div>

            <ul className="text-xs text-slate-300 space-y-1.5 my-3 pl-1">
              <li className="flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Connect to live local webcam or station IP CCTV streams</span>
              </li>
              <li className="flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>AI continuously analyzes frame-by-frame suspicious behaviors</span>
              </li>
              <li className="flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <span>Instant alert trigger with live bounding boxes & confidence logs</span>
              </li>
            </ul>
          </div>

          <div className="mt-2 pt-3 border-t border-slate-800/80 flex items-center justify-between">
            <span className="text-xs font-semibold text-blue-400 group-hover:underline flex items-center space-x-1">
              <span>Launch Live CCTV Operations</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              30 FPS Realtime
            </span>
          </div>
        </div>

        {/* Card 2: Upload CCTV Video */}
        <div
          onClick={() => onNavigateTab("upload")}
          className="group relative bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-indigo-950/30 border border-slate-800 hover:border-indigo-500/60 rounded-2xl p-5 shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl group-hover:bg-indigo-600/20 transition"></div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.3)] group-hover:scale-110 transition">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition flex items-center space-x-2">
                    <span>Upload CCTV Video</span>
                    <span className="text-xs font-mono font-normal text-indigo-400">MP4, AVI, MOV</span>
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Offline Forensic Video Analysis Engine</p>
                </div>
              </div>
              <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                Interactive Timeline
              </span>
            </div>

            <ul className="text-xs text-slate-300 space-y-1.5 my-3 pl-1">
              <li className="flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>Drag & drop surveillance recordings for automated scanning</span>
              </li>
              <li className="flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>Generates interactive event timeline with instant video jumps</span>
              </li>
              <li className="flex items-center space-x-2">
                <Zap className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>Frame-by-frame AI analysis and exportable forensic reports</span>
              </li>
            </ul>
          </div>

          <div className="mt-2 pt-3 border-t border-slate-800/80 flex items-center justify-between">
            <span className="text-xs font-semibold text-indigo-400 group-hover:underline flex items-center space-x-1">
              <span>Upload Video File & Analyze</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
            <span className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              Auto Jump to Events
            </span>
          </div>
        </div>
      </div>

      {/* Main Section: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): CCTV Quick Monitoring Grid & System Performance */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live CCTV Stream Quick Grid */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Radio className="w-4 h-4 text-red-500 animate-pulse" />
                <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                  Live CCTV Feeds (Priority Cameras)
                </h2>
              </div>
              <button
                onClick={() => onNavigateTab("cctv")}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center space-x-1 font-medium transition cursor-pointer"
              >
                <span>View All 16 Feeds</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {cameras.slice(0, 4).map((cam) => (
                <div
                  key={cam.id}
                  onClick={() => {
                    onSelectCamera(cam.id);
                    onNavigateTab("cctv");
                  }}
                  className="group relative bg-[#020408] rounded-xl border border-slate-800/80 overflow-hidden cursor-pointer hover:border-blue-500/50 transition shadow-lg"
                >
                  <div className="relative aspect-video bg-slate-950 overflow-hidden">
                    <img
                      src={cam.previewImage}
                      alt={cam.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-transparent to-black/40"></div>

                    {/* Simulated Bounding Boxes Overlay */}
                    {cam.boxes.map((box) => (
                      <div
                        key={box.id}
                        className="absolute border-2 rounded text-[9px] font-mono font-semibold px-1 py-0.5 flex flex-col justify-between"
                        style={{
                          left: `${box.x}%`,
                          top: `${box.y}%`,
                          width: `${box.w}%`,
                          height: `${box.h}%`,
                          borderColor: box.color || "#2563eb",
                          backgroundColor: `${box.color || "#2563eb"}15`,
                        }}
                      >
                        <span
                          className="text-white px-1 rounded text-[8px] self-start"
                          style={{ backgroundColor: box.color || "#2563eb" }}
                        >
                          {box.label}
                        </span>
                      </div>
                    ))}

                    {/* Camera Top Info */}
                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between text-[10px] font-mono text-white bg-black/70 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
                      <span className="font-bold text-blue-300">{cam.id}</span>
                      <span className="text-emerald-400 flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                        <span>{cam.resolution.split(" ")[0]}</span>
                      </span>
                    </div>

                    {/* Active Alert Banner if any */}
                    {cam.activeAlertCount > 0 && (
                      <div className="absolute bottom-2 left-2 bg-red-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow flex items-center space-x-1 animate-pulse">
                        <AlertTriangle className="w-3 h-3" />
                        <span>{cam.activeAlertCount} SUSPICIOUS EVENT(S)</span>
                      </div>
                    )}
                  </div>
                  <div className="p-2.5 flex items-center justify-between text-xs bg-slate-950/60">
                    <div>
                      <p className="font-semibold text-slate-200 truncate max-w-[180px]">
                        {cam.name}
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">{cam.location}</p>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded">
                      {cam.fps} FPS
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Performance & AI Health */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 shadow-2xl">
            <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono mb-3 flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              <span>System & AI Telemetry</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-3 bg-[#020408] rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>FRAME RATE</span>
                  <span className="text-emerald-400 font-bold">{systemHealth.processingFps} FPS</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-emerald-500 h-full w-[95%]"></div>
                </div>
                <p className="text-[10px] text-slate-500 font-mono">ByteTrack / YOLOv11 Engine</p>
              </div>

              <div className="p-3 bg-[#020408] rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>GPU UTILIZATION</span>
                  <span className="text-blue-400 font-bold">{systemHealth.gpuUtilization}%</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-blue-500 h-full w-[42%]"></div>
                </div>
                <p className="text-[10px] text-slate-500 font-mono">NVIDIA TensorRT Acceleration</p>
              </div>

              <div className="p-3 bg-[#020408] rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex justify-between text-xs text-slate-400 font-mono">
                  <span>DETECTION CONFIDENCE</span>
                  <span className="text-purple-300 font-bold">{systemHealth.detectionAccuracy}%</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div className="bg-purple-500 h-full w-[99%]"></div>
                </div>
                <p className="text-[10px] text-slate-500 font-mono">Gemini 2.5 Flash Grounding</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (1 Col): Active Incident Stream & Station Map Shortcut */}
        <div className="space-y-6">
          {/* Active Alerts Feed */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
                  <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                    Priority Incident Stream
                  </h2>
                </div>
                <span className="text-xs font-mono text-red-400 bg-red-950/40 border border-red-800/60 px-2 py-0.5 rounded-full">
                  {activeIncidents.length} Active
                </span>
              </div>

              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {activeIncidents.map((inc) => (
                  <div
                    key={inc.id}
                    onClick={() => {
                      onSelectIncident(inc);
                      onNavigateTab("incidents");
                    }}
                    className={`p-3 rounded-xl border transition cursor-pointer hover:border-blue-500/50 ${
                      inc.priority === "Red"
                        ? "bg-red-950/20 border-red-900/50"
                        : inc.priority === "Orange"
                        ? "bg-amber-950/20 border-amber-900/50"
                        : "bg-[#020408] border-slate-800"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase font-mono ${
                              inc.priority === "Red"
                                ? "bg-red-600 text-white"
                                : "bg-amber-500 text-slate-950"
                            }`}
                          >
                            {inc.priority}
                          </span>
                          <span className="text-xs font-bold text-slate-100">
                            {inc.type}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-mono">
                          {inc.cameraName}
                        </p>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {inc.timestamp}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                      {inc.aiSummary}
                    </p>

                    <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">
                        Officer: <span className="text-blue-300">{inc.assignedOfficer}</span>
                      </span>
                      <span className="text-blue-400 font-medium hover:underline flex items-center space-x-1">
                        <span>Review & Report</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigateTab("incidents")}
              className="mt-4 w-full py-2 bg-slate-900 hover:bg-slate-800 text-xs text-slate-200 font-semibold rounded-xl border border-slate-800 transition cursor-pointer"
            >
              Open Complete Incident Management Console
            </button>
          </div>

          {/* Interactive Map Quick Card */}
          <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
                  Station Map & Patrol Nodes
                </h2>
              </div>
              <button
                onClick={() => onNavigateTab("map")}
                className="text-xs text-blue-400 hover:underline"
              >
                Expand Map
              </button>
            </div>

            <div
              onClick={() => onNavigateTab("map")}
              className="relative aspect-video bg-[#020408] rounded-xl border border-slate-800 overflow-hidden cursor-pointer group flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
              {/* Station Map Graphic */}
              <div className="relative z-10 text-center space-y-2 p-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/40 mx-auto flex items-center justify-center text-blue-300 shadow-[0_0_15px_rgba(37,99,235,0.3)]">
                  <MapPin className="w-5 h-5 animate-bounce" />
                </div>
                <p className="text-xs font-bold text-slate-200">
                  Central Terminus Interactive Floorplan
                </p>
                <p className="text-[10px] text-slate-400 font-mono">
                  16 CCTV Nodes • 4 Patrol Units Tracked
                </p>
              </div>
              <div className="absolute bottom-2 right-2 bg-slate-900/90 text-[10px] text-blue-300 px-2 py-1 rounded border border-slate-800">
                Click to Open Interactive Map
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
