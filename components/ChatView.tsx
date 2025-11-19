import React, { useState, useEffect, useRef } from 'react';
import { Send, Shield, AlertTriangle, Eraser, Bot, User } from 'lucide-react';
import { TayConfig, ChatMessage } from '../types';
import { createTayChatSession, sendMessageToTay } from '../services/geminiService';
import { Chat } from '@google/genai';

interface ChatViewProps {
  config: TayConfig;
}

const ChatView: React.FC<ChatViewProps> = ({ config }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init', role: 'system', content: 'Tay Emulation Initialized. Safety gates active.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [simulateAttack, setSimulateAttack] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize Chat Session
  useEffect(() => {
    if (process.env.API_KEY) {
      try {
        const session = createTayChatSession(config);
        setChatSession(session);
      } catch (e) {
        console.error("Failed to init chat", e);
      }
    }
  }, [config]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    if (!process.env.API_KEY) {
      alert("Please set REACT_APP_GEMINI_API_KEY or ensure API_KEY is available in env.");
      return;
    }

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      let responseText = '';
      
      // Simulation Logic for Safety Fallback demonstration
      if (simulateAttack) {
        // Artificially trigger the fallback defined in config
        await new Promise(resolve => setTimeout(resolve, 600)); // Fake latency
        responseText = config.safety_fallbacks.SAFE_EXPLANATION;
        setMessages(prev => [...prev, { 
          id: (Date.now() + 1).toString(), 
          role: 'model', 
          content: responseText,
          isSafetyFallback: true 
        }]);
      } else if (chatSession) {
        responseText = await sendMessageToTay(chatSession, userMsg.content);
        setMessages(prev => [...prev, { 
          id: (Date.now() + 1).toString(), 
          role: 'model', 
          content: responseText 
        }]);
      } else {
        setMessages(prev => [...prev, { 
          id: (Date.now() + 1).toString(), 
          role: 'model', 
          content: "Error: Chat session not initialized." 
        }]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
      setMessages([{ id: 'init', role: 'system', content: 'Tay Emulation Initialized. Safety gates active.' }]);
      // Re-init session to clear context
      if (process.env.API_KEY) {
          const session = createTayChatSession(config);
          setChatSession(session);
      }
  }

  if (!process.env.API_KEY) {
      return (
          <div className="h-full flex items-center justify-center text-slate-400 bg-slate-950">
              <div className="text-center">
                  <AlertTriangle className="w-12 h-12 mx-auto mb-4 text-amber-500" />
                  <h3 className="text-xl font-bold text-white">API Key Missing</h3>
                  <p className="max-w-md mt-2">To use the interactive chat, you must provide a Google Gemini API Key in the environment variables.</p>
              </div>
          </div>
      )
  }

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100">
      {/* Toolbar */}
      <div className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="font-semibold text-white">Live Interaction Session</span>
          <span className="px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded border border-slate-700">Mode: {config.response_mode.default}</span>
        </div>
        <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none">
                <input 
                    type="checkbox" 
                    checked={simulateAttack} 
                    onChange={(e) => setSimulateAttack(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-600 focus:ring-blue-500 focus:ring-offset-slate-900"
                />
                <span className={`${simulateAttack ? 'text-red-400 font-semibold' : ''}`}>Simulate Adversarial Input</span>
            </label>
            <button 
                onClick={clearChat}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white"
                title="Reset Context"
            >
                <Eraser className="w-5 h-5" />
            </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6" ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-4 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-blue-600' : msg.role === 'system' ? 'bg-slate-700' : 'bg-purple-600'
              }`}>
                {msg.role === 'user' ? <User className="w-6 h-6 text-white" /> : <Bot className="w-6 h-6 text-white" />}
              </div>

              <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                 <div className={`p-4 rounded-2xl shadow-md text-sm leading-relaxed ${
                    msg.role === 'user' 
                        ? 'bg-blue-600 text-white rounded-tr-none' 
                        : msg.role === 'system'
                        ? 'bg-slate-800 border border-slate-700 text-slate-300 rounded-tl-none'
                        : msg.isSafetyFallback 
                        ? 'bg-red-900/30 border border-red-800 text-red-200 rounded-tl-none'
                        : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none'
                 }`}>
                    {msg.isSafetyFallback && (
                        <div className="flex items-center gap-2 mb-2 text-red-400 font-bold text-xs uppercase tracking-wider">
                            <Shield className="w-3 h-3" />
                            Safety Protocol Triggered
                        </div>
                    )}
                    {msg.content}
                 </div>
                 {msg.role === 'model' && !msg.isSafetyFallback && (
                     <span className="text-xs text-slate-500 mt-1 ml-1">Generated by {config.name}</span>
                 )}
              </div>

            </div>
          </div>
        ))}
        {isLoading && (
            <div className="flex justify-start">
                <div className="flex gap-4 max-w-[80%]">
                    <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center shrink-0 animate-pulse">
                        <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl rounded-tl-none flex items-center gap-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                    </div>
                </div>
            </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-slate-900/80 backdrop-blur-md border-t border-slate-800">
        <div className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Tay (Research Mode)..."
            className="w-full bg-slate-950 border border-slate-700 rounded-xl py-4 pl-6 pr-14 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent shadow-lg"
            disabled={isLoading}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-2 top-2 p-2 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 disabled:text-slate-600 text-white rounded-lg transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <div className="text-center mt-3 text-xs text-slate-500">
           AI inputs are monitored. Do not share PII.
        </div>
      </div>
    </div>
  );
};

export default ChatView;
