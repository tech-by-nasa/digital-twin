import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Router, Cpu, Wifi, Power } from 'lucide-react';
import { NetworkPhysics } from './Network_Logic';

export default function SkyscraperNet() {
  const [isOn, setIsOn] = useState(false);
  const [view, setView] = useState('office'); // 'office' or 'system'

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans p-8">
      {/* Header */}
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black tracking-tighter italic">SKYSCRAPER-NET v1.0</h1>
          <p className="text-slate-400">Principal Architect Dashboard</p>
        </div>
        <button 
          onClick={() => setIsOn(!isOn)}
          className={`p-4 rounded-full transition-all ${isOn ? 'bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`}
        >
          <Power size={32} />
        </button>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Building Visualization */}
        <section className="lg:col-span-2 bg-slate-800 rounded-3xl p-6 border border-slate-700 relative overflow-hidden">
          <div className="flex gap-4 mb-6">
            <button onClick={() => setView('office')} className={`px-4 py-2 rounded-lg ${view === 'office' ? 'bg-blue-600' : 'bg-slate-700'}`}>Office Perspective</button>
            <button onClick={() => setView('system')} className={`px-4 py-2 rounded-lg ${view === 'system' ? 'bg-blue-600' : 'bg-slate-700'}`}>System Perspective</button>
          </div>

          {view === 'office' ? (
            <div className="h-[600px] flex flex-col-reverse justify-between border-x-4 border-slate-600 mx-auto w-48 relative">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-12 border-b border-slate-700 flex items-center justify-center text-[10px] text-slate-500">
                  FLOOR {i + 1}
                  {isOn && (
                    <motion.div 
                      animate={{ y: [-20, -500], opacity: [0, 1, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                      className="absolute w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan]"
                    />
                  )}
                </div>
              ))}
              <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-cyan-400 font-bold">MDF BASEMENT</div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center space-y-8">
              <h3 className="text-xl font-mono text-yellow-400 underline">Packet Journey (TCP Handshake)</h3>
              {NetworkPhysics.handshakeSteps.map((step, index) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={isOn ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.5 }}
                  key={step}
                  className="bg-slate-700 p-4 rounded-xl border-l-4 border-yellow-500 w-64"
                >
                  {step}
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Right: Component Status */}
        <aside className="space-y-4">
          <StatusCard icon={<Router />} title="Edge Router" status={isOn ? "Online" : "Offline"} color="blue" />
          <StatusCard icon={<Shield />} title="Firewall" status={isOn ? "Filtering" : "Offline"} color="orange" />
          <StatusCard icon={<Wifi />} title="WAPs (50)" status={isOn ? "Broadcasting" : "Offline"} color="purple" />
          <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700 mt-8">
            <h4 className="text-sm font-bold text-slate-400 uppercase mb-4">Live Telemetry</h4>
            <p className="font-mono text-2xl text-green-400">{isOn ? NetworkPhysics.calculateLatency(45) : "0"} ms</p>
            <p className="text-xs text-slate-500">Avg. Latency (Top Floor)</p>
          </div>
        </aside>
      </main>
    </div>
  );
}

function StatusCard({ icon, title, status, color }) {
  return (
    <div className="flex items-center p-4 bg-slate-800 rounded-2xl border border-slate-700">
      <div className={`p-3 rounded-xl bg-${color}-500/20 text-${color}-400 mr-4`}>{icon}</div>
      <div>
        <div className="text-sm font-bold">{title}</div>
        <div className="text-xs text-slate-400">{status}</div>
      </div>
    </div>
  );
}