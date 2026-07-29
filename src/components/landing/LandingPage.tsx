"use client";

import { motion } from "framer-motion";
import { NeonText } from "@/components/ui/NeonText";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { User } from "lucide-react"; 

export function LandingPage({ onEnter }: { onEnter: () => void }) {
  const title = "BARAK NACHIBATI";

  return (
    <motion.div 
      className="absolute inset-0 z-40 flex flex-col items-center justify-center pt-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)", transition: { duration: 0.8 } }}
    >
      {/* Hologram Rings & Portrait */}
      <div className="relative w-56 h-56 md:w-72 md:h-72 mb-12 flex flex-col items-center justify-center [perspective:1000px]">
        {/* Animated Rings */}
        <motion.div 
          className="absolute inset-0 border border-[#00f3ff]/30 rounded-full"
          animate={{ rotateX: [0, 360], rotateY: [0, 180] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-3 border border-[#b000ff]/30 rounded-full"
          animate={{ rotateY: [0, 360], rotateX: [0, 180] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute inset-8 border border-[#00f3ff]/20 rounded-full border-dashed"
          animate={{ rotateZ: [0, 360] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Portrait Glass Panel */}
        <GlassPanel className="relative z-10 w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden flex items-center justify-center bg-black/40 border-[#00f3ff]/50 backdrop-blur-md">
          <User className="w-16 h-16 text-[#00f3ff]/70" />
        </GlassPanel>
      </div>

      {/* Typography & Subtitles */}
      <div className="text-center space-y-4 px-4 max-w-3xl">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 1 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08, delayChildren: 0.5 }
            }
          }}
          className="flex justify-center"
        >
          {title.split("").map((char, index) => (
            <motion.span
              key={`${char}-${index}`}
              variants={{
                hidden: { opacity: 0, y: 10 },
                visible: { opacity: 1, y: 0 }
              }}
              className="text-4xl md:text-6xl font-bold tracking-tight text-[#00f3ff] drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, filter: "blur(5px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-2 md:gap-4 text-xs md:text-sm text-white/70 font-mono tracking-widest uppercase"
        >
          <span>AI Agent Builder</span>
          <span className="hidden sm:inline text-[#b000ff]">•</span>
          <span>Automation Engineer</span>
          <span className="hidden sm:inline text-[#b000ff]">•</span>
          <span>Future Aerospace Engineer</span>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div 
        className="mt-16 flex flex-col sm:flex-row gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <button 
          onClick={onEnter}
          className="px-8 py-3 rounded-full bg-[#00f3ff]/10 border border-[#00f3ff]/50 text-[#00f3ff] font-mono text-sm tracking-widest hover:bg-[#00f3ff]/20 hover:scale-105 transition-all hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]"
        >
          ENTER MISSION
        </button>
        <button 
          className="px-8 py-3 rounded-full bg-white/5 border border-white/20 text-white/80 font-mono text-sm tracking-widest hover:bg-white/10 hover:text-white hover:scale-105 transition-all"
        >
          VIEW PROJECTS
        </button>
      </motion.div>
    </motion.div>
  );
}
