import React, { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { DashboardView } from "./components/DashboardView";
import { CctvMonitoringView } from "./components/CctvMonitoringView";
import { VideoUploadView } from "./components/VideoUploadView";
import { CrowdIntelligenceView } from "./components/CrowdIntelligenceView";
import { WatchlistMatchingView } from "./components/WatchlistMatchingView";
import { IncidentTimelineView } from "./components/IncidentTimelineView";
import { AnalyticsView } from "./components/AnalyticsView";
import { StationMapView } from "./components/StationMapView";
import { AuditLogsView } from "./components/AuditLogsView";
import { AiCopilotDrawer } from "./components/AiCopilotDrawer";
import { DemoScenarioModal } from "./components/DemoScenarioModal";
import { ExportReportModal } from "./components/ExportReportModal";

import {
  INITIAL_CAMERAS,
  INITIAL_INCIDENTS,
  INITIAL_WATCHLIST,
  INITIAL_CROWD_METRICS,
  INITIAL_SYSTEM_HEALTH,
  INITIAL_AUDIT_LOGS,
} from "./data/mockData";

import {
  CameraFeed,
  Incident,
  WatchlistMatch,
  CrowdMetrics,
  SystemHealth,
  AuditLog,
  UserRole,
  IncidentStatus,
  BoundingBox,
} from "./types";

export default function App() {
  const [currentRole, setRole] = useState<UserRole>("Railway Police");
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isMuted, setIsMuted] = useState(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [exportIncident, setExportIncident] = useState<Incident | null>(null);

  const [cameras, setCameras] = useState<CameraFeed[]>(INITIAL_CAMERAS);
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [watchlist, setWatchlist] = useState<WatchlistMatch[]>(INITIAL_WATCHLIST);
  const [crowdMetrics, setCrowdMetrics] = useState<CrowdMetrics>(INITIAL_CROWD_METRICS);
  const [systemHealth, setSystemHealth] = useState<SystemHealth>(INITIAL_SYSTEM_HEALTH);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [selectedCameraId, setSelectedCameraId] = useState<string>("CAM-07");

  // Web Audio Alarm Synthesizer
  const playAlarmSound = () => {
    if (isMuted) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    } catch (e) {
      // AudioContext fallback
    }
  };

  // Add Incident Handler
  const handleAddIncident = (newInc: Incident) => {
    setIncidents((prev) => [newInc, ...prev]);
    playAlarmSound();

    // Log to Audit Trail
    const newLog: AuditLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleString(),
      user: "System AI Engine",
      role: currentRole,
      action: "NEW_INCIDENT_FLAGGED",
      target: `${newInc.type} (${newInc.id})`,
      ipAddress: "127.0.0.1",
      status: "Success",
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Manual Report Incident from CCTV Feed
  const handleReportIncidentFromFeed = (cam: CameraFeed, box?: BoundingBox) => {
    const newInc: Incident = {
      id: `INC-${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: new Date().toLocaleTimeString(),
      cameraId: cam.id,
      cameraName: cam.name,
      location: cam.location,
      type: (box?.suspiciousActivity as any) || "Pickpocket Behaviour",
      priority: "Red",
      confidence: Math.round((box?.confidence || 0.94) * 100),
      evidenceSnapshot: cam.previewImage,
      videoTimestamp: "00:01:22",
      detectedObjects: [box?.label || "Person #TRK-901"],
      aiSummary: `Officer logged suspicious activity on ${cam.name} (${cam.location}). CCTV bounding box detection locked. Security dispatch requested.`,
      status: "New",
      assignedOfficer: "Insp. Rajesh Kumar",
    };
    handleAddIncident(newInc);
    setActiveTab("incidents");
  };

  // Gemini AI Incident Summarizer API Call
  const handleGenerateAiSummary = async (inc: Incident): Promise<string> => {
    try {
      const res = await fetch("/api/gemini/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ incident: inc }),
      });
      const data = await res.json();
      const newSummary = data.summary || inc.aiSummary;

      setIncidents((prev) =>
        prev.map((item) =>
          item.id === inc.id ? { ...item, aiSummary: newSummary } : item
        )
      );
      return newSummary;
    } catch (e) {
      return inc.aiSummary;
    }
  };

  // Update Incident Status
  const handleUpdateStatus = (
    id: string,
    newStatus: IncidentStatus,
    notes?: string
  ) => {
    setIncidents((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: newStatus,
              officerNotes: notes || item.officerNotes,
            }
          : item
      )
    );

    // Audit Log
    const newLog: AuditLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleString(),
      user: currentRole,
      role: currentRole,
      action: "UPDATE_INCIDENT_STATUS",
      target: `${id} -> ${newStatus}`,
      ipAddress: "10.240.12.42",
      status: "Success",
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Verify Watchlist Match
  const handleVerifyMatch = (
    id: string,
    verifiedStatus: "Confirmed Match" | "Rejected Match"
  ) => {
    setWatchlist((prev) =>
      prev.map((w) => (w.id === id ? { ...w, verifiedStatus } : w))
    );

    // Audit Log
    const newLog: AuditLog = {
      id: `LOG-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toLocaleString(),
      user: currentRole,
      role: currentRole,
      action: `WATCHLIST_${verifiedStatus.toUpperCase().replace(" ", "_")}`,
      target: `Watchlist Entry ${id}`,
      ipAddress: "10.240.12.42",
      status: "Success",
    };
    setAuditLogs((prev) => [newLog, ...prev]);

    if (verifiedStatus === "Confirmed Match") {
      alert(
        "Watchlist Match Confirmed. Dispatched Railway Police Unit 4 to Platform 2."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased">
      {/* Top Header */}
      <Header
        currentRole={currentRole}
        setRole={setRole}
        systemHealth={systemHealth}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        onOpenDemo={() => setIsDemoOpen(true)}
        onOpenCopilot={() => setIsCopilotOpen(true)}
        activeTab={activeTab}
      />

      {/* Main Full-Width Body Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Command Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          activeAlertsCount={
            incidents.filter((i) => i.status !== "Resolved").length
          }
          watchlistMatchesCount={
            watchlist.filter(
              (w) => w.verifiedStatus === "Pending Human Verification"
            ).length
          }
        />

        {/* Center Main View Container */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto">
          {activeTab === "dashboard" && (
            <DashboardView
              cameras={cameras}
              incidents={incidents}
              systemHealth={systemHealth}
              crowdMetrics={crowdMetrics}
              onSelectCamera={setSelectedCameraId}
              onSelectIncident={(inc) => {
                setExportIncident(inc);
              }}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === "cctv" && (
            <CctvMonitoringView
              cameras={cameras}
              selectedCameraId={selectedCameraId}
              onSelectCamera={setSelectedCameraId}
              onReportIncidentFromFeed={handleReportIncidentFromFeed}
            />
          )}

          {activeTab === "upload" && (
            <VideoUploadView onAddIncidentFromVideo={handleAddIncident} />
          )}

          {activeTab === "crowd" && (
            <CrowdIntelligenceView metrics={crowdMetrics} />
          )}

          {activeTab === "watchlist" && (
            <WatchlistMatchingView
              matches={watchlist}
              onVerifyMatch={handleVerifyMatch}
            />
          )}

          {activeTab === "incidents" && (
            <IncidentTimelineView
              incidents={incidents}
              onSelectIncident={setExportIncident}
              onUpdateStatus={handleUpdateStatus}
              onGenerateAiSummary={handleGenerateAiSummary}
              onExportReportModal={setExportIncident}
            />
          )}

          {activeTab === "map" && (
            <StationMapView
              cameras={cameras}
              onSelectCamera={setSelectedCameraId}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === "analytics" && <AnalyticsView />}

          {activeTab === "audit" && (
            <AuditLogsView logs={auditLogs} currentRole={currentRole} />
          )}
        </main>
      </div>

      {/* Slide-out AI Copilot Drawer */}
      <AiCopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
      />

      {/* Rush Hour Demo Scenario Modal */}
      <DemoScenarioModal
        isOpen={isDemoOpen}
        onClose={() => setIsDemoOpen(false)}
        onNavigateToIncidents={() => setActiveTab("incidents")}
      />

      {/* Printable / Downloadable Incident Report Modal */}
      <ExportReportModal
        incident={exportIncident}
        onClose={() => setExportIncident(null)}
      />
    </div>
  );
}
