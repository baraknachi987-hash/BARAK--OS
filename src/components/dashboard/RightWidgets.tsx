"use client";

import { motion } from "framer-motion";
import { Heart, ChevronDown, Rocket, Bot, Globe, Plane, Cpu } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";

const exploringItems = [
  { label: "AI Agents", icon: Bot, color: "#00f3ff" },
  { label: "Automation", icon: Cpu, color: "#b000ff" },
  { label: "Web Applications", icon: Globe, color: "#00f3ff" },
  { label: "Aerospace Technology", icon: Plane, color: "#b000ff" },
];

export function RightWidgets() {
  return (
    <>
      {/* SYSTEM STATUS */}
      <GlassPanel className="p-5 flex flex-col justify-between h-[150px] relative overflow-hidden bg-[#020205]/60 border border-[#00f3ff]/20 rounded-2xl" style={{ boxShadow: '0 0 30px rgba(0,243,255,0.05) inset' }}>
        <div className="flex items-start justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase mb-2">SYSTEM STATUS</span>
            <span className="text-2xl font-bold tracking-wider text-[#00f3ff] mb-1">OPTIMAL</span>
            <span className="text-xs text-white/40">All systems operational</span>
          </div>

          {/* Radar/Heart Icon */}
          <div className="relative w-16 h-16 flex items-center justify-center">
            <motion.div
              className="absolute inset-0 border border-[#00f3ff]/30 rounded-full border-dashed"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div className="absolute inset-2 border border-[#00f3ff]/20 rounded-full" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-[1px] bg-[#00f3ff]/20" />
              <div className="h-full w-[1px] bg-[#00f3ff]/20 absolute" />
            </div>
            <Heart className="w-5 h-5 text-[#00f3ff] fill-[#00f3ff]/20 z-10 animate-pulse" />
          </div>
        </div>
      </GlassPanel>

      {/* CURRENT MISSION */}
      <GlassPanel className="p-5 flex flex-col relative overflow-hidden bg-[#020205]/60 border border-[#00f3ff]/20 rounded-2xl">
        {/* Top glow accent */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#00f3ff]/60 to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Rocket className="w-4 h-4 text-[#00f3ff]" />
            <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Current Mission</span>
          </div>
          {/* Status badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#00f3ff]/10 border border-[#00f3ff]/30">
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#00f3ff]"
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <span className="text-[9px] font-mono font-bold text-[#00f3ff] tracking-widest uppercase">ACTIVE</span>
          </div>
        </div>

        {/* Mission statement */}
        <p className="text-sm text-white/80 leading-relaxed font-light mb-5 border-l-2 border-[#b000ff]/60 pl-3">
          Building intelligent AI systems that automate real-world work.
        </p>

        {/* Currently Exploring */}
        <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase mb-3">Currently Exploring</span>
        <div className="grid grid-cols-2 gap-2 mb-5">
          {exploringItems.map((item, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/8 hover:border-white/20 hover:bg-white/10 transition-all cursor-default"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
            >
              <item.icon className="w-3.5 h-3.5 shrink-0" style={{ color: item.color }} />
              <span className="text-[11px] text-white/70 font-mono leading-tight">{item.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Target */}
        <div className="pt-4 border-t border-white/8">
          <span className="text-[10px] font-mono text-white/40 tracking-widest uppercase block mb-2">Target</span>
          <p className="text-xs text-white/60 leading-relaxed">
            Building technology that makes everyday life smarter.
          </p>
        </div>
      </GlassPanel>

      {/* NETWORK */}
      <GlassPanel className="p-5 flex flex-col justify-between h-[150px] bg-[#020205]/60 border border-white/10 rounded-2xl">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase mb-2">NETWORK</span>
          <span className="text-2xl font-bold tracking-wider text-[#00f3ff] mb-1">10 Gbps</span>
          <span className="text-xs text-white/40">Secure connection established</span>
        </div>

        {/* Animated Wave Graph */}
        <div className="h-10 mt-4 w-full flex items-end gap-1">
          <svg viewBox="0 0 200 40" className="w-full h-full" style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="waveGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#b000ff" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#00f3ff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#b000ff" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <motion.path
              d="M0,40 Q10,20 20,30 T40,20 T60,35 T80,10 T100,25 T120,5 T140,20 T160,15 T180,30 T200,10 L200,40 Z"
              fill="url(#waveGrad)" fillOpacity="0.15"
              stroke="url(#waveGrad)" strokeWidth="1.5"
              initial={{ x: -20 }} animate={{ x: 0 }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>
      </GlassPanel>

      {/* ACTIVITY OVERVIEW */}
      <GlassPanel className="p-5 flex flex-col flex-1 min-h-[250px] bg-[#020205]/60 border border-white/10 rounded-2xl">
        <div className="flex items-center justify-between mb-6">
          <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">ACTIVITY OVERVIEW</span>
          <div className="flex items-center gap-2 border border-white/10 px-2 py-1 rounded bg-white/5 text-[10px] cursor-pointer">
            This Week <ChevronDown className="w-3 h-3" />
          </div>
        </div>

        {/* Bar Chart */}
        <div className="flex-1 flex items-end justify-between px-2 pb-4 gap-2">
          {[40, 65, 30, 85, 100, 50, 60].map((height, i) => {
            const isToday = i === 4;
            return (
              <div key={i} className="flex flex-col items-center gap-2 w-full">
                <div className="w-full bg-white/[0.04] rounded-sm h-[120px] relative flex items-end overflow-hidden">
                  <motion.div
                    className="w-full rounded-sm relative"
                    style={{
                      background: isToday
                        ? 'linear-gradient(to top, #00f3ff, #b000ff)'
                        : 'linear-gradient(to top, rgba(255,255,255,0.15), rgba(255,255,255,0.05))',
                      boxShadow: isToday ? '0 0 12px rgba(0,243,255,0.4)' : 'none',
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: 'circOut' }}
                  />
                </div>
                <span className={`text-[9px] font-mono ${isToday ? 'text-[#00f3ff] font-bold' : 'text-white/30'}`}>
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </span>
              </div>
            );
          })}
        </div>
      </GlassPanel>
    </>
  );
}
