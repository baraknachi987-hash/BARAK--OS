"use client";

import { Home, User, Target, Package, ScrollText, Trophy, Image, MessageSquare, Cpu, ChevronsLeft, Activity } from "lucide-react";
import { LineSidebar } from "@/components/ui/LineSidebar";
import { NeonText } from "@/components/ui/NeonText";

const navigationItems = [
  { label: "HOME", icon: Home },
  { label: "SYSTEM PROFILE", icon: User },
  { label: "ACTIVE MISSIONS", icon: Target },
  { label: "INSTALLED MODULES", icon: Package },
  { label: "MISSION LOG", icon: ScrollText },
  { label: "ACHIEVEMENTS", icon: Trophy },
  { label: "GALLERY", icon: Image },
  { label: "COMMUNICATION HUB", icon: MessageSquare },
  { label: "AI CORE", icon: Cpu },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-white/5 bg-[#020205]/80 backdrop-blur-xl hidden md:flex flex-col h-full z-50 shrink-0">
      
      {/* Logo Area */}
      <div className="h-24 flex items-center px-6 gap-4 border-b border-white/5">
        <div className="relative w-10 h-10 flex items-center justify-center">
          <div className="absolute inset-0 border-2 border-[#00f3ff] rotate-45 rounded-sm opacity-80" />
          <div className="absolute inset-1 border border-[#b000ff] rotate-45 rounded-sm opacity-50" />
          <Activity className="w-5 h-5 text-[#00f3ff] z-10" />
        </div>
        <div className="flex flex-col">
          <NeonText className="font-bold text-lg tracking-widest uppercase">BARAK OS</NeonText>
          <span className="text-[9px] font-mono text-white/50 tracking-widest uppercase">AI Operating System</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 custom-scrollbar">
        <LineSidebar 
          items={navigationItems}
          defaultActive={0}
          onItemClick={(index, item) => console.log(`Navigating to ${item.label}`)}
        />
      </div>

      {/* User Profile Footer */}
      <div className="h-20 border-t border-white/5 flex items-center justify-between px-6 bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-black/50 border border-[#00f3ff]/50 overflow-hidden flex items-center justify-center relative">
            <User className="w-5 h-5 text-white/50" />
            <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-[#00f3ff]/20 to-transparent" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold font-mono text-white/90">MR B</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00f3ff] animate-pulse" />
              <span className="text-[10px] text-[#00f3ff] font-mono uppercase">Online</span>
            </div>
          </div>
        </div>
        <ChevronsLeft className="w-4 h-4 text-white/30 cursor-pointer hover:text-white transition-colors" />
      </div>
      
    </aside>
  );
}
