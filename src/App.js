import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Router, Cpu, Wifi, Power, Activity, AlertTriangle } from 'lucide-react';

// Logic Engine
const NetworkPhysics = {
  calculateLatency: (floor) => (2 + floor * 0.1 + Math.random() * 5).toFixed(2),
  calculateThreat: (isBreached) => isBreached ? (Math.random() * 40 + 60).toFixed(0) : (Math.random() * 2).toFixed(0)
};

export default function App() {
  const [isPowered, setIsPowered] = useState(false);
  const [isBreached, setIsBreached] = useState(false);
  const [activeFloor, setActiveFloor] = useState(0);

  // Simulate data flow
  useEffect(() => {
    if (isPowered) {
      const interval = setInterval(() => {
        setActiveFloor(prev => (prev + 1) % 51);
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isPowered]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-12 max-w-6xl mx-auto">
        <div>
          <h1 className="text-3xl font-black italic tracking-tighter text-cyan-400">SKYSCRAPER-NET <span className="text-slate-500 text-sm not-italic">v1.0</span></h1>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Digital Twin Infrastructure</p>
        </div>
        
        <button 
          onClick={() => setIsPowered(!isPowered)}
          className={`group flex items-center gap-3 px-6 py-3 rounded-full font-bold transition-all ${isPowered ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.5)]' : 'bg-slate-800 text-slate-400'}`}
        >
          <Power size={18} className={isPowered ? 'animate-pulse' : ''} />
          {isPowered ? 'SYSTEM ONLINE' : 'SYSTEM OFFLINE'}
        </button>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Panel: Stats */}
        <div className="space-y-6">
          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-3xl">
            <h3 className="text-xs font-black text-slate-500 uppercase mb-4">Network Health</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-mono font-black text-cyan-400">{isPowered ? NetworkPhysics.calculateLatency(activeFloor) : '0.00'}</span>
              <span className="text-slate-500 font-bold">ms Latency</span>
            </div>
          </div>

          <div className={`p-6 rounded-3xl border transition-all ${isBreached ? 'bg-red-950/40 border-red-500' : 'bg-slate-900/50 border-slate-800'}`}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest">Security Protocol</h3>
              <button 
                onClick={() => setIsBreached(!isBreached)}
                className={`text-[10px] px-2 py-1 rounded font-bold ${isBreached ? 'bg-red-500 text-white' : 'bg-slate-700 text-slate-300'}`}
              >
                {isBreached ? "TERMINATE ATTACK" : "SIMULATE BREACH"}
              </button>
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-4xl font-mono font-black ${isBreached ? 'text-red-500 animate-pulse' : 'text-green-400'}`}>
                {NetworkPhysics.calculateThreat(isBreached)}%
              </span>
              <span className="text-slate-500 font-bold uppercase text-xs">Threat Level</span>
            </div>
          </div>
        </div>

        {/* Center Panel: The Building */}
        <div className="lg:col-span-1 flex flex-col items-center justify-end h-[600px] bg-slate-900/20 rounded-3xl border border-slate-800/50 relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
           
           {/* Skyscraper Structure */}
           <div className="relative w-32 bg-slate-800/40 border-x-2 border-t-2 border-slate-700 rounded-t-lg flex flex-col-reverse p-1 gap-px">
              {[...Array(51)].map((_, i) => (
                <div key={i} className={`h-2 w-full rounded-sm transition-colors duration-300 ${isPowered && activeFloor === i ? (isBreached && i < 15 ? 'bg-red-500 shadow-[0_0_10px_#ef4444]' : 'bg-cyan-400 shadow-[0_0_10px_#22d3ee]') : 'bg-slate-700/30'}`}>
                  {i === 0 && <div className="absolute -left-12 bottom-0 text-[10px] font-bold text-cyan-500">MDF BASEMENT</div>}
                  {i === 50 && <div className="absolute -left-12 top-0 text-[10px] font-bold text-slate-500">PENTHOUSE</div>}
                </div>
              ))}
           </div>
        </div>

        {/* Right Panel: Topology */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-3xl">
           <h3 className="text-xs font-black text-slate-500 uppercase mb-6 text-center underline decoration-cyan-500/50 underline-offset-8">Active Infrastructure</h3>
           <div className="space-y-8">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="p-3 bg-slate-800 rounded-xl"><Router size={20}/></div>
                <div><p className="font-bold text-sm">Core Switch</p><p className="text-[10px] text-slate-500 uppercase">Cisco Nexus 9000</p></div>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="p-3 bg-slate-800 rounded-xl"><Shield size={20}/></div>
                <div><p className="font-bold text-sm">Firewall</p><p className="text-[10px] text-slate-500 uppercase">Palo Alto PA-Series</p></div>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="p-3 bg-slate-800 rounded-xl"><Wifi size={20}/></div>
                <div><p className="font-bold text-sm">WAPs</p><p className="text-[10px] text-slate-500 uppercase">Ubiquiti UniFi 6</p></div>
              </div>
           </div>
        </div>

      </main>
    </div>
  );
}