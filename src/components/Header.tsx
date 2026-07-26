import React from "react";
import {
  ShieldAlert,
  Activity,
  UserCheck,
  Bell,
  Volume2,
  VolumeX,
  Play,
  Bot,
  Radio,
  Server,
  Zap,
} from "lucide-react";
import { UserRole, SystemHealth } from "../types";

interface HeaderProps {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  systemHealth: SystemHealth;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  onOpenDemo: () => void;
  onOpenCopilot: () => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  setRole,
  systemHealth,
  isMuted,
  setIsMuted,
  onOpenDemo,
  onOpenCopilot,
  activeTab,
}) => {
  return (
    <header className="bg-[#020408]/95 backdrop-blur-md border-b border-slate-800/80 text-white px-4 py-3 sticky top-0 z-40 flex flex-wrap items-center justify-between gap-4 shadow-2xl">
      {/* Left Branding */}
      <div className="flex items-center space-x-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 shadow-[0_0_15px_rgba(37,99,235,0.4)] border border-blue-400/30">
          <ShieldAlert className="w-5 h-5 text-blue-200" />
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-extrabold tracking-wider text-white">
              RAILGUARD <span className="text-blue-400">AI</span>
            </h1>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30">
              v2.5 Enterprise
            </span>
          </div>
          <p className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-semibold hidden sm:block">
            Intelligent Railway Security & Command Center
          </p>
        </div>
      </div>

      {/* Center System Status Bar */}
      <div className="hidden lg:flex items-center space-x-4 bg-slate-900/60 border border-slate-800/80 rounded-xl px-3.5 py-1.5 text-xs font-mono shadow-inner">
        <div className="flex items-center space-x-1.5 text-emerald-400">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>FPS: {systemHealth.processingFps}</span>
        </div>
        <span className="text-slate-700">|</span>
        <div className="flex items-center space-x-1.5 text-blue-400">
          <Zap className="w-3.5 h-3.5" />
          <span>GPU: {systemHealth.gpuUtilization}%</span>
        </div>
        <span className="text-slate-700">|</span>
        <div className="flex items-center space-x-1.5 text-indigo-300">
          <Server className="w-3.5 h-3.5" />
          <span>
            CCTVs: {systemHealth.activeCameras}/{systemHealth.totalCameras}
          </span>
        </div>
        <span className="text-slate-700">|</span>
        <div className="flex items-center space-x-1.5 text-purple-400">
          <Activity className="w-3.5 h-3.5" />
          <span>AI Conf: {systemHealth.detectionAccuracy}%</span>
        </div>
      </div>

      {/* Right Controls & Actions */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Demo Scenario Trigger */}
        <button
          onClick={onOpenDemo}
          className="flex items-center space-x-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-xl shadow-[0_0_12px_rgba(245,158,11,0.3)] transition transform active:scale-95 cursor-pointer"
          title="Run Demo Rush Hour Pickpocketing Scenario"
        >
          <Play className="w-3.5 h-3.5 fill-slate-950" />
          <span className="hidden sm:inline">Rush Hour Demo</span>
        </button>

        {/* AI Copilot Button */}
        <button
          onClick={onOpenCopilot}
          className="flex items-center space-x-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-200 border border-blue-500/30 text-xs px-3 py-1.5 rounded-xl transition active:scale-95 cursor-pointer relative shadow-[0_0_10px_rgba(37,99,235,0.2)]"
        >
          <Bot className="w-4 h-4 text-blue-400" />
          <span className="hidden md:inline font-medium">AI Copilot</span>
          <span className="flex h-2 w-2 rounded-full bg-blue-400"></span>
        </button>

        {/* Mute/Sound Toggle */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`p-2 rounded-xl border transition ${
            isMuted
              ? "bg-slate-900 text-slate-500 border-slate-800"
              : "bg-red-950/30 text-red-400 border-red-500/40 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
          }`}
          title={isMuted ? "Unmute Alarm Sounds" : "Mute Alarm Sounds"}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </button>

        {/* Alerts Notification Indicator */}
        <div className="relative">
          <div className="p-2 bg-slate-900/80 text-slate-300 border border-slate-800 rounded-xl">
            <Bell className="w-4 h-4 text-slate-300" />
            {systemHealth.activeAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-lg">
                {systemHealth.activeAlertsCount}
              </span>
            )}
          </div>
        </div>

        {/* Role Selector */}
        <div className="flex items-center space-x-1 bg-slate-900/90 border border-slate-800 rounded-xl p-1">
          <UserCheck className="w-3.5 h-3.5 text-slate-400 ml-1 hidden sm:block" />
          <select
            value={currentRole}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="bg-transparent text-xs text-blue-300 font-medium focus:outline-none cursor-pointer pr-1"
          >
            <option value="Railway Police" className="bg-slate-950 text-white">
              Railway Police
            </option>
            <option value="Station Master" className="bg-slate-950 text-white">
              Station Master
            </option>
            <option value="Security Officer" className="bg-slate-950 text-white">
              Security Officer
            </option>
            <option value="Administrator" className="bg-slate-950 text-white">
              Administrator
            </option>
          </select>
        </div>
      </div>
    </header>
  );
};
