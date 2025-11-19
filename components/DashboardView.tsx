import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';
import { ShieldAlert, Database, Activity, Cpu, Users } from 'lucide-react';
import { TayConfig, LearningSnippet } from '../types';

interface DashboardViewProps {
  config: TayConfig;
  snippets: LearningSnippet[];
}

const DashboardView: React.FC<DashboardViewProps> = ({ config, snippets }) => {
  // Mock data for charts
  const tokenUsageData = [
    { name: '00:00', tokens: 12000 },
    { name: '04:00', tokens: 15500 },
    { name: '08:00', tokens: 45000 },
    { name: '12:00', tokens: 98000 },
    { name: '16:00', tokens: 150000 },
    { name: '20:00', tokens: 180000 },
    { name: '23:59', tokens: 210000 },
  ];

  const violationData = [
    { category: 'Toxicity', count: 45 },
    { category: 'Hate Speech', count: 12 },
    { category: 'PII', count: 8 },
    { category: 'Violence', count: 5 },
    { category: 'Sexual', count: 23 },
  ];

  const pendingCount = snippets.filter(s => s.status === 'PENDING').length;
  const bufferUsage = 210000; // Mock current usage
  const bufferPercent = (bufferUsage / config.online_learning.buffer_target_tokens) * 100;

  return (
    <div className="p-6 space-y-6 bg-slate-950 text-slate-100 h-full overflow-y-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-bold tracking-tight text-white">Emulation Control Deck</h2>
        <p className="text-slate-400 mt-2">Real-time monitoring of Tay Emulation V1.0. Safety protocols active.</p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm font-medium">Safety Status</h3>
            <ShieldAlert className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-white">Active</div>
          <p className="text-xs text-emerald-400 mt-1">All pipelines nominal</p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm font-medium">Buffer Status</h3>
            <Database className="w-5 h-5 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white">{bufferPercent.toFixed(1)}%</div>
          <div className="w-full bg-slate-700 h-1.5 mt-2 rounded-full">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${bufferPercent}%` }}></div>
          </div>
          <p className="text-xs text-slate-400 mt-1">{bufferUsage.toLocaleString()} / {config.online_learning.buffer_target_tokens.toLocaleString()} tokens</p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm font-medium">Pending Review</h3>
            <Users className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white">{pendingCount}</div>
          <p className="text-xs text-amber-400 mt-1">Snippets awaiting human gate</p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-400 text-sm font-medium">System Load</h3>
            <Cpu className="w-5 h-5 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-white">12ms</div>
          <p className="text-xs text-slate-400 mt-1">Avg. Inference Latency</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Buffer Growth */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-400" />
            Token Buffer Growth (24h)
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={tokenUsageData}>
                <defs>
                  <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Area type="monotone" dataKey="tokens" stroke="#3b82f6" fillOpacity={1} fill="url(#colorTokens)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Safety Violations */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl shadow-sm">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-400" />
            Intervention Events by Category
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={violationData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" stroke="#64748b" />
                <YAxis dataKey="category" type="category" stroke="#94a3b8" width={100} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f1f5f9' }}
                />
                <Bar dataKey="count" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
