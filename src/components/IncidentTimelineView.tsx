import React, { useState } from "react";
import {
  AlertTriangle,
  Filter,
  Search,
  Sparkles,
  CheckCircle2,
  Clock,
  UserCheck,
  FileText,
  Download,
  Eye,
  Camera,
  RefreshCw,
} from "lucide-react";
import { Incident, IncidentStatus, PriorityLevel } from "../types";

interface IncidentTimelineViewProps {
  incidents: Incident[];
  onSelectIncident: (inc: Incident) => void;
  onUpdateStatus: (id: string, newStatus: IncidentStatus, notes?: string) => void;
  onGenerateAiSummary: (inc: Incident) => Promise<string>;
  onExportReportModal: (inc: Incident) => void;
}

export const IncidentTimelineView: React.FC<IncidentTimelineViewProps> = ({
  incidents,
  onSelectIncident,
  onUpdateStatus,
  onGenerateAiSummary,
  onExportReportModal,
}) => {
  const [filterPriority, setFilterPriority] = useState<string>("All");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isGeneratingMap, setIsGeneratingMap] = useState<Record<string, boolean>>({});

  const filteredIncidents = incidents.filter((inc) => {
    const matchesPriority =
      filterPriority === "All" || inc.priority === filterPriority;
    const matchesStatus =
      filterStatus === "All" || inc.status === filterStatus;
    const matchesSearch =
      searchQuery === "" ||
      inc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.cameraName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.aiSummary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPriority && matchesStatus && matchesSearch;
  });

  const handleGenerateAiSummaryClick = async (e: React.MouseEvent, inc: Incident) => {
    e.stopPropagation();
    setIsGeneratingMap((prev) => ({ ...prev, [inc.id]: true }));
    try {
      await onGenerateAiSummary(inc);
    } finally {
      setIsGeneratingMap((prev) => ({ ...prev, [inc.id]: false }));
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Filter Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex flex-wrap items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search incidents by type, location, camera, or AI summary..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
          />
        </div>

        {/* Priority Filter */}
        <div className="flex items-center space-x-2 text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-slate-400 font-medium">Priority:</span>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="bg-slate-950 text-cyan-300 font-mono border border-slate-800 rounded-xl px-2.5 py-1.5 focus:outline-none cursor-pointer"
          >
            <option value="All">All Priorities</option>
            <option value="Red">Red (Critical)</option>
            <option value="Orange">Orange (Medium)</option>
            <option value="Yellow">Yellow (Low)</option>
            <option value="Green">Green (Normal)</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-slate-400 font-medium">Status:</span>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-950 text-cyan-300 font-mono border border-slate-800 rounded-xl px-2.5 py-1.5 focus:outline-none cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Under Investigation">Under Investigation</option>
            <option value="Dispatched">Dispatched</option>
            <option value="Resolved">Resolved</option>
            <option value="False Alarm">False Alarm</option>
          </select>
        </div>
      </div>

      {/* Incidents Cards List */}
      <div className="space-y-4">
        {filteredIncidents.length === 0 ? (
          <div className="bg-slate-900 p-8 rounded-2xl text-center text-slate-400 border border-slate-800">
            No incidents found matching your query criteria.
          </div>
        ) : (
          filteredIncidents.map((inc) => {
            const isGenerating = isGeneratingMap[inc.id] || false;

            return (
              <div
                key={inc.id}
                className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 shadow-xl transition space-y-4"
              >
                {/* Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-3">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg uppercase font-mono shadow ${
                        inc.priority === "Red"
                          ? "bg-red-600 text-white"
                          : inc.priority === "Orange"
                          ? "bg-orange-500 text-slate-950"
                          : inc.priority === "Yellow"
                          ? "bg-amber-400 text-slate-950"
                          : "bg-emerald-500 text-slate-950"
                      }`}
                    >
                      {inc.priority}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                        <span>{inc.type}</span>
                        <span className="text-xs font-mono text-cyan-400">
                          ({inc.confidence}% AI Confidence)
                        </span>
                      </h3>
                      <p className="text-xs text-slate-400 font-mono">
                        {inc.cameraName} • {inc.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 text-xs font-mono">
                    <span className="text-slate-400 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{inc.timestamp}</span>
                    </span>
                    <span className="text-slate-700">|</span>
                    <span
                      className={`font-semibold px-2 py-0.5 rounded border ${
                        inc.status === "Resolved"
                          ? "bg-emerald-950/60 text-emerald-300 border-emerald-800"
                          : inc.status === "Dispatched"
                          ? "bg-blue-950/60 text-blue-300 border-blue-800"
                          : "bg-red-950/60 text-red-300 border-red-800 animate-pulse"
                      }`}
                    >
                      {inc.status}
                    </span>
                  </div>
                </div>

                {/* Body: Image Snapshot & AI Summary */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Evidence Image */}
                  <div className="relative aspect-video bg-black rounded-xl overflow-hidden border border-slate-800 group">
                    <img
                      src={inc.evidenceSnapshot}
                      alt="Evidence"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-mono px-2 py-0.5 rounded">
                      Snap: {inc.videoTimestamp}
                    </div>
                  </div>

                  {/* AI Operational Summary Text */}
                  <div className="md:col-span-3 space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center space-x-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Gemini 2.5 Flash Operational Report Summary</span>
                        </span>
                        <button
                          onClick={(e) => handleGenerateAiSummaryClick(e, inc)}
                          disabled={isGenerating}
                          className="text-[11px] text-cyan-400 hover:underline flex items-center space-x-1 font-mono disabled:opacity-50 cursor-pointer"
                        >
                          <RefreshCw
                            className={`w-3 h-3 ${isGenerating ? "animate-spin" : ""}`}
                          />
                          <span>
                            {isGenerating ? "Regenerating..." : "Regenerate AI Report"}
                          </span>
                        </button>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed font-sans bg-slate-950 p-3 rounded-xl border border-slate-800">
                        {inc.aiSummary}
                      </p>
                    </div>

                    {/* Detected Entities & Officer Notes */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-slate-400">Tracked Objects:</span>
                        {inc.detectedObjects.map((obj, i) => (
                          <span
                            key={i}
                            className="bg-slate-800 text-slate-300 font-mono text-[10px] px-2 py-0.5 rounded border border-slate-700"
                          >
                            {obj}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => onExportReportModal(inc)}
                          className="flex items-center space-x-1.5 bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 border border-blue-500/40 text-xs px-3 py-1.5 rounded-xl transition cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-cyan-300" />
                          <span>Export Official Report</span>
                        </button>

                        <select
                          value={inc.status}
                          onChange={(e) =>
                            onUpdateStatus(inc.id, e.target.value as IncidentStatus)
                          }
                          className="bg-slate-950 text-xs text-cyan-300 font-mono border border-slate-800 rounded-xl px-2.5 py-1.5 focus:outline-none cursor-pointer"
                        >
                          <option value="New">Mark: New</option>
                          <option value="Under Investigation">
                            Mark: Under Investigation
                          </option>
                          <option value="Dispatched">Mark: Dispatched</option>
                          <option value="Resolved">Mark: Resolved</option>
                          <option value="False Alarm">Mark: False Alarm</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
