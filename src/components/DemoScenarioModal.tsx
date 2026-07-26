import React, { useState } from "react";
import {
  Play,
  CheckCircle2,
  AlertTriangle,
  Search,
  ShieldCheck,
  X,
  ArrowRight,
  Sparkles,
  UserCheck,
  FileText,
} from "lucide-react";

interface DemoScenarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToIncidents: () => void;
}

export const DemoScenarioModal: React.FC<DemoScenarioModalProps> = ({
  isOpen,
  onClose,
  onNavigateToIncidents,
}) => {
  const [currentStep, setCurrentStep] = useState(1);

  if (!isOpen) return null;

  const steps = [
    {
      step: 1,
      title: "1. Evening Rush Hour Crowding (18:40)",
      description:
        "Thousands of passengers move through Platform 2 after a major stadium event. CCTV Cameras 1 through 16 stream live feeds at 30 FPS into the YOLOv11 & ByteTrack computer vision pipeline.",
      badge: "Normal Operation",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
    {
      step: 2,
      title: "2. Pickpocket Behavioral Detection (18:42:15)",
      description:
        "Camera 7 (Platform 2 Escalator Bay) detects suspicious hand proximity shifts and tailgating posture from Track #TRK-308 targeting passenger #TRK-309. The system locks on for 42 consecutive frames and triggers a RED Priority Alert.",
      badge: "Red Alert Triggered",
      badgeColor: "bg-red-500/20 text-red-300 border-red-500/30 animate-pulse",
    },
    {
      step: 3,
      title: "3. Multi-Camera Tracking & Watchlist Match Check",
      description:
        "The system continues tracking Track #TRK-308 across Camera 7 and Camera 8. Facial feature vectors are checked against the approved police database, yielding a Potential Match (Anil Varma - 89.4% similarity) with mandatory Human Verification Disclaimer.",
      badge: "Watchlist Match (89.4%)",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    },
    {
      step: 4,
      title: "4. Security Review & Officer Interception",
      description:
        "Railway Police Officer Insp. Rajesh Kumar reviews the evidence snapshot on the command console, verifies the pickpocketing behavior, confirms the match, and dispatches RPF Unit 4 for immediate physical intervention.",
      badge: "Police Dispatched",
      badgeColor: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    },
    {
      step: 5,
      title: "5. Situation Resolved & AI Report Generated",
      description:
        "RPF Unit 4 intercepts the individual on Platform 2. The situation is secured without passenger panic. Gemini 2.5/3.6 Flash automatically compiles an operational incident report containing screenshots, timestamps, officer notes, and response time metrics (1.8 minutes).",
      badge: "Incident Resolved",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-bold rounded-xl shadow-lg">
              <Play className="w-5 h-5 fill-slate-950" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white uppercase tracking-wider">
                Live Evening Rush Hour Scenario Walkthrough
              </h2>
              <p className="text-xs text-slate-400">
                End-to-end computer vision pickpocketing detection, officer dispatch, and AI report workflow
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Tabs */}
        <div className="flex items-center justify-between space-x-1 border-b border-slate-800 pb-3">
          {steps.map((s) => (
            <button
              key={s.step}
              onClick={() => setCurrentStep(s.step)}
              className={`flex-1 py-1.5 text-center font-mono text-xs font-bold rounded-lg transition cursor-pointer ${
                currentStep === s.step
                  ? "bg-blue-600 text-white shadow-md"
                  : currentStep > s.step
                  ? "bg-slate-800 text-emerald-400"
                  : "bg-slate-950 text-slate-500"
              }`}
            >
              Step {s.step}
            </button>
          ))}
        </div>

        {/* Current Step Content */}
        {(() => {
          const activeStepData = steps[currentStep - 1];
          return (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                  <span>{activeStepData.title}</span>
                </h3>
                <span
                  className={`text-[10px] font-bold font-mono px-2.5 py-0.5 rounded-full border ${activeStepData.badgeColor}`}
                >
                  {activeStepData.badge}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {activeStepData.description}
              </p>

              {/* Visual Preview Graphic per step */}
              <div className="relative aspect-video bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b2?auto=format&fit=crop&w=800&q=80"
                  alt="Scenario"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/40"></div>

                {currentStep >= 2 && (
                  <div className="absolute top-1/3 left-1/3 border-2 border-red-500 bg-red-500/20 rounded w-1/3 h-1/2 p-1 font-mono text-[10px] text-red-300 font-bold animate-pulse">
                    Track #TRK-308 (Pickpocket Alert - 94.2%)
                  </div>
                )}

                <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono text-cyan-300 border border-slate-700">
                  Camera 7 - Platform 2 Escalators (18:42:15)
                </div>
              </div>
            </div>
          );
        })()}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
            disabled={currentStep === 1}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl disabled:opacity-40"
          >
            Previous Step
          </button>

          {currentStep < 5 ? (
            <button
              onClick={() => setCurrentStep((prev) => Math.min(5, prev + 1))}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs px-5 py-2 rounded-xl shadow transition cursor-pointer"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => {
                onClose();
                onNavigateToIncidents();
              }}
              className="flex items-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs px-5 py-2 rounded-xl shadow transition cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Open Complete Incident Report</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
