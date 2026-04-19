/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Shield, Zap, AlertTriangle, Cpu, Send, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export default function App() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState(10);
  const [isBombing, setIsBombing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [aiInsight, setAiInsight] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial boot sequence
    const bootSequence = [
      "> INITIALIZING RK BOMBING PROTOCOLS...",
      "> LOADED 50+ INJECTION MODULES",
      "> SECURE TUNNEL ESTABLISHED",
      "> SYSTEM READY. STANDING BY FOR TARGET...",
    ];
    
    let current = 0;
    const interval = setInterval(() => {
      if (current < bootSequence.length) {
        setLogs(prev => [...prev, bootSequence[current]]);
        current++;
      } else {
        clearInterval(interval);
      }
    }, 500);
    
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const analyzeWithAI = async (num: string) => {
    if (!num) return;
    setIsAnalyzing(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Act as a hacker security system. Analyze this phone number identifier briefly (just mention its format or patterns for fun, keep it mysterious and brief, 1-2 lines): ${num}`,
      });
      setAiInsight(response.text || "NO DATA RETURNED");
    } catch (error) {
      setAiInsight("AI ANALYSIS CLOUD OVERLOADED.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleBomb = async () => {
    if (!phoneNumber) {
      addLog("ERROR: NO TARGET SPECIFIED.");
      return;
    }
    
    setIsBombing(true);
    addLog(`INITIATING ATTACK ON ${phoneNumber}...`);
    
    try {
      const response = await fetch('/api/bomb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ number: phoneNumber, amount }),
      });
      
      const data = await response.json();
      
      if (data.logs) {
        // Feed logs one by one for effect
        for (const log of data.logs) {
          addLog(log);
          await new Promise(r => setTimeout(r, 100));
        }
      }
      
      addLog(`ATTACK RESULTS: ${data.count} SUCCESSFUL INJECTIONS.`);
    } catch (error) {
      addLog("CRITICAL: COMMUNICATION FAILURE WITH BACKEND NODE.");
    } finally {
      setIsBombing(false);
    }
  };

  return (
    <div className="min-h-screen lg:h-screen w-full relative overflow-x-hidden lg:overflow-hidden grid-bg flex flex-col p-4 lg:p-6">
      <div className="scanline" />

      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-center mb-6 cyber-border bg-black/40 p-4 rounded-lg gap-4 sm:gap-0">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-[#00ff9d] rounded-full animate-pulse shadow-[0_0_10px_#00ff9d]" />
          <h1 className="text-xl sm:text-3xl font-black tracking-tighter glow-text uppercase">
            RK BOMBING <span className="text-[10px] sm:text-xs font-normal opacity-50 ml-2">V.4.0.2_STABLE</span>
          </h1>
        </div>
        <div className="flex space-x-4 sm:space-x-6 text-[9px] sm:text-[10px] font-bold uppercase tracking-widest">
          <span>SYSTEM: ACTIVE</span>
          <span className="hidden sm:inline">PING: 14MS</span>
          <span className="text-white opacity-80">DEVELOPED BY RK</span>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-12 gap-6 lg:overflow-hidden min-h-0">
        {/* Left Column: Stats & Meta */}
        <div className="col-span-12 lg:col-span-3 flex flex-col space-y-4 overflow-hidden">
          <div className="cyber-border bg-black/60 p-4 rounded flex-1 overflow-hidden flex flex-col">
            <h2 className="text-xs uppercase mb-3 border-b border-[#00ff9d]/30 pb-1 opacity-70">Local System Status</h2>
            <div className="text-[10px] space-y-2 opacity-80 flex-1 overflow-y-auto">
              <p className="text-white">&gt; root/bin/ai_core</p>
              <p>&gt; protocols/bomb_module.sh</p>
              <p>&gt; data/target_list.db</p>
              <p>&gt; modules/bypass_v3.py</p>
              <p className="text-[#ff3e3e]">&gt; ERROR: config_null</p>
              <p>&gt; {isBombing ? "> ATTACK_IN_PROGRESS" : "> IDLE_STANDBY"}</p>
              <p className="mt-4 text-white uppercase opacity-50">AI Analyzer Insight:</p>
              <p className="italic text-[#00ff9d]">{aiInsight || "No active target scan."}</p>
            </div>
          </div>
          
          <div className="cyber-border bg-black/60 p-4 rounded h-32">
            <h2 className="text-xs uppercase mb-1 opacity-70">CPU/AI Load</h2>
            <div className="progress-bar mt-4">
              <motion.div 
                className="progress-fill" 
                animate={{ width: isBombing ? "94%" : isAnalyzing ? "65%" : "12%" }}
              />
            </div>
            <p className="text-right text-[10px] mt-1">{isBombing ? "94.2%" : "12.4%"}</p>
          </div>
        </div>

        {/* Center Column: Main Interface */}
        <div className="col-span-12 lg:col-span-6 flex flex-col space-y-6 lg:overflow-hidden">
          <div className="cyber-border bg-black/80 p-6 lg:p-8 rounded-xl flex-1 flex flex-col items-center justify-center relative overflow-hidden min-h-[350px]">
             <div className="absolute top-2 right-4 text-[10px] opacity-30 tracking-[0.2em]">SECURE SHELL 256-BIT</div>
             
             <div className="w-full max-w-md space-y-6 z-20">
               <div className="space-y-2">
                 <label className="text-[10px] uppercase tracking-widest opacity-60">Target Identification</label>
                 <input 
                    type="text" 
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    onBlur={() => analyzeWithAI(phoneNumber)}
                    placeholder="+880 1XXX XXXXXX" 
                    className="w-full bg-black/50 border border-[#00ff9d]/50 p-4 text-[#00ff9d] focus:outline-none focus:border-[#00ff9d] text-center text-lg lg:text-xl tracking-widest"
                  />
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest opacity-60">Packet Count</label>
                   <input 
                      type="number" 
                      value={amount}
                      onChange={(e) => setAmount(Math.min(50, parseInt(e.target.value) || 0))}
                      className="w-full bg-black/50 border border-[#00ff9d]/30 p-2 text-center text-[#00ff9d]"
                    />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[10px] uppercase tracking-widest opacity-60">Thread Pulse</label>
                   <input type="text" readOnly value="250ms" className="w-full bg-black/50 border border-[#00ff9d]/30 p-2 text-center text-[#00ff9d] opacity-50" />
                 </div>
               </div>

               <button 
                  onClick={handleBomb}
                  disabled={isBombing}
                  className={`w-full font-bold py-4 rounded transition-all uppercase tracking-widest text-xs lg:text-sm ${
                    isBombing 
                      ? "bg-[#00ff9d]/20 text-[#00ff9d]/50 cursor-not-allowed border border-[#00ff9d]/30" 
                      : "bg-[#00ff9d] text-black hover:bg-white hover:shadow-[0_0_20px_#fff]"
                  }`}
                >
                  {isBombing ? "PROTOCOL ALIVE..." : "Initiate Protocol"}
               </button>
             </div>
          </div>

          <div className="h-48 cyber-border bg-black/60 rounded p-4 font-mono text-[10px] overflow-y-auto leading-relaxed opacity-80">
            {logs.length === 0 ? (
              <>
                <p className="text-white">[SYSTEM] Initializing AI stress testing modules...</p>
                <p>[INFO] Establishing handshake with global gateways</p>
                <p>[INFO] RK BOMBING core active. Waiting for input.</p>
              </>
            ) : (
              logs.map((log, i) => (
                <p key={i} className={(log?.includes('[SUCCESS]')) ? 'text-white' : (log?.includes('ERROR') || log?.includes('[FAILED]')) ? 'text-red-500' : ''}>
                  {log}
                </p>
              ))
            )}
            <div ref={logEndRef} />
          </div>
        </div>

        {/* Right Column: Network & Actions */}
        <div className="col-span-12 lg:col-span-3 space-y-4 flex flex-col lg:overflow-hidden">
          <div className="cyber-border bg-[#00ff9d]/5 p-4 rounded flex-1 flex flex-col">
            <h2 className="text-xs uppercase mb-4 text-center tracking-widest opacity-70">Network Flow</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-end h-16 space-x-1">
                {[40, 70, 55, 90, 60, 75].map((h, i) => (
                  <motion.div 
                    key={i}
                    animate={{ height: isBombing ? `${h + (Math.random() * 20 - 10)}%` : `${h/2}%` }}
                    className="bg-[#00ff9d]/40 w-full"
                  />
                ))}
              </div>
              <div className="text-[10px] flex justify-between opacity-50">
                <span>0kbps</span>
                <span>{isBombing ? "4.8gbps" : "0.1kbps"}</span>
              </div>
            </div>
            
            <div className="mt-8 space-y-4 text-[10px] flex-1">
              <div className="flex justify-between border-b border-[#00ff9d]/10 pb-1">
                <span>Encryption</span>
                <span className="text-white">AES-256</span>
              </div>
              <div className="flex justify-between border-b border-[#00ff9d]/10 pb-1">
                <span>Gateway</span>
                <span className="text-white">Onion/V3</span>
              </div>
              <div className="flex justify-between border-b border-[#00ff9d]/10 pb-1">
                <span>Protocol</span>
                <span className="text-white uppercase">Shadow_v2</span>
              </div>
              <div className="flex justify-between">
                <span>Status</span>
                <span className="text-white italic text-red-500 uppercase font-bold glow-text">Hidden</span>
              </div>
            </div>
          </div>

          <div className="cyber-border bg-red-500/10 p-4 rounded text-center">
            <p className="text-[10px] text-red-500 uppercase font-bold mb-2 tracking-widest">Danger Zone</p>
            <button 
              onClick={() => { setPhoneNumber(''); addLog("[ABORT] SYSTEM WIPED."); }}
              className="text-[10px] border border-red-500/50 text-red-500 px-6 py-2 hover:bg-red-500 hover:text-black transition-colors uppercase font-bold"
            >
              ABORT PROTOCOL
            </button>
          </div>
        </div>
      </main>

      <footer className="mt-6 flex justify-between items-center text-[10px] uppercase tracking-[0.2em] opacity-40">
        <div className="hidden sm:block">Session Token: _RK_992x_881</div>
        <div>&copy; 2026 RK BOMBING AI // ALL RIGHTS RESERVED</div>
        <div className="hidden sm:block">Access Level: 0 (Admin)</div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}} />
    </div>
  );
}

// Extra Lucide icon helper
function Target({ className, size, title }: { className?: string, size?: number, title?: string }) {
    return <Zap className={className} size={size} />;
}
