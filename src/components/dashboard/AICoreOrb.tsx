"use client";

import { motion } from "framer-motion";

export function AICoreOrb() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-4 cursor-pointer group">
      
      {/* Tooltip */}
      <div className="hidden md:flex flex-col items-end opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
        <span className="text-xs font-bold text-white tracking-widest uppercase">AI CORE</span>
        <span className="text-[10px] text-white/50">Ask me anything</span>
      </div>

      {/* Orb */}
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Outer Glow */}
        <motion.div 
          className="absolute inset-0 bg-[#b000ff]/20 rounded-full blur-xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Spinning Rings */}
        <motion.div 
          className="absolute inset-1 border border-[#00f3ff]/40 rounded-full border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-2 border border-[#b000ff]/60 rounded-full border-b-transparent"
          animate={{ rotate: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Core */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#00f3ff] to-[#b000ff] shadow-[0_0_20px_rgba(0,243,255,0.5)]">
          <div className="absolute inset-0 bg-white/20 rounded-full mix-blend-overlay" />
          <motion.div 
            className="absolute inset-1 rounded-full border border-white/50"
            animate={{ scale: [1, 1.1, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </div>
  );
}
