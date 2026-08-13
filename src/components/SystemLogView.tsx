import React, { useState } from 'react';
import { INITIAL_LOGS } from '../data/portfolioData';
import { LogEntry } from '../types';

export const SystemLogView: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [filterLevel, setFilterLevel] = useState<string>('ALL');

  const filteredLogs = filterLevel === 'ALL'
    ? logs
    : logs.filter((l) => l.level === filterLevel);

  const handleEmitPing = () => {
    const newLog: LogEntry = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      level: 'SUCCESS',
      subsystem: 'DIAG_PING',
      message: `Manual ping response received. Latency: ${Math.floor(Math.random() * 10 + 5)}ms. Memory load: 24%.`,
    };
    setLogs((prev) => [newLog, ...prev]);
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto py-8 px-4 space-y-6">
      {/* Top Banner / System Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-[#122131] border border-[#00dbe9]/30 flex flex-col">
          <span className="font-['JetBrains_Mono'] text-[10px] text-[#00dbe9] uppercase">System Latency</span>
          <span className="font-['Montserrat'] text-xl font-bold text-[#dbfcff] mt-1">11.4 ms</span>
          <span className="text-[10px] text-[#b9cacb] mt-0.5">Optimal Response Time</span>
        </div>

        <div className="p-4 rounded-xl bg-[#122131] border border-[#ebb2ff]/30 flex flex-col">
          <span className="font-['JetBrains_Mono'] text-[10px] text-[#ebb2ff] uppercase">Core Status</span>
          <span className="font-['Montserrat'] text-xl font-bold text-[#ebb2ff] mt-1">NOMINAL</span>
          <span className="text-[10px] text-[#b9cacb] mt-0.5">All 3 Dev Nodes Active</span>
        </div>

        <div className="p-4 rounded-xl bg-[#122131] border border-[#7df4ff]/30 flex flex-col">
          <span className="font-['JetBrains_Mono'] text-[10px] text-[#7df4ff] uppercase">Projects Deployed</span>
          <span className="font-['Montserrat'] text-xl font-bold text-[#dbfcff] mt-1">4 Active</span>
          <span className="text-[10px] text-[#b9cacb] mt-0.5">Fullstack &amp; Logic</span>
        </div>

        <div className="p-4 rounded-xl bg-[#122131] border border-white/10 flex flex-col">
          <span className="font-['JetBrains_Mono'] text-[10px] text-[#b9cacb] uppercase">Security Gate</span>
          <span className="font-['Montserrat'] text-xl font-bold text-[#00dbe9] mt-1">ENCRYPTED</span>
          <span className="text-[10px] text-[#b9cacb] mt-0.5">TLS 1.3 Active</span>
        </div>
      </div>

      {/* Log Terminal Window */}
      <div className="bg-[#051424] border border-[#00dbe9]/30 rounded-2xl overflow-hidden shadow-2xl font-['JetBrains_Mono']">
        {/* Header */}
        <div className="bg-[#122131] px-5 py-3 border-b border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#00dbe9]">history_edu</span>
            <span className="text-xs font-bold text-[#dbfcff]">System Event Log Console</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleEmitPing}
              className="px-3 py-1 rounded bg-[#00dbe9] text-[#002022] font-bold text-xs hover:bg-[#7df4ff] cursor-pointer"
            >
              + Run Diagnostics
            </button>
            <button
              onClick={handleClearLogs}
              className="px-3 py-1 rounded bg-[#1c2b3c] text-[#b9cacb] text-xs hover:text-[#dbfcff] cursor-pointer"
            >
              Clear Console
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="px-5 py-2.5 bg-[#0d1c2d] border-b border-white/5 flex gap-2 text-xs">
          {['ALL', 'INFO', 'SUCCESS', 'EXEC', 'WARN'].map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilterLevel(lvl)}
              className={`px-3 py-0.5 rounded transition-all cursor-pointer ${
                filterLevel === lvl
                  ? 'bg-[#00dbe9] text-[#002022] font-bold'
                  : 'bg-[#1c2b3c] text-[#b9cacb] hover:text-[#dbfcff]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Log Entries */}
        <div className="p-5 h-96 overflow-y-auto space-y-2 text-xs">
          {filteredLogs.length === 0 ? (
            <div className="text-center py-12 text-[#b9cacb]/50">
              No logs matched current filter.
            </div>
          ) : (
            filteredLogs.map((log) => {
              let badgeColor = 'text-[#00dbe9] bg-[#00dbe9]/10 border-[#00dbe9]/30';
              if (log.level === 'SUCCESS') badgeColor = 'text-[#7df4ff] bg-[#7df4ff]/10 border-[#7df4ff]/30';
              if (log.level === 'EXEC') badgeColor = 'text-[#ebb2ff] bg-[#ebb2ff]/10 border-[#ebb2ff]/30';
              if (log.level === 'WARN') badgeColor = 'text-[#ffb4ab] bg-[#ffb4ab]/10 border-[#ffb4ab]/30';

              return (
                <div
                  key={log.id}
                  className="p-3 rounded-lg bg-[#0d1c2d] border border-white/5 flex flex-col sm:flex-row gap-2 sm:gap-4 items-start sm:items-center hover:border-white/10 transition-colors"
                >
                  <span className="text-[#b9cacb]/60 text-[10px] shrink-0 font-mono">
                    [{log.timestamp}]
                  </span>

                  <span className={`px-2 py-0.5 rounded border text-[10px] font-bold shrink-0 ${badgeColor}`}>
                    {log.level}
                  </span>

                  <span className="text-[#00dbe9] font-bold text-[11px] shrink-0">
                    [{log.subsystem}]
                  </span>

                  <span className="text-[#d4e4fa] text-xs flex-1">
                    {log.message}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
