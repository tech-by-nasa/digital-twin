import React from 'react';
import { motion } from 'framer-motion';

export const LogicFlow = ({ steps, active }) => {
  return (
    <div className="flex flex-col space-y-4 w-full max-w-lg mx-auto">
      {steps.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={active ? { opacity: 1, x: 0 } : { opacity: 0 }}
          transition={{ delay: index * 0.3, duration: 0.5 }}
          className="relative flex items-start gap-6 p-5 bg-slate-800/40 rounded-2xl border border-slate-700/50 backdrop-blur-sm"
        >
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-900 border border-cyan-500/50 flex items-center justify-center text-cyan-400 font-black shadow-inner">
            {index + 1}
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-100">{item.step}</h4>
            <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
          </div>
          {index < steps.length - 1 && active && (
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: '1.5rem' }}
              className="absolute left-[2.45rem] top-[3.5rem] w-0.5 bg-gradient-to-b from-cyan-500 to-transparent z-10"
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};