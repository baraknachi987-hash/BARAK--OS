"use client";

import { motion } from "framer-motion";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NeonText } from "@/components/ui/NeonText";
import { Cpu, Activity, Network } from "lucide-react";

export function Desktop() {
  return (
    <div className="pt-16 pb-24 px-4 sm:px-8 md:pl-64 max-w-7xl mx-auto w-full h-full flex flex-col gap-6 relative z-10 flex-1 overflow-y-auto">
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* System Status Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassPanel className="p-6 h-48 flex flex-col justify-between group hover:border-[#00f3ff]/50 transition-colors">
            <div className="flex items-center justify-between">
              <NeonText className="text-sm">SYSTEM STATUS</NeonText>
              <Cpu className="w-5 h-5 text-[#00f3ff]" />
            </div>
            <div>
              <div className="text-3xl font-light mb-1">OPTIMAL</div>
              <div className="text-xs text-white/50 font-mono">All neural pathways connected.</div>
            </div>
          </GlassPanel>
        </motion.div>

        {/* Network Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassPanel className="p-6 h-48 flex flex-col justify-between group hover:border-[#b000ff]/50 transition-colors">
            <div className="flex items-center justify-between">
              <NeonText color="purple" className="text-sm">NETWORK</NeonText>
              <Network className="w-5 h-5 text-[#b000ff]" />
            </div>
            <div>
              <div className="text-3xl font-light mb-1">10 Gbps</div>
              <div className="text-xs text-white/50 font-mono">Secure connection established.</div>
            </div>
          </GlassPanel>
        </motion.div>
        
        {/* Activity Widget */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <GlassPanel heavy className="p-6 h-48 flex flex-col justify-between group hover:border-white/30 transition-colors">
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono text-white/70 tracking-widest">ACTIVITY</span>
              <Activity className="w-5 h-5 text-white/70" />
            </div>
            <div className="w-full h-16 flex items-end gap-1">
              {/* Fake bars for activity */}
              {[40, 70, 45, 90, 65, 85, 30, 50, 75, 40, 80, 60].map((val, i) => (
                <motion.div 
                  key={i}
                  className="flex-1 bg-white/20 rounded-t-sm"
                  animate={{ height: `${val}%` }}
                  transition={{ 
                    repeat: Infinity, 
                    repeatType: "reverse", 
                    duration: 1 + Math.random(),
                    delay: Math.random()
                  }}
                />
              ))}
            </div>
          </GlassPanel>
        </motion.div>
      </div>

    </div>
  );
}
