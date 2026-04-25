"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  cx: number;
  cy: number;
  r: number;
  duration: number;
  delay: number;
  color: string;
  opacity: number;
  drift: number;
}

// Mix of celeste (brand cyan) and giallo (warm accent), with brightness
// variation via per-particle opacity for depth.
const PALETTE = [
  '#03A4EF', // brand cyan
  '#38bdf8', // sky-400
  '#7dd3fc', // sky-300 (lighter)
  '#facc15', // yellow-400 (warm accent)
  '#fde047', // yellow-300
  '#fcd34d', // amber-300
];

export default function DustEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: 450 }, (_, i) => {
      const duration = Math.random() * 8 + 12; // 12–20s
      return {
        id: i,
        cx: Math.random() * 1000,
        cy: Math.random() * 600,
        r: Math.random() * 0.4 + 0.18, // 0.18–0.58: slightly smaller than original, still visible
        duration,
        delay: (i / 225) * duration,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        opacity: Math.random() * 0.5 + 0.45, // 0.45–0.95: brighter floor, still varied
        drift: (Math.random() - 0.5) * 80, // vertical wander amplitude
      };
    });
    setParticles(newParticles);
  }, []);

  return (
    <svg
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 pointer-events-none z-0 w-full h-full"
    >
      {particles.map((particle) => (
        <motion.circle
          key={particle.id}
          cx={particle.cx}
          cy={particle.cy}
          r={particle.r}
          fill={particle.color}
          initial={{ cx: -50 }}
          animate={{
            cx: 1050,
            cy: [particle.cy, particle.cy + particle.drift, particle.cy],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay - particle.duration * 0.6,
            repeat: Infinity,
            repeatDelay: 0,
            ease: 'linear',
          }}
          style={{
            opacity: particle.opacity,
            filter: `drop-shadow(0 0 ${particle.r * 4}px ${particle.color}) drop-shadow(0 0 ${particle.r * 8}px ${particle.color})`,
          }}
        />
      ))}
    </svg>
  );
}
