import React from 'react';
import { TayConfig } from '../types';
import { FileJson, Copy } from 'lucide-react';

interface ConfigViewProps {
  config: TayConfig;
}

const ConfigView: React.FC<ConfigViewProps> = ({ config }) => {
  const jsonString = JSON.stringify(config, null, 2);

  const copyToClipboard = () => {
      navigator.clipboard.writeText(jsonString);
      alert("Config JSON copied to clipboard");
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 p-6">
       <header className="flex justify-between items-center mb-6">
        <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
                <FileJson className="w-6 h-6 text-purple-400" />
                System Configuration
            </h2>
            <p className="text-slate-400 text-sm">Current runtime parameters loaded from <code>tay_prompt_config.json</code>.</p>
        </div>
        <button 
            onClick={copyToClipboard}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg text-sm font-medium transition-colors"
        >
            <Copy className="w-4 h-4" />
            Copy JSON
        </button>
      </header>
      
      <div className="flex-1 overflow-hidden bg-[#0d1117] border border-slate-800 rounded-xl shadow-inner relative group">
        <pre className="h-full overflow-auto p-6 text-sm font-mono text-slate-300 leading-relaxed">
            {jsonString}
        </pre>
      </div>
    </div>
  );
};

export default ConfigView;
