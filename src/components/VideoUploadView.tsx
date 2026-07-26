import React, { useState, useRef } from "react";
import {
  Upload,
  Play,
  Pause,
  Film,
  Sparkles,
  FileVideo,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileSpreadsheet,
  Download,
  RotateCcw,
  Eye,
  Maximize2,
  X,
  Search,
  ShieldAlert,
  Zap,
} from "lucide-react";
import { Incident } from "../types";

interface ExtractedFrame {
  id: string;
  frameNumber: number;
  timestampSeconds: number;
  timeString: string;
  thumbnailUrl: string;
  detectionType?: string;
  confidence?: number;
  priority?: "Red" | "Yellow" | "Green";
  detectedObjectsCount: number;
  detectedObjects: string[];
  aiNotes: string;
}

interface VideoUploadViewProps {
  onAddIncidentFromVideo: (newInc: Incident) => void;
}

export const VideoUploadView: React.FC<VideoUploadViewProps> = ({
  onAddIncidentFromVideo,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [inputVideoUrl, setInputVideoUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [analysisLogs, setAnalysisLogs] = useState<string[]>([]);
  const [detectedEvents, setDetectedEvents] = useState<any[]>([]);
  const [extractedFrames, setExtractedFrames] = useState<ExtractedFrame[]>([]);
  const [selectedFrame, setSelectedFrame] = useState<ExtractedFrame | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeFrameFilter, setActiveFrameFilter] = useState<"All" | "Alerts Only">("All");

  const videoRef = useRef<HTMLVideoElement>(null);

  // Sample Frames Generator for instant demo or uploaded video inspection
  const mockFramesData: ExtractedFrame[] = [
    {
      id: "FRM-001",
      frameNumber: 60,
      timestampSeconds: 2,
      timeString: "00:00:02",
      thumbnailUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b2?auto=format&fit=crop&w=600&q=80",
      detectedObjectsCount: 14,
      detectedObjects: ["Person #TRK-101", "Person #TRK-102", "Luggage Trolley"],
      aiNotes: "Normal crowd velocity flow across Platform 2 concourse.",
    },
    {
      id: "FRM-002",
      frameNumber: 150,
      timestampSeconds: 5,
      timeString: "00:00:05",
      thumbnailUrl: "https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&w=600&q=80",
      detectionType: "Suspicious Loitering",
      confidence: 88.4,
      priority: "Yellow",
      detectedObjectsCount: 8,
      detectedObjects: ["Person #TRK-108", "Stationary Backpack"],
      aiNotes: "Subject loitering stationary near restricted electrical cabinet for >180s.",
    },
    {
      id: "FRM-003",
      frameNumber: 300,
      timestampSeconds: 10,
      timeString: "00:00:10",
      thumbnailUrl: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b2?auto=format&fit=crop&w=600&q=80",
      detectedObjectsCount: 22,
      detectedObjects: ["Person #TRK-201", "Bench", "Handbag"],
      aiNotes: "Standard boarding queue movement near Platform 3 West Gate.",
    },
    {
      id: "FRM-004",
      frameNumber: 420,
      timestampSeconds: 14,
      timeString: "00:00:14",
      thumbnailUrl: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80",
      detectionType: "Bag Snatching",
      confidence: 94.8,
      priority: "Red",
      detectedObjectsCount: 5,
      detectedObjects: ["Person #TRK-801", "Person #TRK-804", "Snatched Handbag"],
      aiNotes: "High-velocity trajectory crossover & handbag snatching pattern detected.",
    },
    {
      id: "FRM-005",
      frameNumber: 540,
      timestampSeconds: 18,
      timeString: "00:00:18",
      thumbnailUrl: "https://images.unsplash.com/photo-1517649763962-0c623266010b?auto=format&fit=crop&w=600&q=80",
      detectionType: "Panic Running",
      confidence: 91.2,
      priority: "Yellow",
      detectedObjectsCount: 19,
      detectedObjects: ["Person #TRK-801 (Suspect)", "Crowd Group"],
      aiNotes: "Rapid sprint trajectory against general crowd direction.",
    },
    {
      id: "FRM-006",
      frameNumber: 720,
      timestampSeconds: 24,
      timeString: "00:00:24",
      thumbnailUrl: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80",
      detectionType: "Unauthorized Track Crossing",
      confidence: 96.5,
      priority: "Red",
      detectedObjectsCount: 3,
      detectedObjects: ["Person #TRK-801", "Railway Track #3"],
      aiNotes: "Individual leaped platform barrier onto live rail track line.",
    },
  ];

  const loadSampleVideo = () => {
    const sampleUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
    setVideoUrl(sampleUrl);
    setSelectedFile(new File([], "Railway_Platform2_Surveillance_Cam07.mp4", { type: "video/mp4" }));
    setExtractedFrames(mockFramesData);
    resetAnalysis();
  };

  const jumpToTimestamp = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const resetAnalysis = () => {
    setIsProcessing(false);
    setProgress(0);
    setAnalysisLogs([]);
    setDetectedEvents([]);
  };

  const startAiAnalysis = () => {
    if (!selectedFile && !videoUrl) return;
    setIsProcessing(true);
    setProgress(0);
    setExtractedFrames([]);
    setAnalysisLogs(["[00:00:01] Initializing YOLOv11 + ByteTrack frame extraction engine..."]);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 15;
      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);

      if (currentProgress === 15) {
        setAnalysisLogs((prev) => [
          ...prev,
          "[00:00:02] Frame 60 extracted: 14 Persons tracked. Velocity normal.",
        ]);
        setExtractedFrames([mockFramesData[0]]);
      } else if (currentProgress === 45) {
        setAnalysisLogs((prev) => [
          ...prev,
          "[00:00:05] Frame 150: Anomaly Flagged - Suspicious Loitering [88.4%]",
          "[00:00:10] Frame 300 extracted: Platform 3 boarding crowd normal.",
        ]);
        setExtractedFrames([mockFramesData[0], mockFramesData[1], mockFramesData[2]]);
      } else if (currentProgress === 75) {
        setAnalysisLogs((prev) => [
          ...prev,
          "[00:00:14] Frame 420: CRITICAL ALERT - Bag Snatching pattern detected [94.8%]",
          "[00:00:18] Frame 540: Panic running trajectory tracked toward Track #3.",
        ]);
        setDetectedEvents([
          {
            time: "00:00:14",
            type: "Bag Snatching",
            confidence: 94.8,
            priority: "Red",
            details: "Rapid velocity shift & handbag snatching between Person #TRK-801 and Person #TRK-804.",
          },
          {
            time: "00:00:24",
            type: "Unauthorized Track Crossing",
            confidence: 96.5,
            priority: "Red",
            details: "Individual jumped platform safety barrier onto live track line.",
          },
        ]);
        setExtractedFrames([
          mockFramesData[0],
          mockFramesData[1],
          mockFramesData[2],
          mockFramesData[3],
          mockFramesData[4],
        ]);
      } else if (currentProgress >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
        setExtractedFrames(mockFramesData);
        setAnalysisLogs((prev) => [
          ...prev,
          "[00:00:30] Analysis Complete. 6 Frames Extracted, 2 High-Priority Incidents Flagged.",
        ]);

        // Auto compile incident
        const newIncident: Incident = {
          id: `INC-${Math.floor(10000 + Math.random() * 90000)}`,
          timestamp: new Date().toLocaleTimeString(),
          cameraId: "UPLOAD-VID-01",
          cameraName: selectedFile?.name || "Uploaded CCTV Video Recording",
          location: "Platform 3 Concourse & Track 3",
          type: "Bag Snatching",
          priority: "Red",
          confidence: 95.6,
          evidenceSnapshot:
            "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80",
          videoTimestamp: "00:00:14",
          detectedObjects: ["Person #TRK-801", "Person #TRK-804", "Snatched Bag", "Track 3"],
          aiSummary: `Computer vision scan of surveillance recording flagged a high-severity bag snatching incident at 00:00:14 followed by unauthorized track crossing at 00:00:24. Human officer review recommended.`,
          status: "New",
          assignedOfficer: "Pending Assignment",
        };
        onAddIncidentFromVideo(newIncident);
      }
    }, 450);
  };

  const filteredFrames =
    activeFrameFilter === "Alerts Only"
      ? extractedFrames.filter((f) => f.detectionType)
      : extractedFrames;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-500/20 text-indigo-300 rounded-xl border border-indigo-500/30 shadow-[0_0_12px_rgba(99,102,241,0.3)]">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
              Surveillance Video AI Frame Analyzer & Extraction Pipeline
            </h2>
            <p className="text-xs text-slate-400 font-medium">
              Upload CCTV recordings (MP4, AVI, MOV, MKV) for offline frame extraction, bounding box overlay, and timeline generation
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Upload Controls & Video Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Box & Settings (1 Col) */}
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center justify-between">
              <span>1. Select Video Recording</span>
              <span className="text-[10px] text-indigo-400">YOLOv11 Pipeline</span>
            </h3>

            {/* Dropzone */}
            <div className="border-2 border-dashed border-slate-700 hover:border-cyan-500 bg-slate-950/60 rounded-xl p-5 flex flex-col items-center justify-center text-center transition space-y-3">
              <label className="cursor-pointer flex flex-col items-center">
                <input
                  type="file"
                  accept="video/mp4,video/avi,video/quicktime,video/x-matroska"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      const file = e.target.files[0];
                      setSelectedFile(file);
                      setVideoUrl(URL.createObjectURL(file));
                      setExtractedFrames(mockFramesData);
                      resetAnalysis();
                    }
                  }}
                  className="hidden"
                />
                <FileVideo className="w-10 h-10 text-cyan-400 mb-2 animate-bounce" />
                <p className="text-xs font-bold text-slate-200">
                  Drag & drop surveillance file or <span className="text-cyan-400 underline">Browse</span>
                </p>
                <p className="text-[10px] text-slate-500 mt-1">
                  Supports MP4, AVI, MOV, MKV up to 2GB • Full Frame Extraction
                </p>
              </label>

              <div className="pt-2 border-t border-slate-800/80 w-full space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="url"
                    placeholder="Or paste video URL (https://.../cctv.mp4)"
                    value={inputVideoUrl}
                    onChange={(e) => setInputVideoUrl(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (inputVideoUrl.trim()) {
                        setVideoUrl(inputVideoUrl.trim());
                        setSelectedFile(
                          new File([], "Inserted_Network_Video_Stream.mp4", {
                            type: "video/mp4",
                          })
                        );
                        setExtractedFrames(mockFramesData);
                        resetAnalysis();
                      }
                    }}
                    className="bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 border border-indigo-500/40 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition shrink-0 cursor-pointer"
                  >
                    Insert URL
                  </button>
                </div>

                <div className="flex items-center justify-center space-x-2 pt-1">
                  <button
                    type="button"
                    onClick={loadSampleVideo}
                    className="text-xs font-mono font-semibold text-cyan-300 hover:text-white bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/40 px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center space-x-1.5 shadow-[0_0_10px_rgba(37,99,235,0.2)]"
                  >
                    <Play className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Load Sample Railway CCTV Footage</span>
                  </button>
                </div>
              </div>
            </div>

            {(selectedFile || videoUrl) && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200 truncate max-w-[200px] font-mono">
                    {selectedFile?.name || "Sample_Surveillance_Stream.mp4"}
                  </span>
                  <span className="text-slate-400 font-mono">
                    {selectedFile?.size ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB` : "Stream Feed"}
                  </span>
                </div>

                <button
                  onClick={startAiAnalysis}
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.3)] transition cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
                  <span>
                    {isProcessing ? "Extracting & Analyzing Frames..." : "Run AI Computer Vision Scan"}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Progress Indicator */}
          {isProcessing && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-cyan-300 font-bold">FRAME EXTRACTION PROGRESS</span>
                <span className="text-white font-bold">{progress}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-400 flex items-center space-x-1 font-mono">
                <Clock className="w-3 h-3 text-cyan-400" />
                <span>ETA Remaining: {Math.max(0, 8 - Math.floor(progress / 12))}s • Extracting 30 FPS</span>
              </p>
            </div>
          )}
        </div>

        {/* Video Player & Frame Analysis (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center justify-between">
              <span>2. Video Timeline & Frame Inspection Player</span>
              {(selectedFile || videoUrl) && (
                <span className="text-emerald-400 font-mono text-[11px] flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Ready for Frame Inspection</span>
                </span>
              )}
            </h3>

            <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center">
              {videoUrl ? (
                <video
                  ref={videoRef}
                  src={videoUrl}
                  controls
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center p-6 text-slate-500 space-y-2">
                  <Film className="w-12 h-12 mx-auto text-slate-700" />
                  <p className="text-xs font-mono">Select or load a surveillance video from the left panel to begin</p>
                </div>
              )}

              {/* Simulated Dynamic Box Overlay when analyzing */}
              {isProcessing && (
                <div className="absolute inset-0 pointer-events-none p-4">
                  <div className="absolute top-1/3 left-1/4 border-2 border-red-500 bg-red-500/20 rounded w-1/3 h-1/2 p-1 font-mono text-[10px] text-red-300 font-bold animate-pulse">
                    Bag Snatching Track #TRK-801 [94.8%]
                  </div>
                </div>
              )}
            </div>

            {/* Live Frame Log Terminal */}
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 font-mono text-[11px] space-y-1.5 max-h-36 overflow-y-auto">
              <p className="text-slate-500 font-bold border-b border-slate-800 pb-1 flex items-center justify-between">
                <span>AI COMPUTER VISION EXECUTION LOGS</span>
                <span>YOLOv11 Inference</span>
              </p>
              {analysisLogs.length === 0 ? (
                <p className="text-slate-600">Awaiting video upload and computer vision execution trigger...</p>
              ) : (
                analysisLogs.map((log, idx) => (
                  <p
                    key={idx}
                    className={
                      log.includes("CRITICAL") || log.includes("ALERT")
                        ? "text-red-400 font-bold"
                        : log.includes("Complete")
                        ? "text-emerald-400 font-bold"
                        : "text-slate-300"
                    }
                  >
                    {log}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Extracted Frames Filmstrip Gallery */}
      {extractedFrames.length > 0 && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl border border-blue-500/30">
                <Film className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  Extracted Frames Gallery ({extractedFrames.length} Frames Sampled)
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  Click any frame thumbnail to seek the video player directly to that timestamp or inspect bounding boxes
                </p>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center bg-slate-950 p-1 border border-slate-800 rounded-xl space-x-1 text-xs font-mono">
              <button
                onClick={() => setActiveFrameFilter("All")}
                className={`px-3 py-1 rounded-lg font-bold transition cursor-pointer ${
                  activeFrameFilter === "All"
                    ? "bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.4)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                All Frames ({extractedFrames.length})
              </button>
              <button
                onClick={() => setActiveFrameFilter("Alerts Only")}
                className={`px-3 py-1 rounded-lg font-bold transition cursor-pointer ${
                  activeFrameFilter === "Alerts Only"
                    ? "bg-red-600 text-white shadow-[0_0_10px_rgba(220,38,38,0.4)]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Flagged Alerts ({extractedFrames.filter((f) => f.detectionType).length})
              </button>
            </div>
          </div>

          {/* Filmstrip Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {filteredFrames.map((frame) => (
              <div
                key={frame.id}
                onClick={() => {
                  jumpToTimestamp(frame.timestampSeconds);
                  setSelectedFrame(frame);
                }}
                className={`group relative bg-slate-950 rounded-xl border overflow-hidden cursor-pointer transition-all duration-200 hover:scale-[1.03] ${
                  frame.priority === "Red"
                    ? "border-red-500 shadow-[0_0_12px_rgba(239,68,68,0.3)]"
                    : frame.priority === "Yellow"
                    ? "border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.2)]"
                    : "border-slate-800 hover:border-blue-500/60"
                }`}
              >
                {/* Thumbnail Image */}
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img
                    src={frame.thumbnailUrl}
                    alt={frame.id}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/40"></div>

                  {/* Timestamp Tag */}
                  <span className="absolute top-1.5 left-1.5 bg-black/80 text-cyan-300 border border-slate-700/80 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold">
                    {frame.timeString}
                  </span>

                  {/* Detection Badge */}
                  {frame.detectionType && (
                    <span
                      className={`absolute bottom-1.5 left-1.5 right-1.5 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded truncate flex items-center justify-between ${
                        frame.priority === "Red" ? "bg-red-600" : "bg-amber-600"
                      }`}
                    >
                      <span className="truncate">{frame.detectionType}</span>
                      <span>{frame.confidence}%</span>
                    </span>
                  )}
                </div>

                <div className="p-2 space-y-1 text-[10px] font-mono">
                  <div className="flex justify-between text-slate-400">
                    <span>Frame #{frame.frameNumber}</span>
                    <span className="text-slate-300 font-bold">{frame.detectedObjectsCount} Objects</span>
                  </div>
                  <div className="flex items-center text-blue-400 group-hover:underline font-semibold">
                    <Play className="w-3 h-3 mr-1" />
                    <span>Jump to Video</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Auto Incident Timeline & Flagged Alerts */}
      {detectedEvents.length > 0 && (
        <div className="bg-red-950/20 border border-red-800/60 rounded-2xl p-5 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider font-mono flex items-center space-x-2">
              <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
              <span>Interactive Incident Timeline Flagged From Video Scan</span>
            </h4>
            <span className="text-[10px] font-mono bg-red-600/20 text-red-300 border border-red-500/30 px-2.5 py-0.5 rounded-full font-bold">
              Human Review Required
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {detectedEvents.map((evt, idx) => (
              <div
                key={idx}
                className="bg-slate-950 p-3.5 rounded-xl border border-red-800/50 flex flex-col justify-between space-y-2"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white text-xs font-mono">{evt.type}</span>
                    <span className="bg-red-600 text-white text-[10px] font-mono px-2 py-0.5 rounded font-bold">
                      {evt.confidence}% CONFIDENCE
                    </span>
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed">{evt.details}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                  <span className="text-[10px] text-amber-300 font-mono italic">
                    Flagged for Officer Decision Support
                  </span>
                  <button
                    onClick={() => jumpToTimestamp(evt.time === "00:00:14" ? 14 : 24)}
                    className="flex items-center space-x-1.5 bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 border border-blue-500/40 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Seek Video ({evt.time})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Frame Inspector Modal */}
      {selectedFrame && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl border border-blue-500/30">
                  <Maximize2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                    Frame Inspector — {selectedFrame.id} ({selectedFrame.timeString})
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">Frame #{selectedFrame.frameNumber}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedFrame(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-slate-800">
              <img
                src={selectedFrame.thumbnailUrl}
                alt={selectedFrame.id}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-black/80 border border-slate-700 px-2.5 py-1 rounded text-xs font-mono text-cyan-300 font-bold">
                {selectedFrame.timeString} • Frame #{selectedFrame.frameNumber}
              </div>

              {selectedFrame.detectionType && (
                <div className="absolute top-3 right-3 bg-red-600 text-white font-mono text-xs font-bold px-3 py-1 rounded shadow-lg">
                  {selectedFrame.detectionType} ({selectedFrame.confidence}%)
                </div>
              )}
            </div>

            <div className="space-y-2 text-xs font-mono">
              <p className="text-slate-200 font-bold">AI Computer Vision Summary:</p>
              <p className="text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                {selectedFrame.aiNotes}
              </p>

              <div className="pt-2 flex flex-wrap justify-between items-center gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-slate-400">Detected Entities:</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedFrame.detectedObjects.map((obj, i) => (
                      <span
                        key={i}
                        className="bg-slate-800 text-blue-300 border border-slate-700 px-2 py-0.5 rounded text-[10px]"
                      >
                        {obj}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    jumpToTimestamp(selectedFrame.timestampSeconds);
                    setSelectedFrame(null);
                  }}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded-xl transition shadow-[0_0_12px_rgba(37,99,235,0.4)] flex items-center space-x-2 cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>Seek Video Player Here</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

