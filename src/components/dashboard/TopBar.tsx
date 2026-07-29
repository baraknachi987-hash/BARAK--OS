"use client";

import { useState, useEffect } from "react";
import { Search, Terminal, Bell, Wifi, BatteryFull, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function TopBar() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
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
    <header className="h-16 border-b border-white/10 bg-black/20 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-40">
      {/* Left: Time & Location */}
      <div className="flex items-center gap-8">
        <div className="flex flex-col">
          <div className="flex items-center gap-1 text-[10px] text-white/50 font-mono tracking-wider uppercase">
            <Clock className="w-3 h-3" /> System Time
          </div>
          <div className="text-sm font-semibold tracking-wider text-[#00f3ff]">{time || "00:00 AM"}</div>
        </div>
        
        <div className="flex flex-col">
          <div className="flex items-center gap-1 text-[10px] text-white/50 font-mono tracking-wider uppercase">
            <MapPin className="w-3 h-3" /> Location
          </div>
          <div className="text-sm font-semibold tracking-wider flex items-center gap-2">
            KAKAMEGA, KENYA
            <span className="text-xs">🇰🇪</span>
          </div>
        </div>
      </div>

      {/* Center: Heartbeat & Welcome */}
      <div className="hidden md:flex items-center gap-4 opacity-80">
        <svg width="60" height="20" viewBox="0 0 60 20" className="stroke-[#00f3ff] fill-none stroke-[1.5]">
          <path d="M0,10 L15,10 L20,2 L25,18 L30,6 L35,14 L40,10 L60,10" />
        </svg>
        <span className="font-mono text-xs tracking-widest uppercase">
          Welcome back, <span className="text-[#00f3ff] font-bold">MR B</span>
        </span>
        <svg width="60" height="20" viewBox="0 0 60 20" className="stroke-[#00f3ff] fill-none stroke-[1.5]">
          <path d="M0,10 L20,10 L25,14 L30,6 L35,18 L40,2 L45,10 L60,10" />
        </svg>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center gap-5 text-white/70">
        <Search className="w-4 h-4 cursor-pointer hover:text-white transition-colors" />
        <Terminal className="w-4 h-4 cursor-pointer hover:text-[#00f3ff] transition-colors" />
        <div className="relative cursor-pointer hover:text-white transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#b000ff] rounded-full animate-pulse" />
        </div>
        <Wifi className="w-4 h-4" />
        <div className="flex items-center gap-1">
          <span className="text-[10px] font-mono">100%</span>
          <BatteryFull className="w-4 h-4 text-[#00f3ff]" />
        </div>
      </div>
    </header>
  );
}
