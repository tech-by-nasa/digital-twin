import React from 'react';
import { motion } from 'framer-motion';

export const FloorNode = ({ floorNumber, active, isMDF }) => {
  return (
    <div className={`relative w-full h-12 border-b border-slate-800 flex items-center justify-between px-4 group transition-colors ${active ? 'hover:bg-slate-800/50' : ''}`}>
      <span className="text-[10px] font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
        {isMDF ? "BASEMENT" : `FLOOR ${String(floorNumber).padStart(2, '0')}`}
      </span>
      
      {active && (
        <div className="flex gap-1">
          {/* Packet Animation */}
          <motion.div 
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3] 
            }}
            transition={{ duration: 2, repeat: Infinity, delay: floorNumber * 0.1 }}
            className={`w-2 h-2 rounded-full ${isMDF ? 'bg-yellow-400' : 'bg-cyan-400'} shadow-[0_0_8px_rgba(34,211,238,0.8)]`}
          />
        </div>
      )}

      {isMDF && <div className="absolute top-0 left-0 w-1 h-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />}
    </div>
  );
};