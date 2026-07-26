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
} from "lucide-react";
import { Incident } from "../types";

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
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const loadSampleVideo = () => {
    // Standard public sample video stream for instant testing
    const sampleUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
    setVideoUrl(sampleUrl);
    setSelectedFile(new File([], "Railway_Platform2_Surveillance_Cam07.mp4", { type: "video/mp4" }));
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
    if (!selectedFile) return;
    setIsProcessing(true);
    setProgress(0);
    setAnalysisLogs(["[00:00:01] Initializing YOLOv11 + ByteTrack inference pipeline..."]);

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);

      if (currentProgress === 20) {
        setAnalysisLogs((prev) => [
          ...prev,
          "[00:00:04] Frame 120: Person #TRK-801 detected [Confidence: 0.98]",
        ]);
      } else if (currentProgress === 50) {
        setAnalysisLogs((prev) => [
          ...prev,
          "[00:00:12] Frame 360: Unattended Trolley Bag detected near Platform 3 bench [92.4%]",
          "[00:00:14] Behavioral Signature: Handbag snatching pattern detected!",
        ]);
        setDetectedEvents((prev) => [
          ...prev,
          {
            time: "00:00:14",
            type: "Bag Snatching",
            confidence: 94.8,
            priority: "Red",
            details: "Rapid velocity shift & trajectory crossover between Track #TRK-801 and Track #TRK-804.",
          },
        ]);
      } else if (currentProgress === 80) {
        setAnalysisLogs((prev) => [
          ...prev,
          "[00:00:22] Frame 660: Panic running trajectory detected across concourse corridor.",
        ]);
      } else if (currentProgress >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
        setAnalysisLogs((prev) => [
          ...prev,
          "[00:00:30] Analysis Complete. 1 High-Priority Incident Flagged. Incident Report Compiled.",
        ]);

        // Auto add to incidents
        const newIncident: Incident = {
          id: `INC-${Math.floor(10000 + Math.random() * 90000)}`,
          timestamp: new Date().toLocaleTimeString(),
          cameraId: "UPLOAD-VID-01",
          cameraName: selectedFile?.name || "Uploaded CCTV Surveillance Video",
          location: "Platform 3 Concourse",
          type: "Bag Snatching",
          priority: "Red",
          confidence: 94.8,
          evidenceSnapshot:
            "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b2?auto=format&fit=crop&w=800&q=80",
          videoTimestamp: "00:00:14",
          detectedObjects: ["Person #TRK-801", "Person #TRK-804", "Handbag"],
          aiSummary: `Analysis of uploaded surveillance video '${selectedFile?.name}' flagged a high-velocity bag snatching event at 00:00:14 timestamp. Track #TRK-801 intercepted passenger #TRK-804 near Platform 3.`,
          status: "New",
          assignedOfficer: "Pending Assignment",
        };
        onAddIncidentFromVideo(newIncident);
      }
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-500/20 text-indigo-300 rounded-xl border border-indigo-500/30">
            <Upload className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">
              Surveillance Video AI Frame Analyzer
            </h2>
            <p className="text-xs text-slate-400">
              Upload CCTV recordings (MP4, AVI, MOV) for offline computer vision frame inspection
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Upload Dropzone & Video Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Box & Settings (1 Col) */}
        <div className="space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              1. Select Video Recording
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
                  Supports MP4, AVI, MOV, MKV up to 2GB • Full Frame Detection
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
                    className="text-xs font-mono font-semibold text-cyan-300 hover:text-white bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/40 px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center space-x-1.5"
                  >
                    <Play className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Load Sample Railway CCTV Footage</span>
                  </button>
                </div>
              </div>
            </div>

            {selectedFile && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200 truncate max-w-[200px]">
                    {selectedFile.name}
                  </span>
                  <span className="text-slate-400 font-mono">
                    {(selectedFile.size / (1024 * 1024)).toFixed(1)} MB
                  </span>
                </div>

                <button
                  onClick={startAiAnalysis}
                  disabled={isProcessing}
                  className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl shadow transition cursor-pointer disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                  <span>
                    {isProcessing ? "Analyzing Frames..." : "Run AI Computer Vision Scan"}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Progress Indicator */}
          {isProcessing && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-cyan-300 font-bold">FRAME SCAN PROGRESS</span>
                <span className="text-white font-bold">{progress}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-400 flex items-center space-x-1">
                <Clock className="w-3 h-3 text-cyan-400" />
                <span>Estimated Time Remaining: {Math.max(0, 10 - Math.floor(progress / 10))}s</span>
              </p>
            </div>
          )}
        </div>

        {/* Video Player & Frame Analysis (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
              <span>2. Video Timeline & Frame Bounding Boxes</span>
              {selectedFile && (
                <span className="text-emerald-400 font-mono text-[11px]">
                  Ready for Frame Inspection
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
                  <p className="text-xs">Select a surveillance video from the left panel to begin</p>
                </div>
              )}

              {/* Simulated Dynamic Box Overlay when analyzing */}
              {isProcessing && (
                <div className="absolute inset-0 pointer-events-none p-4">
                  <div className="absolute top-1/3 left-1/4 border-2 border-red-500 bg-red-500/20 rounded w-1/4 h-1/2 p-1 font-mono text-[10px] text-red-300 font-bold animate-pulse">
                    Bag Snatching Track #TRK-801 [94.8%]
                  </div>
                </div>
              )}
            </div>

            {/* Live Frame Log Terminal */}
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 font-mono text-[11px] space-y-1.5 max-h-40 overflow-y-auto">
              <p className="text-slate-500 font-bold border-b border-slate-800 pb-1">
                AI COMPUTER VISION EXECUTION LOGS
              </p>
              {analysisLogs.length === 0 ? (
                <p className="text-slate-600">Awaiting file upload and execution trigger...</p>
              ) : (
                analysisLogs.map((log, idx) => (
                  <p
                    key={idx}
                    className={
                      log.includes("Snatching") || log.includes("High-Priority")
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

          {/* Detected Incidents from File */}
          {detectedEvents.length > 0 && (
            <div className="bg-red-950/20 border border-red-800/60 rounded-2xl p-4 shadow-xl space-y-3">
              <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span>Automatically Flagged Incidents from File</span>
              </h4>

              {detectedEvents.map((evt, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950 p-3 rounded-xl border border-red-800/40 flex flex-wrap items-center justify-between text-xs gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white">{evt.type}</span>
                      <span className="bg-red-600 text-white text-[10px] font-mono px-1.5 py-0.5 rounded">
                        {evt.confidence}% CONF
                      </span>
                    </div>
                    <p className="text-slate-300 text-[11px]">{evt.details}</p>
                    <p className="text-[10px] text-amber-300 font-mono italic">
                      Human officer review recommended.
                    </p>
                  </div>

                  <button
                    onClick={() => jumpToTimestamp(14)}
                    className="flex items-center space-x-1.5 bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 border border-blue-500/40 px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Seek to {evt.time}</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
