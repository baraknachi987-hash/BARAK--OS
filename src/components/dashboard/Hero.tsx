"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { NeonText } from "@/components/ui/NeonText";

export function Hero() {
  return (
    <div className="relative w-full h-[560px] flex rounded-2xl overflow-hidden border border-white/10 bg-[#020205]/50 backdrop-blur-sm">

      {/* ── Internal Nebula (behind portrait only) ────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Deep purple/blue nebula core centred right */}
        <div
          className="absolute top-[-10%] right-[5%] w-[55%] h-[120%] opacity-50 blur-[80px] mix-blend-screen"
          style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(120,0,255,0.55) 0%, rgba(0,80,255,0.25) 45%, transparent 70%)' }}
        />
        {/* Cyan accent nebula – right edge */}
        <div
          className="absolute top-[10%] right-[0%] w-[35%] h-[80%] opacity-35 blur-[60px] mix-blend-screen"
          style={{ background: 'radial-gradient(ellipse, rgba(0,243,255,0.4) 0%, transparent 65%)' }}
        />
        {/* Subtle left vignette depth */}
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#020205]/80 to-transparent" />
        {/* Top depth */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#020205]/60 to-transparent" />
      </div>

      {/* ── Left Content ──────────────────────────────────────────────────── */}
      <div className="relative z-20 flex flex-col justify-center px-10 xl:px-14 w-full md:w-[52%]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-0"
        >
          {/* Hello line */}
          <span className="text-[#b000ff] font-mono text-sm tracking-widest mb-1 block">Hello, I&apos;m</span>

          {/* Name */}
          <NeonText className="text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.05] mb-4">
            BARAK<br />NACHIBATI
          </NeonText>

          {/* Tag pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00f3ff]/50 bg-[#00f3ff]/10 mb-6 w-max">
            <motion.span
              className="w-1.5 h-1.5 rounded-full bg-[#00f3ff]"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            <span className="text-[#00f3ff] text-xs font-mono font-bold tracking-wider uppercase">AI Engineer • MR B • Builder</span>
          </div>

          {/* Titles */}
          <div className="space-y-2 mb-7">
            {["AI Agent Builder", "Automation Engineer", "Future Aerospace Engineer"].map((title, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.12 }}
              >
                <span className="text-[#b000ff] text-base leading-none">⍋</span>
                <span className="text-white/85 font-mono text-sm tracking-wide">{title}</span>
              </motion.div>
            ))}
            <div className="flex items-center gap-3 pt-1">
              <span className="w-3 h-3 rounded-full border border-[#b000ff] flex items-center justify-center">
                <span className="w-1 h-1 bg-[#b000ff] rounded-full" />
              </span>
              <span className="text-white/45 text-xs font-mono tracking-widest uppercase">
                Problem Solver | Innovator | Dreamer
              </span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            <button className="group relative px-6 py-3 bg-[#00f3ff] text-black font-bold text-xs tracking-widest uppercase rounded-full overflow-hidden hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.5)]">
              <span className="relative z-10">EXPLORE SYSTEM</span>
              <ChevronRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
            </button>
            <button className="px-6 py-3 border border-[#b000ff]/60 text-[#b000ff] hover:bg-[#b000ff]/10 hover:border-[#b000ff] font-bold text-xs tracking-widest uppercase rounded-full transition-all hover:scale-105 hover:shadow-[0_0_15px_rgba(176,0,255,0.3)]">
              VIEW MISSIONS
            </button>
          </div>
        </motion.div>
      </div>

      {/* ── Hologram + Portrait ───────────────────────────────────────────── */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none md:justify-end md:pr-16">
        <div className="relative w-[420px] h-[560px] flex items-center justify-center [perspective:1200px]">

          {/* ── Ground Platform Rings ──────────── */}
          {/* Outermost platform ring */}
          <motion.div
            className="absolute bottom-10 w-[400px] h-[110px] rounded-[100%] border-2 border-[#00f3ff]/35"
            style={{ rotateX: 78, boxShadow: '0 0 60px rgba(0,243,255,0.15), inset 0 0 30px rgba(0,243,255,0.05)' }}
            animate={{ rotateZ: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          {/* Mid platform ring */}
          <motion.div
            className="absolute bottom-12 w-[330px] h-[85px] rounded-[100%] border-2 border-dashed border-[#b000ff]/40"
            style={{ rotateX: 78 }}
            animate={{ rotateZ: -360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          />
          {/* Inner static ring */}
          <div
            className="absolute bottom-14 w-[260px] h-[65px] rounded-[100%] border border-white/15"
            style={{ transform: 'rotateX(78deg)' }}
          />

          {/* ── Animated Light Pulse Beneath Portrait ──────────── */}
          {/* Bright pulsing ground glow */}
          <motion.div
            className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[220px] h-[50px] rounded-full"
            style={{ background: 'radial-gradient(ellipse, rgba(0,243,255,0.6) 0%, rgba(100,0,255,0.2) 60%, transparent 80%)' }}
            animate={{
              opacity: [0.4, 1, 0.4],
              scaleX: [0.85, 1.1, 0.85],
              scaleY: [0.85, 1.05, 0.85],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Secondary diffuse pulse */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[350px] h-[60px] rounded-full blur-2xl"
            style={{ background: 'radial-gradient(ellipse, rgba(0,200,255,0.25) 0%, transparent 70%)' }}
            animate={{ opacity: [0.2, 0.6, 0.2], scaleX: [0.9, 1.15, 0.9] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          />

          {/* ── Vertical / Orbital Rings ──────────── */}
          {/* Outermost slow orbit */}
          <motion.div
            className="absolute inset-2 rounded-full border border-[#00f3ff]/15"
            animate={{ rotateY: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          {/* Tilted cyan ring */}
          <motion.div
            className="absolute inset-8 rounded-full border border-[#00f3ff]/25"
            style={{ rotateZ: 25 }}
            animate={{ rotateY: 360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          />
          {/* Purple counter-ring */}
          <motion.div
            className="absolute inset-16 rounded-full border border-[#b000ff]/30"
            animate={{ rotateY: -360 }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          />
          {/* Slow equatorial rotation */}
          <motion.div
            className="absolute inset-0 rounded-full border border-[#00f3ff]/08"
            animate={{ rotateZ: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          />

          {/* ── Portrait ──────────── */}
          <div className="relative z-20 w-[290px] h-[420px] flex items-end justify-center overflow-hidden">
            {/* Cyan bottom-glow base */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[220px] h-[140px] bg-[#00f3ff]/20 blur-3xl rounded-full pointer-events-none" />

            {/* Portrait Image – unchanged */}
            <div className="relative w-full h-full">
              <Image
                src="/portrait.jpg"
                alt="Barak Nachibati - AI Commander"
                fill
                className="object-cover object-top"
                style={{
                  filter: "drop-shadow(0 0 20px rgba(0,243,255,0.4)) drop-shadow(0 0 40px rgba(176,0,255,0.25))",
                }}
                priority
              />

              {/* Holographic Scan Line */}
              <motion.div
                className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f3ff]/70 to-transparent pointer-events-none"
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              />

              {/* Screen-blend overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a00f3]/10 via-transparent to-[#00f3ff]/5 pointer-events-none mix-blend-screen" />
              {/* Bottom fade */}
              <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-[#020205] to-transparent pointer-events-none" />
            </div>

            {/* Cyan left-edge glow */}
            <div className="absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#00f3ff]/20 to-transparent pointer-events-none" />
            {/* Purple right-edge glow */}
            <div className="absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#b000ff]/20 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* ── Scroll Indicator ──────────────────────────────────────────────── */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50">
        <div className="w-4 h-7 rounded-full border border-white/40 flex justify-center p-1">
          <motion.div
            className="w-1 h-1.5 bg-[#00f3ff] rounded-full"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
        <span className="text-[8px] font-mono tracking-widest uppercase">SCROLL DOWN</span>
      </div>

    </div>
  );
}
