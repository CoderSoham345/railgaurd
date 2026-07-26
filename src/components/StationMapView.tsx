import React, { useState } from "react";
import {
  MapPin,
  Camera,
  ShieldCheck,
  Radio,
  AlertTriangle,
  UserCheck,
  Compass,
  Zap,
} from "lucide-react";
import { CameraFeed } from "../types";

interface StationMapViewProps {
  cameras: CameraFeed[];
  onSelectCamera: (camId: string) => void;
  onNavigateTab: (tab: string) => void;
}

const PATROL_OFFICERS = [
  { id: "RPF-01", name: "Insp. Rajesh Kumar", unit: "RPF Unit 4", x: 48, y: 50, status: "Active Dispatched" },
  { id: "RPF-02", name: "Sgt. Sarah Jenkins", unit: "RPF Unit 1", x: 22, y: 32, status: "Patrolling Concourse" },
  { id: "RPF-03", name: "Off. Mark Thorne", unit: "RPF Unit 2", x: 74, y: 76, status: "Tunnel Perimeter" },
  { id: "RPF-04", name: "Off. Vikram Singh", unit: "RPF Unit 3", x: 42, y: 26, status: "Platform 1 Patrol" },
];

export const StationMapView: React.FC<StationMapViewProps> = ({
  cameras,
  onSelectCamera,
  onNavigateTab,
}) => {
  const [activeCamPopup, setActiveCamPopup] = useState<CameraFeed | null>(null);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-blue-500/20 text-cyan-300 rounded-xl border border-blue-500/30">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Central Terminus Interactive Station Map
            </h2>
            <p className="text-xs text-slate-400">
              CCTV Camera Nodes, FOV Coverage Cones & Real-Time RPF Patrol Officer Positions
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 text-xs font-mono">
          <span className="flex items-center space-x-1.5 text-cyan-300">
            <span className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-pulse"></span>
            <span>16 Camera Nodes</span>
          </span>
          <span className="text-slate-700">|</span>
          <span className="flex items-center space-x-1.5 text-emerald-400">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full"></span>
            <span>4 Patrol Officers</span>
          </span>
        </div>
      </div>

      {/* Main Floorplan Map Canvas Container */}
      <div className="relative aspect-[16/9] w-full bg-slate-950 border-2 border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        {/* Floorplan Structural SVG Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>

        <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-slate-800/80 fill-none stroke-[2]">
          {/* Main Concourse Box */}
          <rect x="5%" y="15%" width="30%" height="70%" rx="16" />
          {/* Platform 1 Track Line */}
          <line x1="40%" y1="25%" x2="95%" y2="25%" className="stroke-cyan-500/40 stroke-[4] stroke-dasharray-[8]" />
          {/* Platform 2 Track Line */}
          <line x1="40%" y1="50%" x2="95%" y2="50%" className="stroke-amber-500/40 stroke-[4] stroke-dasharray-[8]" />
          {/* Platform 3 Track Line */}
          <line x1="40%" y1="75%" x2="95%" y2="75%" className="stroke-emerald-500/40 stroke-[4] stroke-dasharray-[8]" />

          {/* Foot Overbridge */}
          <line x1="60%" y1="15%" x2="60%" y2="85%" className="stroke-indigo-500/50 stroke-[6]" />
        </svg>

        {/* Labels on Map */}
        <div className="absolute top-4 left-8 text-xs font-mono font-bold text-slate-500">
          MAIN CONCOURSE HALL
        </div>
        <div className="absolute top-[21%] left-[42%] text-[11px] font-mono font-bold text-cyan-400/80">
          PLATFORM 1 (EXPRESS BAY)
        </div>
        <div className="absolute top-[46%] left-[42%] text-[11px] font-mono font-bold text-amber-400/80">
          PLATFORM 2 (INTERCITY BAY)
        </div>
        <div className="absolute top-[71%] left-[42%] text-[11px] font-mono font-bold text-emerald-400/80">
          PLATFORM 3 (METRO BAY)
        </div>

        {/* Render Camera Nodes on Map */}
        {cameras.map((cam) => {
          const hasAlert = cam.activeAlertCount > 0;

          return (
            <div
              key={cam.id}
              onClick={() => setActiveCamPopup(cam)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{ left: `${cam.mapCoordinates.x}%`, top: `${cam.mapCoordinates.y}%` }}
            >
              {/* Camera Icon Marker */}
              <div
                className={`relative flex items-center justify-center w-8 h-8 rounded-full border shadow-lg transition transform group-hover:scale-125 ${
                  hasAlert
                    ? "bg-red-600 text-white border-red-300 animate-bounce"
                    : "bg-slate-900 text-cyan-300 border-cyan-500/60"
                }`}
              >
                <Camera className="w-4 h-4" />
                {hasAlert && (
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                )}
              </div>

              {/* Tooltip Label */}
              <div className="absolute top-9 left-1/2 -translate-x-1/2 hidden group-hover:block bg-slate-900 text-white text-[10px] font-mono px-2 py-1 rounded shadow-xl border border-slate-700 whitespace-nowrap z-30">
                <p className="font-bold">{cam.id}: {cam.name}</p>
                <p className="text-slate-400">{cam.location}</p>
              </div>
            </div>
          );
        })}

        {/* Render Patrol Officer Markers on Map */}
        {PATROL_OFFICERS.map((off) => (
          <div
            key={off.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
            style={{ left: `${off.x}%`, top: `${off.y}%` }}
          >
            <div className="w-7 h-7 rounded-full bg-indigo-600 text-white border-2 border-indigo-300 flex items-center justify-center text-[10px] font-bold font-mono shadow-xl animate-pulse">
              RPF
            </div>
            <div className="absolute top-8 left-1/2 -translate-x-1/2 hidden group-hover:block bg-indigo-950 text-indigo-200 text-[10px] font-mono px-2 py-1 rounded shadow-xl border border-indigo-700 whitespace-nowrap z-30">
              <p className="font-bold">{off.name} ({off.unit})</p>
              <p className="text-cyan-300">{off.status}</p>
            </div>
          </div>
        ))}

        {/* Camera Node Selected Modal Popup */}
        {activeCamPopup && (
          <div className="absolute bottom-4 left-4 bg-slate-900/95 backdrop-blur-md p-4 rounded-2xl border border-cyan-500/50 shadow-2xl max-w-sm space-y-3 z-40">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center space-x-2">
                <Camera className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white">{activeCamPopup.id}</span>
              </div>
              <button
                onClick={() => setActiveCamPopup(null)}
                className="text-slate-400 hover:text-white text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-100">{activeCamPopup.name}</p>
              <p className="text-[11px] text-slate-400">{activeCamPopup.location}</p>
            </div>

            <div className="flex justify-between text-[11px] font-mono text-slate-300 bg-slate-950 p-2 rounded-lg border border-slate-800">
              <span>FPS: {activeCamPopup.fps}</span>
              <span>Resolution: {activeCamPopup.resolution.split(" ")[0]}</span>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => {
                  onSelectCamera(activeCamPopup.id);
                  onNavigateTab("cctv");
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs py-2 rounded-xl transition cursor-pointer"
              >
                Jump to Live Stream Feed
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
