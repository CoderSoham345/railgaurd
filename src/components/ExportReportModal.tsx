import React from "react";
import { X, FileText, Download, Printer, ShieldCheck, Sparkles } from "lucide-react";
import { Incident } from "../types";

interface ExportReportModalProps {
  incident: Incident | null;
  onClose: () => void;
}

export const ExportReportModal: React.FC<ExportReportModalProps> = ({
  incident,
  onClose,
}) => {
  if (!incident) return null;

  const handleDownloadCsv = () => {
    const csvContent = `data:text/csv;charset=utf-8,Incident ID,Timestamp,Camera ID,Type,Priority,Confidence,Status,Officer,Summary\n${incident.id},${incident.timestamp},${incident.cameraId},"${incident.type}",${incident.priority},${incident.confidence}%,${incident.status},"${incident.assignedOfficer}","${incident.aiSummary.replace(/"/g, '""')}"`;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `RailGuard_Incident_Report_${incident.id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(incident, null, 2));
    const link = document.createElement("a");
    link.setAttribute("href", dataStr);
    link.setAttribute("download", `RailGuard_Incident_Report_${incident.id}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full p-6 shadow-2xl space-y-6 my-8">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-blue-600/30 text-cyan-300 rounded-xl border border-blue-500/40">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white uppercase tracking-wider">
                Official Railway Police Incident Report Document
              </h2>
              <p className="text-xs text-slate-400 font-mono">
                Report Reference ID: {incident.id}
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

        {/* Printable Document Sheet */}
        <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6 text-slate-200 font-sans shadow-inner print:bg-white print:text-black">
          {/* Document Header */}
          <div className="flex justify-between items-start border-b border-slate-800 print:border-black pb-4">
            <div>
              <h3 className="text-lg font-bold tracking-wider text-cyan-300 print:text-black">
                RAILGUARD AI - RAILWAY SECURITY INCIDENT REPORT
              </h3>
              <p className="text-xs text-slate-400 print:text-slate-700">
                Central Terminus Command & Control Division
              </p>
            </div>
            <div className="text-right font-mono text-xs">
              <p className="font-bold text-emerald-400 print:text-emerald-700">STATUS: {incident.status}</p>
              <p className="text-slate-400 print:text-slate-600">Timestamp: {incident.timestamp}</p>
            </div>
          </div>

          {/* Details Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono bg-slate-900 p-3 rounded-xl border border-slate-800 print:bg-slate-100 print:text-black print:border-black">
            <div>
              <p className="text-slate-500 print:text-slate-600">Incident Category</p>
              <p className="font-bold text-white print:text-black mt-1">{incident.type}</p>
            </div>
            <div>
              <p className="text-slate-500 print:text-slate-600">Priority Level</p>
              <p className="font-bold text-red-400 print:text-red-700 mt-1">{incident.priority}</p>
            </div>
            <div>
              <p className="text-slate-500 print:text-slate-600">Camera Source</p>
              <p className="font-bold text-cyan-300 print:text-black mt-1">{incident.cameraName}</p>
            </div>
            <div>
              <p className="text-slate-500 print:text-slate-600">Assigned Officer</p>
              <p className="font-bold text-indigo-300 print:text-black mt-1">{incident.assignedOfficer}</p>
            </div>
          </div>

          {/* Evidence Snapshot */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-300 uppercase tracking-wider print:text-black">
              Primary Evidence Frame Snapshot
            </p>
            <div className="relative aspect-video max-h-56 bg-black rounded-xl overflow-hidden border border-slate-800">
              <img
                src={incident.evidenceSnapshot}
                alt="Evidence"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Gemini AI Operational Summary */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center space-x-1.5 print:text-black">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI Operational Summary (Gemini 2.5 Flash)</span>
            </p>
            <p className="text-xs text-slate-200 leading-relaxed bg-slate-900 p-3 rounded-xl border border-slate-800 print:bg-slate-50 print:text-black print:border-black">
              {incident.aiSummary}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleDownloadCsv}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3.5 py-2 rounded-xl border border-slate-700 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Export CSV</span>
            </button>
            <button
              onClick={handleDownloadJson}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs px-3.5 py-2 rounded-xl border border-slate-700 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-indigo-400" />
              <span>Export JSON</span>
            </button>
          </div>

          <button
            onClick={handlePrintPdf}
            className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs px-5 py-2 rounded-xl shadow transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};
