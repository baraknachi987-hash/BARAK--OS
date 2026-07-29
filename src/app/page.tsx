"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { TerminalBoot } from "@/components/landing/TerminalBoot";
import { TopBar } from "@/components/dashboard/TopBar";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { Hero } from "@/components/dashboard/Hero";
import { RightWidgets } from "@/components/dashboard/RightWidgets";
import { BottomPanels } from "@/components/dashboard/BottomPanels";
import { AICoreOrb } from "@/components/dashboard/AICoreOrb";

type SystemState = "booting" | "dashboard";

export default function Home() {
  const [systemState, setSystemState] = useState<SystemState>("booting");

  return (
    <main className="h-screen w-screen relative overflow-hidden flex flex-col font-sans text-white bg-[#020205] selection:bg-[#00f3ff]/30">
      <AnimatePresence mode="wait">
        {systemState === "booting" && (
          <TerminalBoot key="boot" onComplete={() => setSystemState("dashboard")} />
        )}
      </AnimatePresence>

      {systemState === "dashboard" && (
        <div className="flex w-full h-full relative z-10">
          <Sidebar />
          <div className="flex-1 flex flex-col h-full overflow-hidden relative">
            <TopBar />
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8 custom-scrollbar">
              <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 h-full min-h-[800px]">
                
                {/* Main Hero & Content (Spans 9 columns on large screens) */}
                <div className="lg:col-span-9 flex flex-col gap-6">
                  <Hero />
                  <BottomPanels />
                </div>
                
                {/* Right Sidebar Widgets (Spans 3 columns) */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                  <RightWidgets />
                </div>

              </div>
              
              {/* Footer Quote */}
              <div className="w-full text-center mt-10 mb-4 opacity-50">
                <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
                  "The future belongs to those who build it."
                </span>
              </div>
            </div>
            <AICoreOrb />
          </div>
        </div>
      )}
    </main>
  );
}
