"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NeonText } from "@/components/ui/NeonText";

export function TerminalBoot({ onComplete }: { onComplete: () => void }) {
  const [logs, setLogs] = useState<string[]>([]);
  const bootLogs = [
    "Initializing BARAK OS...",
    "Loading AI Core...",
    "Connecting Neural Network...",
    "Loading Projects...",
    "Loading Experience...",
    "Loading Skills...",
    "Welcome Commander."
  ];

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < bootLogs.length) {
        setLogs(prev => [...prev, bootLogs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 1000);
      }
    }, 450);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 bg-[#020205] z-[100] flex flex-col items-center justify-center font-mono"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)", transition: { duration: 1, ease: "easeInOut" } }}
    >
      <div className="w-full max-w-lg p-6 text-left">
        <NeonText color="cyan" className="text-3xl md:text-4xl font-bold mb-12 block text-center uppercase tracking-widest">
          SYSTEM BOOT
        </NeonText>
        <div className="space-y-3 text-sm md:text-base text-[#00f3ff]/80 min-h-[300px] flex flex-col justify-start">
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {`> ${log}`}
            </motion.div>
          ))}
          {logs.length < bootLogs.length && (
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
            >
              _
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
