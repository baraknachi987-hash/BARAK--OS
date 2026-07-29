"use client";

import { motion } from "framer-motion";
import { BookOpen, Disc, BrainCircuit, MapPin, Cpu, CheckSquare, Coffee, Wifi } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";

// ─── Technology Radar ────────────────────────────────────────────────────────
const RADAR_SKILLS = [
  { label: "AI", angle: 0,   distance: 0.42, color: "#00f3ff" },
  { label: "Python", angle: 51,  distance: 0.58, color: "#00f3ff" },
  { label: "React",  angle: 102, distance: 0.52, color: "#b000ff" },
  { label: "Next.js",angle: 153, distance: 0.60, color: "#b000ff" },
  { label: "Firebase",angle:204, distance: 0.50, color: "#00f3ff" },
  { label: "Auto.",  angle: 255, distance: 0.55, color: "#b000ff" },
  { label: "JS",     angle: 306, distance: 0.48, color: "#00f3ff" },
];

function TechRadar() {
  const cx = 110; const cy = 110; const R = 90;
  const toXY = (angle: number, dist: number) => ({
    x: cx + Math.cos((angle - 90) * Math.PI / 180) * R * dist,
    y: cy + Math.sin((angle - 90) * Math.PI / 180) * R * dist,
  });

  return (
    <GlassPanel className="p-5 flex flex-col bg-[#020205]/60 border border-white/10 rounded-2xl h-full">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Technology Radar</span>
        <span className="text-[10px] text-[#00f3ff] cursor-pointer hover:underline">View All</span>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <svg viewBox="0 0 220 220" className="w-full max-w-[220px] aspect-square overflow-visible">
          {/* Grid rings */}
          {[0.25, 0.5, 0.75, 1].map((r, i) => (
            <circle key={i} cx={cx} cy={cy} r={R * r}
              fill="none" stroke="rgba(0,243,255,0.08)" strokeWidth="1"
              strokeDasharray={i % 2 === 0 ? "3,4" : "none"}
            />
          ))}

          {/* Spoke lines */}
          {RADAR_SKILLS.map((s, i) => {
            const end = toXY(s.angle, 1.05);
            return <line key={i} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="rgba(0,243,255,0.07)" strokeWidth="1" />;
          })}

          {/* Connection polygon */}
          <motion.polygon
            points={RADAR_SKILLS.map(s => { const p = toXY(s.angle, s.distance); return `${p.x},${p.y}`; }).join(" ")}
            fill="rgba(0,243,255,0.08)" stroke="rgba(0,243,255,0.5)" strokeWidth="1.5"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />

          {/* Skill nodes */}
          {RADAR_SKILLS.map((s, i) => {
            const p = toXY(s.angle, s.distance);
            const lp = toXY(s.angle, 1.18);
            return (
              <g key={i}>
                <motion.circle cx={p.x} cy={p.y} r={5} fill={s.color}
                  initial={{ r: 0 }} animate={{ r: 5 }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  style={{ filter: `drop-shadow(0 0 4px ${s.color})` }}
                />
                <motion.circle cx={p.x} cy={p.y} r={10} fill="none" stroke={s.color} strokeWidth="0.5" opacity="0.4"
                  animate={{ r: [8, 14, 8], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2.5, delay: i * 0.3, repeat: Infinity }}
                />
                <text x={lp.x} y={lp.y} textAnchor="middle" dominantBaseline="middle"
                  fill="rgba(255,255,255,0.75)" fontSize="10" fontFamily="monospace"
                >{s.label}</text>
              </g>
            );
          })}

          {/* Center */}
          <circle cx={cx} cy={cy} r={20} fill="rgba(0,243,255,0.08)" stroke="rgba(0,243,255,0.3)" strokeWidth="1.5" />
          <motion.circle cx={cx} cy={cy} r={22} fill="none" stroke="rgba(0,243,255,0.2)" strokeWidth="1"
            animate={{ r: [20, 28, 20], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle"
            fill="#00f3ff" fontSize="11" fontFamily="monospace" fontWeight="bold"
          >BARAK</text>
        </svg>
      </div>
    </GlassPanel>
  );
}

// ─── Mission Milestone ───────────────────────────────────────────────────────
function MissionMilestone() {
  return (
    <GlassPanel className="p-5 flex flex-col items-center justify-center bg-[#020205]/60 border border-white/10 rounded-2xl h-full relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#b000ff]/80 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00f3ff]/20 to-transparent" />

      <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase mb-5 w-full text-left">Mission Milestone</span>

      {/* Hexagon badge */}
      <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
        <motion.svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
          <defs>
            <filter id="glow-hex">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <polygon points="50 3, 93 25, 93 75, 50 97, 7 75, 7 25"
            fill="rgba(0,243,255,0.06)" stroke="#00f3ff" strokeWidth="1.5"
            strokeDasharray="5,5" filter="url(#glow-hex)"
          />
          <motion.polygon points="50 3, 93 25, 93 75, 50 97, 7 75, 7 25"
            fill="none" stroke="rgba(176,0,255,0.4)" strokeWidth="0.8"
            animate={{ strokeDashoffset: [0, -40] }}
            style={{ strokeDasharray: 10 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        </motion.svg>
        <span className="text-3xl z-10 drop-shadow-[0_0_8px_rgba(0,243,255,0.8)]">🏆</span>
      </div>

      <motion.span
        className="text-[#00f3ff] font-bold tracking-widest text-sm mb-2"
        animate={{ textShadow: ["0 0 8px rgba(0,243,255,0.4)", "0 0 20px rgba(0,243,255,0.9)", "0 0 8px rgba(0,243,255,0.4)"] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        AI INNOVATOR
      </motion.span>
      <span className="text-[10px] text-center text-white/50 leading-relaxed px-4 mb-3">
        Building systems that automate real-world work.
      </span>

      {/* XP bar */}
      <div className="w-full px-4 mt-1">
        <div className="flex justify-between text-[9px] font-mono text-white/40 mb-1">
          <span>XP</span><span>500 / 1000</span>
        </div>
        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-[#00f3ff] to-[#b000ff]"
            initial={{ width: 0 }} animate={{ width: "50%" }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </div>
      </div>
    </GlassPanel>
  );
}

// ─── Mission Statistics ──────────────────────────────────────────────────────
const STATS = [
  { label: "Projects Built",   val: "12",      icon: CheckSquare, color: "#00f3ff" },
  { label: "Current Focus",    val: "AI Agents",icon: Cpu,         color: "#b000ff" },
  { label: "Coffee Needed",    val: "∞",        icon: Coffee,      color: "#00f3ff" },
  { label: "System Status",    val: "ONLINE",   icon: Wifi,        color: "#22c55e" },
  { label: "Learning Mode",    val: "ACTIVE",   icon: Disc,        color: "#b000ff" },
  { label: "Location",         val: "Kenya 🇰🇪",icon: MapPin,      color: "#00f3ff" },
];

function MissionStats() {
  return (
    <GlassPanel className="p-5 flex flex-col bg-[#020205]/60 border border-white/10 rounded-2xl h-full">
      <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase mb-5">Mission Statistics</span>

      <div className="flex flex-col gap-0 divide-y divide-white/[0.05] flex-1">
        {STATS.map((s, i) => (
          <motion.div key={i}
            className="flex items-center justify-between py-3 group"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 * i }}
          >
            <div className="flex items-center gap-2.5 text-white/50 group-hover:text-white/80 transition-colors">
              <s.icon className="w-3.5 h-3.5 shrink-0" style={{ color: s.color }} />
              <span className="text-[11px] font-mono">{s.label}</span>
            </div>
            <span className="text-sm font-bold font-mono" style={{ color: s.color === "#22c55e" ? "#22c55e" : "white" }}>
              {s.val}
            </span>
          </motion.div>
        ))}
      </div>
    </GlassPanel>
  );
}

// ─── Recent Missions ─────────────────────────────────────────────────────────
const MISSIONS = [
  { title: "ScholarFlow",  desc: "Pocket Money & School Management", status: "Testing",    icon: BookOpen,    color: "#00f3ff", dot: "bg-[#00f3ff]" },
  { title: "BARAK OS",     desc: "Personal AI OS & Portfolio",       status: "In Progress", icon: Disc,        color: "#b000ff", dot: "bg-yellow-400" },
  { title: "JARVIS AI",    desc: "Personal AI Assistant",            status: "In Progress", icon: BrainCircuit,color: "#22c55e", dot: "bg-yellow-400" },
];

function RecentMissions() {
  return (
    <GlassPanel className="p-5 flex flex-col bg-[#020205]/60 border border-white/10 rounded-2xl h-full">
      <div className="flex items-center justify-between mb-5">
        <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">Recent Missions</span>
        <span className="text-[10px] text-[#00f3ff] cursor-pointer hover:underline">View All</span>
      </div>
      <div className="flex flex-col gap-3">
        {MISSIONS.map((m, i) => (
          <motion.div key={i}
            className="flex items-center justify-between p-3 rounded-xl border border-white/5 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/15 transition-all cursor-pointer group"
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center border border-white/5"
                style={{ background: `${m.color}18` }}>
                <m.icon className="w-5 h-5" style={{ color: m.color }} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white/90 group-hover:text-[#00f3ff] transition-colors">{m.title}</span>
                <span className="text-[10px] text-white/40">{m.desc}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-white/50">{m.status}</span>
              <motion.span className={`w-1.5 h-1.5 rounded-full ${m.dot}`}
                animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Thoughts card nested below missions */}
      <div className="mt-5 pt-5 border-t border-white/[0.06]">
        <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase block mb-3">AI Thought</span>
        <div className="p-4 rounded-xl bg-white/[0.03] border border-[#b000ff]/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#b000ff]/60 to-transparent" />
          <p className="text-sm text-white/80 italic leading-relaxed mb-2">
            &ldquo;Automation shouldn&apos;t replace creativity. It should amplify it.&rdquo;
          </p>
          <span className="text-[10px] font-mono text-white/35">— July 2026</span>
        </div>
      </div>
    </GlassPanel>
  );
}

// ─── Main Export ─────────────────────────────────────────────────────────────
export function BottomPanels() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <RecentMissions />
      <TechRadar />
      <MissionMilestone />
      <MissionStats />
    </div>
  );
}
