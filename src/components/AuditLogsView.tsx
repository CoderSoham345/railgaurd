import React from "react";
import { Lock, ShieldCheck, UserCheck, KeyRound, Database, FileKey } from "lucide-react";
import { AuditLog, UserRole } from "../types";

interface AuditLogsViewProps {
  logs: AuditLog[];
  currentRole: UserRole;
}

export const AuditLogsView: React.FC<AuditLogsViewProps> = ({
  logs,
  currentRole,
}) => {
  const RBAC_MATRIX = [
    { module: "Live CCTV Feed Monitoring", police: "Full", master: "Full", officer: "Full", admin: "Full" },
    { module: "PTZ Camera Zoom & Controls", police: "Full", master: "Full", officer: "View Only", admin: "Full" },
    { module: "Watchlist Face Verification", police: "Full", master: "View Only", officer: "Restricted", admin: "Full" },
    { module: "Incident Status & Dispatch", police: "Full", master: "Full", officer: "Full", admin: "Full" },
    { module: "Export PDF Official Reports", police: "Full", master: "Full", officer: "Full", admin: "Full" },
    { module: "System AI Engine Config", police: "None", master: "None", officer: "None", admin: "Full" },
  ];

  return (
    <div className="space-y-6">
      {/* Security Status Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center space-x-3">
          <div className="p-3 bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/30">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Session Encryption</p>
            <p className="text-sm font-bold text-white font-mono mt-0.5">TLS 1.3 / AES-256</p>
            <p className="text-[10px] text-emerald-400 mt-0.5">Active Secured Connection</p>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center space-x-3">
          <div className="p-3 bg-cyan-500/20 text-cyan-300 rounded-xl border border-cyan-500/30">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Active RBAC Session</p>
            <p className="text-sm font-bold text-cyan-300 font-mono mt-0.5">{currentRole}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Authenticated Token Active</p>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl flex items-center space-x-3">
          <div className="p-3 bg-indigo-500/20 text-indigo-300 rounded-xl border border-indigo-500/30">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium">Firestore Audit Trail</p>
            <p className="text-sm font-bold text-white font-mono mt-0.5">Immutable Logs</p>
            <p className="text-[10px] text-indigo-300 mt-0.5">Compliance Verified</p>
          </div>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
          <FileKey className="w-4 h-4 text-cyan-400" />
          <span>Real-Time Security Audit Logs</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="py-2.5 px-3">Log ID</th>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">User</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Action</th>
                <th className="py-2.5 px-3">Target</th>
                <th className="py-2.5 px-3">IP Address</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/40 transition">
                  <td className="py-2.5 px-3 text-cyan-300 font-bold">{log.id}</td>
                  <td className="py-2.5 px-3 text-slate-400">{log.timestamp}</td>
                  <td className="py-2.5 px-3 text-white font-semibold">{log.user}</td>
                  <td className="py-2.5 px-3 text-slate-300">{log.role}</td>
                  <td className="py-2.5 px-3 text-indigo-300 font-bold">{log.action}</td>
                  <td className="py-2.5 px-3 text-slate-300">{log.target}</td>
                  <td className="py-2.5 px-3 text-slate-500">{log.ipAddress}</td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        log.status === "Success"
                          ? "bg-emerald-950 text-emerald-300 border border-emerald-800"
                          : "bg-amber-950 text-amber-300 border border-amber-800"
                      }`}
                    >
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RBAC Matrix */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-2">
          <KeyRound className="w-4 h-4 text-purple-400" />
          <span>Role-Based Access Control (RBAC) Permission Matrix</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px]">
                <th className="py-2.5 px-3">Module / Capability</th>
                <th className="py-2.5 px-3 text-cyan-400">Railway Police</th>
                <th className="py-2.5 px-3 text-indigo-300">Station Master</th>
                <th className="py-2.5 px-3 text-emerald-400">Security Officer</th>
                <th className="py-2.5 px-3 text-purple-400">Administrator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {RBAC_MATRIX.map((row, i) => (
                <tr key={i} className="hover:bg-slate-800/40 transition">
                  <td className="py-2.5 px-3 font-semibold text-slate-200">{row.module}</td>
                  <td className="py-2.5 px-3 text-slate-300">{row.police}</td>
                  <td className="py-2.5 px-3 text-slate-300">{row.master}</td>
                  <td className="py-2.5 px-3 text-slate-300">{row.officer}</td>
                  <td className="py-2.5 px-3 text-purple-300 font-bold">{row.admin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
