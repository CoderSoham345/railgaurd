import React, { useState } from "react";
import {
  Search,
  ShieldAlert,
  CheckCircle,
  XCircle,
  AlertOctagon,
  UserCheck,
  FileText,
  Clock,
  Lock,
} from "lucide-react";
import { WatchlistMatch } from "../types";

interface WatchlistMatchingViewProps {
  matches: WatchlistMatch[];
  onVerifyMatch: (id: string, status: "Confirmed Match" | "Rejected Match") => void;
}

export const WatchlistMatchingView: React.FC<WatchlistMatchingViewProps> = ({
  matches,
  onVerifyMatch,
}) => {
  const [officerNote, setOfficerNote] = useState("");
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(
    matches[0]?.id || null
  );

  const selectedMatch = matches.find((m) => m.id === selectedMatchId) || matches[0];

  return (
    <div className="space-y-6">
      {/* Strict Law Enforcement Safety Banner */}
      <div className="bg-amber-950/40 border border-amber-600/50 rounded-2xl p-4 shadow-xl flex items-start space-x-3">
        <AlertOctagon className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider font-mono">
            Law Enforcement Safeguard & Responsible AI Policy
          </h3>
          <p className="text-xs text-amber-200/90 leading-relaxed font-medium">
            Potential Incident Verification – Human Review Required. RailGuard AI operates as an automated decision-support tool for authorized Railway Police personnel. Matches are evaluated purely against specific official law enforcement case file IDs and behavioral anomaly logs. The system never uses religion, ethnicity, race, or clothing to infer identity or declare anyone a suspect without manual human verification.
          </p>
        </div>
      </div>

      {/* Main Grid: Matches List & Verification Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (1 Col): Pending Match Cards */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider px-1">
            Active Watchlist Facial Detections
          </h3>

          {matches.map((match) => (
            <div
              key={match.id}
              onClick={() => setSelectedMatchId(match.id)}
              className={`p-3.5 rounded-2xl border transition cursor-pointer flex items-center justify-between shadow-md ${
                selectedMatchId === match.id
                  ? "bg-slate-900 border-cyan-500 shadow-cyan-500/10"
                  : "bg-slate-950 border-slate-800 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center space-x-3">
                <img
                  src={match.detectedImage}
                  alt={match.subjectName}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <p className="text-xs font-bold text-white">{match.subjectName}</p>
                  <p className="text-[10px] text-slate-400 font-mono">
                    Ref ID: {match.policeRefId}
                  </p>
                  <span
                    className={`inline-block mt-1 text-[9px] font-bold px-1.5 py-0.5 rounded font-mono ${
                      match.verifiedStatus === "Confirmed Match"
                        ? "bg-emerald-600 text-white"
                        : match.verifiedStatus === "Rejected Match"
                        ? "bg-slate-800 text-slate-400"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    }`}
                  >
                    {match.verifiedStatus}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold font-mono text-cyan-400">
                  {match.similarityScore}%
                </span>
                <p className="text-[9px] text-slate-400 font-mono">Similarity</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Column (2 Cols): Face Match Comparator */}
        {selectedMatch ? (
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  Biometric Facial Match Inspector
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Police Reference ID: {selectedMatch.policeRefId}
                </p>
              </div>
              <span className="bg-red-950 text-red-300 border border-red-800 text-xs font-bold px-2.5 py-1 rounded-lg">
                {selectedMatch.riskCategory}
              </span>
            </div>

            {/* Side-by-side Image Comparison */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Reference Police Mugshot */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 text-center">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Police Approved Watchlist Photo
                </p>
                <img
                  src={selectedMatch.referenceImage}
                  alt="Reference"
                  className="w-full h-48 object-cover rounded-lg border border-slate-700"
                />
                <p className="text-[11px] text-slate-400">{selectedMatch.subjectName}</p>
              </div>

              {/* Detected Live Frame Snapshot */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 text-center">
                <p className="text-xs font-bold text-cyan-300 uppercase tracking-wider">
                  CCTV Live Frame Detection
                </p>
                <img
                  src={selectedMatch.detectedImage}
                  alt="Detected"
                  className="w-full h-48 object-cover rounded-lg border border-cyan-500/50"
                />
                <p className="text-[11px] text-cyan-300 font-mono font-bold">
                  Similarity Score: {selectedMatch.similarityScore}%
                </p>
              </div>
            </div>

            {/* Warrant & Criminal Record Details */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs">
              <span className="font-bold text-slate-300 uppercase tracking-wider">
                Law Enforcement Record & Modus Operandi
              </span>
              <p className="text-slate-300 leading-relaxed">
                {selectedMatch.lastKnownInfo}
              </p>
            </div>

            {/* Officer Manual Verification Controls */}
            <div className="space-y-3 pt-2">
              <label className="block text-xs font-bold text-slate-300">
                Authorized Officer Verification Notes
              </label>
              <textarea
                value={officerNote}
                onChange={(e) => setOfficerNote(e.target.value)}
                placeholder="Enter verification notes, officer badge number, and dispatch instructions..."
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
                rows={2}
              ></textarea>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() =>
                    onVerifyMatch(selectedMatch.id, "Confirmed Match")
                  }
                  className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs py-2.5 rounded-xl shadow transition cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>CONFIRM MATCH & DISPATCH POLICE</span>
                </button>

                <button
                  onClick={() =>
                    onVerifyMatch(selectedMatch.id, "Rejected Match")
                  }
                  className="flex-1 flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-2.5 rounded-xl border border-slate-700 transition cursor-pointer"
                >
                  <XCircle className="w-4 h-4 text-red-400" />
                  <span>REJECT FALSE POSITIVE</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-2 bg-slate-900 p-8 rounded-2xl text-center text-slate-400">
            Select a watchlist entry to compare
          </div>
        )}
      </div>
    </div>
  );
};
