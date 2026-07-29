"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function Background() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; opacity: number; twinkleDur: number }[]>([]);
  const [particles, setParticles] = useState<{ id: number; x: number; size: number; duration: number; delay: number; color: string }[]>([]);

  useEffect(() => {
    // 350 stars – large field, mix of tiny pin-pricks and bright clusters
    const generatedStars = Array.from({ length: 350 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() < 0.08 ? Math.random() * 3 + 2 : Math.random() * 1.5 + 0.3, // a few big, many small
      opacity: Math.random() * 0.7 + 0.25,
      twinkleDur: Math.random() * 4 + 2,
    }));
    setStars(generatedStars);

    // 50 floating particles – mix of cyan and purple
    const colors = ["#00f3ff", "#b000ff", "#ffffff"];
    const generatedParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 3 + 0.8,
      duration: Math.random() * 25 + 20,
      delay: Math.random() * 15,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setParticles(generatedParticles);
  }, []);

  if (!isMounted) return <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#020205] pointer-events-none" />;

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#020205] pointer-events-none">

      {/* Deep space base vignette */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-[#07041a] via-[#020205] to-black opacity-80" />

      {/* Aurora – top left, large cyan bloom */}
      <div
        className="absolute top-[-30%] left-[-15%] w-[130%] h-[130%] opacity-25 blur-[140px] rounded-full mix-blend-screen"
        style={{
          background: 'radial-gradient(ellipse, rgba(0,243,255,0.45) 0%, rgba(80,0,255,0.15) 45%, transparent 70%)',
          animation: 'aurora 18s ease infinite alternate',
        }}
      />

      {/* Aurora – bottom right, purple bloom */}
      <div
        className="absolute bottom-[-40%] right-[-20%] w-[110%] h-[110%] opacity-25 blur-[120px] rounded-full mix-blend-screen"
        style={{
          background: 'radial-gradient(ellipse, rgba(176,0,255,0.4) 0%, rgba(0,100,255,0.1) 50%, transparent 70%)',
          animation: 'aurora 22s ease infinite alternate-reverse',
        }}
      />

      {/* Center nebula core – a deep blue-purple glow sitting behind portrait area */}
      <div
        className="absolute top-[10%] right-[15%] w-[45%] h-[80%] opacity-30 blur-[90px] mix-blend-screen"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, rgba(100,0,255,0.5) 0%, rgba(0,100,255,0.3) 40%, transparent 70%)',
          animation: 'aurora 25s ease infinite alternate',
        }}
      />

      {/* Fine nebula dust – right cluster */}
      <div
        className="absolute top-[20%] right-[5%] w-[35%] h-[60%] opacity-15 blur-[60px] mix-blend-screen"
        style={{
          background: 'radial-gradient(ellipse, rgba(0,243,255,0.5) 0%, transparent 65%)',
          animation: 'aurora 30s ease infinite alternate-reverse',
        }}
      />

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            boxShadow: star.size > 2 ? `0 0 ${star.size * 3}px rgba(150,200,255,0.6)` : 'none',
          }}
          animate={{
            opacity: [star.opacity, star.opacity * 0.2, star.opacity],
            scale: [1, 0.7, 1],
          }}
          transition={{
            duration: star.twinkleDur,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating Particles */}
      {particles.map((p) => (
        <motion.div
          key={`p-${p.id}`}
          className="absolute rounded-full blur-[1px]"
          style={{
            left: `${p.x}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            top: '110%',
            backgroundColor: p.color,
          }}
          animate={{
            y: ["0vh", "-135vh"],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Mouse Spotlight */}
      <div
        className="absolute inset-0 z-10 transition-opacity duration-300 opacity-60"
        style={{
          background: `radial-gradient(700px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0,180,255,0.07), transparent 40%)`,
        }}
      />
    </div>
  );
}
