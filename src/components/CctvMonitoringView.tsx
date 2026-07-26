import React, { useState, useRef, useEffect } from "react";
import {
  Video,
  Grid,
  Maximize2,
  Camera as CameraIcon,
  Play,
  Pause,
  Square,
  ZoomIn,
  ZoomOut,
  Radio,
  Eye,
  ShieldAlert,
  Sliders,
  Sparkles,
  Wifi,
  Plus,
  Link,
  X,
  CheckCircle2,
} from "lucide-react";
import { CameraFeed, BoundingBox } from "../types";

interface CctvMonitoringViewProps {
  cameras: CameraFeed[];
  selectedCameraId: string;
  onSelectCamera: (camId: string) => void;
  onReportIncidentFromFeed: (cam: CameraFeed, box?: BoundingBox) => void;
}

export const CctvMonitoringView: React.FC<CctvMonitoringViewProps> = ({
  cameras,
  selectedCameraId,
  onSelectCamera,
  onReportIncidentFromFeed,
}) => {
  const [gridLayout, setGridLayout] = useState<"1x1" | "2x2" | "3x3">("2x2");
  const [showBoxes, setShowBoxes] = useState(true);
  const [isWebcamActive, setIsWebcamActive] = useState(false);
  const webcamRef = useRef<HTMLVideoElement>(null);
  const [recordingCamId, setRecordingCamId] = useState<string | null>(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [zoomLevels, setZoomLevels] = useState<Record<string, number>>({});
  const [isPaused, setIsPaused] = useState<Record<string, boolean>>({});

  // Custom Stream Insertion State
  const [customCameras, setCustomCameras] = useState<CameraFeed[]>([]);
  const [showInsertModal, setShowInsertModal] = useState(false);
  const [streamUrl, setStreamUrl] = useState("");
  const [streamName, setStreamName] = useState("");
  const [streamLocation, setStreamLocation] = useState("");

  const allCameras = [...customCameras, ...cameras];

  const selectedCam =
    allCameras.find((c) => c.id === selectedCameraId) || allCameras[0];

  // Handle Recording Timer
  useEffect(() => {
    let interval: any;
    if (recordingCamId) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [recordingCamId]);

  // Handle Browser Webcam Toggle
  const toggleWebcam = async () => {
    if (isWebcamActive) {
      if (webcamRef.current && webcamRef.current.srcObject) {
        const stream = webcamRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
        webcamRef.current.srcObject = null;
      }
      setIsWebcamActive(false);
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
        if (webcamRef.current) {
          webcamRef.current.srcObject = stream;
        }
        setIsWebcamActive(true);
      } catch (err) {
        alert("Unable to access local device webcam. Please verify browser permissions.");
      }
    }
  };

  const handleAddCustomStream = (e: React.FormEvent) => {
    e.preventDefault();
    if (!streamUrl.trim()) return;

    const newCam: CameraFeed = {
      id: `CUSTOM-CAM-${Math.floor(100 + Math.random() * 900)}`,
      name: streamName.trim() || "Inserted IP Stream / RTSP",
      location: streamLocation.trim() || "External Network Input",
      platform: "Platform 1",
      status: "Online",
      resolution: "1080p HD Stream",
      fps: 30,
      bitrateKbps: 4500,
      latencyMs: 18,
      type: streamUrl.toLowerCase().startsWith("rtsp") ? "RTSP Stream" : "IP Camera",
      streamUrl: streamUrl.trim(),
      previewImage:
        "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b2?auto=format&fit=crop&w=800&q=80",
      activeAlertCount: 0,
      mapCoordinates: { x: 45, y: 55, angle: 90 },
      boxes: [
        {
          id: "box-custom-1",
          x: 25,
          y: 35,
          w: 30,
          h: 45,
          label: "Live Object #SCAN-01",
          type: "Person",
          confidence: 0.96,
          color: "#3b82f6",
        },
      ],
    };

    setCustomCameras((prev) => [newCam, ...prev]);
    onSelectCamera(newCam.id);
    setStreamUrl("");
    setStreamName("");
    setStreamLocation("");
    setShowInsertModal(false);
  };

  const handleCaptureSnapshot = (cam: CameraFeed) => {
    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#020408";
      ctx.fillRect(0, 0, 1280, 720);
      ctx.fillStyle = "#3b82f6";
      ctx.font = "24px monospace";
      ctx.fillText(`RAILGUARD AI - CCTV SNAPSHOT: ${cam.name}`, 40, 50);
      ctx.fillText(`TIMESTAMP: ${new Date().toISOString()}`, 40, 90);
      ctx.fillText(`LOCATION: ${cam.location}`, 40, 130);
      ctx.fillText(`CAMERA ID: ${cam.id}`, 40, 170);

      const link = document.createElement("a");
      link.download = `RailGuard_Snapshot_${cam.id}_${Date.now()}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const displayedCameras =
    gridLayout === "1x1"
      ? [selectedCam]
      : gridLayout === "2x2"
      ? allCameras.slice(0, 4)
      : allCameras.slice(0, 6);

  return (
    <div className="space-y-4">
      {/* Top Controls Header */}
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-3.5 shadow-2xl flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-500/20 text-blue-300 rounded-xl border border-blue-500/30 shadow-[0_0_10px_rgba(37,99,235,0.3)]">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono">
              Live CCTV Operations Console
            </h2>
            <p className="text-xs text-slate-400 font-medium">
              Real-time multi-stream computer vision tracking & camera insertion engine
            </p>
          </div>
        </div>

        {/* View Mode & Overlay Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Insert RTSP / IP Camera Stream */}
          <button
            onClick={() => setShowInsertModal(true)}
            className="flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 border border-blue-500/40 shadow-[0_0_10px_rgba(37,99,235,0.25)] transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-blue-400" />
            <span>Insert RTSP / IP Stream</span>
          </button>

          {/* Webcam Live Toggle */}
          <button
            onClick={toggleWebcam}
            className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition cursor-pointer ${
              isWebcamActive
                ? "bg-emerald-600/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
                : "bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-800"
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>{isWebcamActive ? "Webcam Active" : "Connect Local Webcam"}</span>
          </button>

          {/* Bounding Box Overlay Toggle */}
          <button
            onClick={() => setShowBoxes(!showBoxes)}
            className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl border transition cursor-pointer ${
              showBoxes
                ? "bg-blue-600/20 text-blue-200 border-blue-500/40 shadow-[0_0_10px_rgba(37,99,235,0.2)]"
                : "bg-slate-900 text-slate-400 border-slate-800"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showBoxes ? "AI Overlay ON" : "AI Overlay OFF"}</span>
          </button>

          {/* Grid Layout Selector */}
          <div className="flex items-center bg-[#020408] p-1 border border-slate-800 rounded-xl space-x-1">
            <button
              onClick={() => setGridLayout("1x1")}
              className={`px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition cursor-pointer ${
                gridLayout === "1x1"
                  ? "bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.4)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              1x1
            </button>
            <button
              onClick={() => setGridLayout("2x2")}
              className={`px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition cursor-pointer ${
                gridLayout === "2x2"
                  ? "bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.4)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              2x2
            </button>
            <button
              onClick={() => setGridLayout("3x3")}
              className={`px-2.5 py-1 text-xs font-mono font-bold rounded-lg transition cursor-pointer ${
                gridLayout === "3x3"
                  ? "bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.4)]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              3x3
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid View */}
      <div
        className={`grid gap-4 ${
          gridLayout === "1x1"
            ? "grid-cols-1"
            : gridLayout === "2x2"
            ? "grid-cols-1 md:grid-cols-2"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {/* If webcam is active, display in top slot */}
        {isWebcamActive && (
          <div className="relative bg-slate-950 rounded-2xl border-2 border-emerald-500/60 overflow-hidden shadow-2xl flex flex-col justify-between">
            <div className="relative aspect-video bg-black overflow-hidden flex items-center justify-center">
              <video
                ref={webcamRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {/* Simulated Live Webcam Overlay */}
              {showBoxes && (
                <div className="absolute inset-0 pointer-events-none p-4">
                  <div className="absolute top-1/4 left-1/3 border-2 border-emerald-400 bg-emerald-500/10 rounded w-1/3 h-1/2 p-1 text-[10px] font-mono text-emerald-300 font-bold">
                    Webcam Person #LIVE-01 [0.99]
                  </div>
                </div>
              )}
              <div className="absolute top-2 left-2 bg-emerald-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                LIVE WEBCAM FEED
              </div>
            </div>
            <div className="p-3 bg-slate-900 flex justify-between items-center text-xs">
              <span className="text-emerald-300 font-semibold">Local Device Camera</span>
              <button
                onClick={toggleWebcam}
                className="text-red-400 hover:underline"
              >
                Disconnect
              </button>
            </div>
          </div>
        )}

        {displayedCameras.map((cam) => {
          const currentZoom = zoomLevels[cam.id] || 1;
          const paused = isPaused[cam.id] || false;
          const isRecording = recordingCamId === cam.id;

          return (
            <div
              key={cam.id}
              className={`group relative bg-[#020408] rounded-2xl border transition overflow-hidden shadow-xl flex flex-col justify-between ${
                selectedCameraId === cam.id
                  ? "border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.3)]"
                  : "border-slate-800/80 hover:border-slate-700"
              }`}
            >
              {/* Video Stream Screen */}
              <div
                onClick={() => onSelectCamera(cam.id)}
                className="relative aspect-video bg-slate-950 overflow-hidden cursor-pointer"
              >
                <img
                  src={cam.previewImage}
                  alt={cam.name}
                  className={`w-full h-full object-cover transition duration-300 ${
                    paused ? "opacity-40 grayscale" : "opacity-90"
                  }`}
                  style={{ transform: `scale(${currentZoom})` }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-transparent to-black/60 pointer-events-none"></div>

                {/* Bounding Box Visual Overlays */}
                {showBoxes &&
                  !paused &&
                  cam.boxes.map((box) => (
                    <div
                      key={box.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onReportIncidentFromFeed(cam, box);
                      }}
                      className="absolute border-2 rounded text-[10px] font-mono font-bold p-1 flex flex-col justify-between transition cursor-pointer hover:scale-105"
                      style={{
                        left: `${box.x}%`,
                        top: `${box.y}%`,
                        width: `${box.w}%`,
                        height: `${box.h}%`,
                        borderColor: box.color || "#06b6d4",
                        backgroundColor: `${box.color || "#06b6d4"}20`,
                      }}
                      title="Click box to log security incident"
                    >
                      <span
                        className="text-white px-1.5 py-0.5 rounded text-[9px] self-start shadow"
                        style={{ backgroundColor: box.color || "#06b6d4" }}
                      >
                        {box.label}
                      </span>

                      {box.suspiciousActivity && (
                        <span className="bg-red-600 text-white text-[9px] px-1 py-0.5 rounded self-end font-mono animate-bounce shadow">
                          {box.suspiciousActivity}
                        </span>
                      )}
                    </div>
                  ))}

                {/* Top Info Bar */}
                <div className="absolute top-2 left-2 right-2 flex items-center justify-between text-[11px] font-mono text-white bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-cyan-300">{cam.id}</span>
                    <span className="text-slate-300 truncate max-w-[150px]">
                      {cam.location}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-emerald-400 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                      <span>{cam.fps} FPS</span>
                    </span>
                    <span className="text-slate-400">|</span>
                    <span className="text-slate-300">{cam.type}</span>
                  </div>
                </div>

                {/* Recording Indicator */}
                {isRecording && (
                  <div className="absolute top-10 left-2 bg-red-600 text-white font-mono text-[10px] font-bold px-2 py-0.5 rounded flex items-center space-x-1.5 animate-pulse shadow">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    <span>REC {recordingSeconds}s</span>
                  </div>
                )}

                {/* Active Alerts Badge */}
                {cam.activeAlertCount > 0 && (
                  <div className="absolute bottom-2 left-2 bg-red-600/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1.5 shadow-lg border border-red-400/50 animate-pulse">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>{cam.activeAlertCount} DETECTED RISKS</span>
                  </div>
                )}
              </div>

              {/* Bottom Control Toolbar */}
              <div className="p-2.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs">
                {/* Camera Name */}
                <div className="truncate max-w-[180px]">
                  <p className="font-semibold text-slate-200 truncate">
                    {cam.name}
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono">
                    {cam.resolution} • {cam.bitrateKbps} Kbps
                  </p>
                </div>

                {/* Control Action Buttons */}
                <div className="flex items-center space-x-1">
                  {/* Play/Pause */}
                  <button
                    onClick={() =>
                      setIsPaused((prev) => ({
                        ...prev,
                        [cam.id]: !prev[cam.id],
                      }))
                    }
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition"
                    title={paused ? "Resume Feed" : "Pause Feed"}
                  >
                    {paused ? (
                      <Play className="w-3.5 h-3.5" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {/* Record Video */}
                  <button
                    onClick={() => {
                      if (isRecording) {
                        setRecordingCamId(null);
                        alert(`Recorded clip for ${cam.name} saved.`);
                      } else {
                        setRecordingCamId(cam.id);
                      }
                    }}
                    className={`p-1.5 rounded-lg transition ${
                      isRecording
                        ? "bg-red-600 text-white animate-pulse"
                        : "bg-slate-800 hover:bg-slate-700 text-slate-300"
                    }`}
                    title={isRecording ? "Stop Recording" : "Record Video Clip"}
                  >
                    <Square className="w-3.5 h-3.5" />
                  </button>

                  {/* Snapshot */}
                  <button
                    onClick={() => handleCaptureSnapshot(cam)}
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition"
                    title="Capture High-Res Evidence Snapshot"
                  >
                    <CameraIcon className="w-3.5 h-3.5" />
                  </button>

                  {/* Zoom In/Out */}
                  <button
                    onClick={() =>
                      setZoomLevels((prev) => ({
                        ...prev,
                        [cam.id]: Math.min((prev[cam.id] || 1) + 0.25, 2.5),
                      }))
                    }
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() =>
                      setZoomLevels((prev) => ({
                        ...prev,
                        [cam.id]: Math.max((prev[cam.id] || 1) - 0.25, 1),
                      }))
                    }
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>

                  {/* Report Incident */}
                  <button
                    onClick={() => onReportIncidentFromFeed(cam)}
                    className="p-1.5 bg-red-600/30 hover:bg-red-600/50 text-red-300 border border-red-500/40 rounded-lg transition"
                    title="Log Security Incident"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Focus Camera Detailed Panel */}
      {selectedCam && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              <span>Camera Control & Health Diagnostics ({selectedCam.name})</span>
            </h3>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2.5 py-0.5 rounded-full">
              Status: {selectedCam.status}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <p className="text-slate-400">Stream Protocol</p>
              <p className="text-white font-bold mt-1">{selectedCam.type}</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <p className="text-slate-400">Stream Latency</p>
              <p className="text-cyan-400 font-bold mt-1">{selectedCam.latencyMs} ms</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <p className="text-slate-400">Bitrate</p>
              <p className="text-indigo-300 font-bold mt-1">{selectedCam.bitrateKbps} Kbps</p>
            </div>
            <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
              <p className="text-slate-400">Active Bounding Boxes</p>
              <p className="text-amber-300 font-bold mt-1">{selectedCam.boxes.length} Objects</p>
            </div>
          </div>
        </div>
      )}

      {/* Insert Custom RTSP / IP Camera Stream Modal */}
      {showInsertModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl border border-blue-500/30">
                  <Link className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  Insert Live RTSP / IP CCTV Stream
                </h3>
              </div>
              <button
                onClick={() => setShowInsertModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCustomStream} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-slate-300 mb-1 font-semibold">
                  RTSP / HTTP Camera Stream URL *
                </label>
                <input
                  type="text"
                  required
                  placeholder="rtsp://admin:pass@192.168.1.108:554/live/ch0 or https://..."
                  value={streamUrl}
                  onChange={(e) => setStreamUrl(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-100 focus:outline-none focus:border-blue-500 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Camera Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Platform 4 North Concourse"
                    value={streamName}
                    onChange={(e) => setStreamName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1 font-semibold">Station Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Sector B Escalator"
                    value={streamLocation}
                    onChange={(e) => setStreamLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>

              {/* Presets */}
              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800/80 space-y-2">
                <p className="text-[11px] text-slate-400 font-bold">Quick Sample Presets:</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStreamUrl("rtsp://10.0.12.44:554/cam01/live");
                      setStreamName("Platform 1 Ticket Counter HD");
                      setStreamLocation("Main Concourse Gate A");
                    }}
                    className="text-[10px] bg-slate-900 hover:bg-slate-800 text-blue-300 border border-blue-500/30 px-2.5 py-1 rounded-lg transition"
                  >
                    Ticket Counter RTSP
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStreamUrl("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4");
                      setStreamName("Platform 3 Track Line Stream");
                      setStreamLocation("Platform 3 Track West");
                    }}
                    className="text-[10px] bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-lg transition"
                  >
                    Track Line Stream
                  </button>
                </div>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowInsertModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition shadow-[0_0_15px_rgba(37,99,235,0.4)] flex items-center space-x-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Connect Stream</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
