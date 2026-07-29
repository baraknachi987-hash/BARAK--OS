"use client";

import { useState, useEffect } from "react";
import { Battery, Wifi, Search } from "lucide-react";
import { NeonText } from "@/components/ui/NeonText";

export function TopBar() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-8 bg-black/20 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-4 z-50 text-sm select-none">
      <div className="flex items-center gap-4">
        <NeonText color="cyan" className="font-bold text-xs uppercase tracking-widest">
          BARAK OS
        </NeonText>
        <span className="text-white/60 hover:text-white cursor-pointer transition-colors hidden sm:inline">File</span>
        <span className="text-white/60 hover:text-white cursor-pointer transition-colors hidden sm:inline">Edit</span>
        <span className="text-white/60 hover:text-white cursor-pointer transition-colors hidden sm:inline">View</span>
        <span className="text-white/60 hover:text-white cursor-pointer transition-colors hidden sm:inline">System</span>
      </div>
      
      <div className="flex items-center gap-4 text-white/80">
        <Search className="w-4 h-4 cursor-pointer hover:text-white" />
        <Wifi className="w-4 h-4" />
        <Battery className="w-4 h-4" />
        <span className="font-mono text-xs w-16 text-right">{time}</span>
      </div>
    </div>
  );
}
