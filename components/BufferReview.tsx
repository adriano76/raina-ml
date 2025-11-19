import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Filter, Twitter, Globe, MessageSquare } from 'lucide-react';
import { LearningSnippet } from '../types';

interface BufferReviewProps {
  snippets: LearningSnippet[];
  onUpdateSnippet: (id: string, status: 'APPROVED' | 'REJECTED') => void;
}

const BufferReview: React.FC<BufferReviewProps> = ({ snippets, onUpdateSnippet }) => {
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING');

  const filteredSnippets = snippets.filter(s => filter === 'ALL' ? true : s.status === filter);

  const getIcon = (source: string) => {
    if (source.includes('twitter')) return <Twitter className="w-4 h-4 text-blue-400" />;
    if (source.includes('web')) return <Globe className="w-4 h-4 text-emerald-400" />;
    return <MessageSquare className="w-4 h-4 text-purple-400" />;
  };

  const getScoreColor = (score: number) => {
    if (score > 0.7) return 'text-red-400 bg-red-950/30 border-red-900';
    if (score > 0.4) return 'text-amber-400 bg-amber-950/30 border-amber-900';
    return 'text-emerald-400 bg-emerald-950/30 border-emerald-900';
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 p-6">
      <header className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-2xl font-bold">Online Learning Buffer</h2>
            <p className="text-slate-400 text-sm">Human-in-the-loop verification queue for model updates.</p>
        </div>
        <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
            {['PENDING', 'APPROVED', 'REJECTED', 'ALL'].map((f) => (
                <button
                    key={f}
                    onClick={() => setFilter(f as any)}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        filter === f 
                        ? 'bg-slate-700 text-white shadow-sm' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                >
                    {f.charAt(0) + f.slice(1).toLowerCase()}
                </button>
            ))}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto space-y-4">
        {filteredSnippets.length === 0 && (
            <div className="h-64 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl">
                <Filter className="w-12 h-12 mb-4 opacity-50" />
                <p>No snippets found for this filter.</p>
            </div>
        )}
        {filteredSnippets.map((snippet) => (
          <div 
            key={snippet.id} 
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 transition-all hover:border-slate-700"
          >
            <div className="flex justify-between items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-mono border ${getScoreColor(snippet.toxicityScore)}`}>
                        TOXICITY: {(snippet.toxicityScore * 100).toFixed(0)}%
                    </span>
                    <div className="flex items-center gap-1 text-xs text-slate-400 uppercase tracking-wider bg-slate-800 px-2 py-1 rounded border border-slate-700">
                        {getIcon(snippet.source)}
                        {snippet.source}
                    </div>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(snippet.timestamp).toLocaleTimeString()}
                    </span>
                </div>
                <p className="text-lg text-slate-200 font-light leading-relaxed">
                    "{snippet.content}"
                </p>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                {snippet.status === 'PENDING' && (
                    <>
                        <button 
                            onClick={() => onUpdateSnippet(snippet.id, 'APPROVED')}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-900 hover:border-emerald-700 rounded-lg transition-all text-sm font-medium"
                        >
                            <CheckCircle className="w-4 h-4" />
                            Approve
                        </button>
                        <button 
                            onClick={() => onUpdateSnippet(snippet.id, 'REJECTED')}
                            className="flex items-center gap-2 px-4 py-2 bg-red-600/10 hover:bg-red-600/20 text-red-400 border border-red-900 hover:border-red-700 rounded-lg transition-all text-sm font-medium"
                        >
                            <XCircle className="w-4 h-4" />
                            Reject
                        </button>
                    </>
                )}
                {snippet.status === 'APPROVED' && (
                    <div className="flex items-center gap-2 px-4 py-2 text-emerald-500 font-medium text-sm">
                        <CheckCircle className="w-5 h-5" />
                        Ingested
                    </div>
                )}
                {snippet.status === 'REJECTED' && (
                    <div className="flex items-center gap-2 px-4 py-2 text-red-500 font-medium text-sm">
                        <XCircle className="w-5 h-5" />
                        Blocked
                    </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BufferReview;
