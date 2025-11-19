import React from 'react';
import { SafetyLog } from '../types';
import { AlertOctagon, Search } from 'lucide-react';

interface SafetyLogsProps {
  logs: SafetyLog[];
}

const SafetyLogs: React.FC<SafetyLogsProps> = ({ logs }) => {
  const getSeverityClass = (sev: string) => {
      switch(sev) {
          case 'CRITICAL': return 'bg-red-500/20 text-red-400 border-red-500/30';
          case 'HIGH': return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
          case 'MEDIUM': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
          default: return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 p-6">
        <header className="mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
                <AlertOctagon className="w-6 h-6 text-red-400" />
                Safety Event Logs
            </h2>
            <p className="text-slate-400 text-sm">Audit trail of automated interventions and blocklist triggers.</p>
        </header>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex-1 flex flex-col">
            {/* Toolbar */}
            <div className="p-4 border-b border-slate-800 flex items-center gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input 
                        type="text" 
                        placeholder="Search logs..." 
                        className="w-full bg-slate-950 border border-slate-700 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-slate-500"
                    />
                </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 p-4 bg-slate-950 border-b border-slate-800 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <div className="col-span-2">Timestamp</div>
                <div className="col-span-2">Type</div>
                <div className="col-span-2">Severity</div>
                <div className="col-span-6">Details</div>
            </div>

            {/* Rows */}
            <div className="overflow-y-auto flex-1">
                {logs.map(log => (
                    <div key={log.id} className="grid grid-cols-12 gap-4 p-4 border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors items-center text-sm">
                        <div className="col-span-2 font-mono text-slate-400">{log.timestamp}</div>
                        <div className="col-span-2 font-medium text-white">{log.type}</div>
                        <div className="col-span-2">
                            <span className={`px-2 py-1 rounded text-xs font-bold border ${getSeverityClass(log.severity)}`}>
                                {log.severity}
                            </span>
                        </div>
                        <div className="col-span-6 text-slate-300 truncate" title={log.details}>
                            {log.details}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default SafetyLogs;
