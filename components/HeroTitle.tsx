"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import DustEffect from "./DustEffect";

// Multiple chart lines — different property growth trajectories
const lines = [
  { points: [[0,320],[80,310],[160,295],[240,270],[320,240],[400,200],[480,155],[560,120],[640,90],[720,65],[800,45],[880,30],[960,20]], color: "#03A4EF", opacity: 0.9, width: 2.5, delay: 0 },
  { points: [[0,350],[80,345],[160,335],[240,318],[320,295],[400,268],[480,238],[560,210],[640,185],[720,162],[800,140],[880,118],[960,100]], color: "#38bdf8", opacity: 0.5, width: 1.5, delay: 0.3 },
  { points: [[0,370],[80,368],[160,362],[240,350],[320,332],[400,310],[480,285],[560,262],[640,242],[720,225],[800,210],[880,195],[960,182]], color: "#7dd3fc", opacity: 0.3, width: 1, delay: 0.6 },
  { points: [[0,340],[80,336],[160,326],[240,305],[320,275],[400,238],[480,195],[560,162],[640,135],[720,112],[800,95],[880,75],[960,58]], color: "#bfdbfe", opacity: 0.2, width: 1, delay: 0.9 },
];

const toPath = (pts: number[][]) =>
  pts.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");
const toFill = (pts: number[][]) =>
  `${toPath(pts)} L 960 400 L 0 400 Z`;

function ChartLine({ line, animate }: { line: typeof lines[0]; animate: boolean }) {
  const pathRef = useRef<SVGPathElement>(null);
  const [len, setLen] = useState(0);

  useEffect(() => {
    if (pathRef.current) setLen(pathRef.current.getTotalLength());
  }, []);

  const d = toPath(line.points);
  const fillD = toFill(line.points);

  return (
    <g>
      {/* Fill area */}
      <motion.path
        d={fillD}
        fill={line.color}
        fillOpacity={0}
        animate={animate ? { fillOpacity: line.opacity * 0.12 } : {}}
        transition={{ duration: 1.5, delay: line.delay + 0.5 }}
      />
      {/* Stroke */}
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke={line.color}
        strokeWidth={line.width}
        strokeOpacity={line.opacity}
        style={{
          strokeDasharray: len || 1600,
          strokeDashoffset: animate ? 0 : len || 1600,
          transition: animate ? `stroke-dashoffset 2s ease-out ${line.delay}s` : "none",
        }}
      />
    </g>
  );
}

export default function HeroTitle() {
  const ref = useRef<HTMLDivElement>(null);
  const [chartReady, setChartReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  useEffect(() => {
    const t = setTimeout(() => setChartReady(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section ref={ref} className="hero-title relative h-screen flex items-center justify-center overflow-hidden" style={{
      backgroundColor: 'var(--background)',
      transition: 'background-color 0.3s ease'
    }}>


      {/* Dust particles effect */}
      <DustEffect />


      {/* Content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 flex flex-col items-center text-center px-6 w-full"
      >
        {/* Category chip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-[#03A4EF]/30 bg-[#03A4EF]/10 text-[#f0f6fc] text-xs font-semibold tracking-widest uppercase"
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#03A4EF]"
          />
          Non-Hotel Revenue Management · Since 2017
        </motion.div>

        {/* FULL PRICE — with team image animation */}
        <div className="overflow-visible mb-4 relative inline-block">
          {/* Glow background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="absolute inset-0 -z-10"
            style={{
              background: "radial-gradient(ellipse 120% 100% at 50% 50%, var(--brand-glow, rgba(3,164,239,0.4)) 0%, rgba(3,164,239,0.2) 30%, transparent 70%)",
              filter: "blur(40px)",
              top: "-20%",
              bottom: "-20%",
              left: "-10%",
              right: "-10%",
            }}
          />

          {/* Text descending from top */}
          <motion.h1
            initial={{ y: -120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(4rem,14vw,12rem)] font-black leading-none tracking-tight text-[#f0f6fc] select-none relative z-10"
            style={{
              fontFamily: "var(--font-space)",
              letterSpacing: "-0.03em",
              filter: "drop-shadow(0 0 40px rgba(3,164,239,0.6))",
            }}
          >
            FULL PRICE
          </motion.h1>

          {/* Team image ascending from bottom — overlays to mid-text */}
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 -translate-x-1/2 top-[45%] z-20 w-[95vw] max-w-5xl pointer-events-none"
          >
            <div className="relative">
              <img
                src="/team.webp"
                alt="Full Price Team"
                className="w-full h-auto object-cover rounded-lg"
                style={{
                  maskImage: "linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0) 90%, rgba(0,0,0,0) 100%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0) 90%, rgba(0,0,0,0) 100%)",
                }}
              />
            </div>
          </motion.div>
        </div>

        {/* Spacer to push content below image */}
        <div className="h-28 md:h-40" />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-3xl text-[#8b949e] font-light tracking-wide max-w-3xl mb-10 -mt-8"
        >
          The trusted partner that turns{" "}
          <span className="text-[#FFC107] font-medium">rates into revenue</span>
          {" "}— at scale.
        </motion.p>

        {/* Scroll CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="flex flex-col items-center gap-3"
        >
          <a
            href="#dashboard"
            className="px-8 py-3.5 text-sm font-bold text-[#030712] bg-[#03A4EF] rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(3,164,239,0.5)] transition-all duration-300"
          >
            Discover More ↓
          </a>
        </motion.div>
      </motion.div>

    </section>
  );
}
