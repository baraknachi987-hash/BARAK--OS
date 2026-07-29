"use client";

import { Home, User, Target, Package, ScrollText, Trophy, Image, MessageSquare, Cpu } from "lucide-react";
import { LineSidebar } from "@/components/ui/LineSidebar";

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

export function AppNavigation() {
  return (
    <div className="fixed md:left-8 md:top-1/2 md:-translate-y-1/2 bottom-0 left-0 w-full md:w-auto z-50">
      <LineSidebar 
        items={navigationItems}
        defaultActive={0}
        onItemClick={(index, item) => console.log(`Navigating to ${item.label}`)}
      />
    </div>
  );
}
