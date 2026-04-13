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
}

export default function DustEffect() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles in SVG coordinates (0-1000 viewBox)
    const newParticles: Particle[] = Array.from({ length: 400 }, (_, i) => {
      const duration = Math.random() * 8 + 12; // 12-20 seconds
      return {
        id: i,
        cx: Math.random() * 1000,
        cy: Math.random() * 600,
        r: Math.random() * 0.5 + 0.2, // 0.2-0.7 SVG units (MOLTO PIÙ PICCOLE)
        duration,
        delay: (i / 200) * duration, // Distribuisci linearmente il delay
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
          fill="#03A4EF"
          initial={{ cx: -50 }}
          animate={{
            cx: 1050,
            cy: [particle.cy, particle.cy + (Math.random() - 0.5) * 100, particle.cy],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay - (particle.duration * 0.6),
            repeat: Infinity,
            repeatDelay: 0,
            ease: "linear",
          }}
          style={{
            opacity: 0.8,
            filter: `drop-shadow(0 0 ${particle.r * 2}px rgba(3,164,239,1))`,
          }}
        />
      ))}
    </svg>
  );
}
