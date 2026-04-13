"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// ─── Chart path (portfolio growth trend) ─────────────────────────────────────
const chartPoints = [
  [0, 80], [40, 72], [80, 68], [120, 58], [160, 62], [200, 48],
  [240, 40], [280, 32], [320, 20], [360, 10],
];
const pathD = `M ${chartPoints.map(([x, y]) => `${x},${y}`).join(" L ")}`;
const fillD = `M 0,100 L ${chartPoints.map(([x, y]) => `${x},${y}`).join(" L ")} L 360,100 Z`;

// ─── Property types — real cities Full Price operates in ─────────────────────
const properties = [
  { name: "B&B · Firenze", loc: "Tuscany, Italy", occ: 88, service: "Revenue Plan" },
  { name: "Apartment · Milano", loc: "Lombardy, Italy", occ: 76, service: "Revenue Plan" },
  { name: "Agriturismo · Umbria", loc: "Umbria, Italy", occ: 81, service: "Full Vision" },
];

// ─── Fixed stats (real data only) ────────────────────────────────────────────
const statsData = [
  { icon: "🏡", value: "5,000+", label: "Properties" },
  { icon: "🌍", value: "17", label: "Countries" },
  { icon: "💰", value: "€180M+", label: "Revenue Managed" },
  { icon: "🎯", value: "60%→88%", label: "Occupancy Result" },
];

// ─── Revenue chart ────────────────────────────────────────────────────────────
function RevenueChart() {
  const ref = useRef<SVGPathElement>(null);
  const [length, setLength] = useState(0);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (ref.current) {
      setLength(ref.current.getTotalLength());
      setTimeout(() => setDrawn(true), 800);
    }
  }, []);

  return (
    <div className="glass rounded-2xl p-5 border border-white/7">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-xs text-[#8b949e]">Portfolio Growth Since 2017</div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-xl font-bold text-[#f0f6fc]"
            style={{ fontFamily: "var(--font-space)" }}
          >
            5,000+ Properties
            <span className="text-xs text-[#34d399] ml-2 font-semibold">17 countries</span>
          </motion.div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#34d399]/10 border border-[#34d399]/20">
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#34d399]"
          />
          <span className="text-[10px] font-semibold text-[#34d399]">LIVE</span>
        </div>
      </div>
      <svg viewBox="0 0 360 100" className="w-full h-20" preserveAspectRatio="none">
        <defs>
          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#03A4EF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#03A4EF" stopOpacity="0" />
          </linearGradient>
        </defs>
        {drawn && (
          <motion.path
            d={fillD}
            fill="url(#chartFill)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        )}
        <path
          ref={ref}
          d={pathD}
          fill="none"
          stroke="#03A4EF"
          strokeWidth="2"
          strokeLinecap="round"
          style={{
            strokeDasharray: length || 0,
            strokeDashoffset: drawn ? 0 : length || 0,
            transition: drawn ? "stroke-dashoffset 1.5s ease-out" : "none",
          }}
        />
        {drawn && (
          <motion.circle cx="360" cy="10" r="4" fill="#03A4EF"
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: 1.6, type: "spring" }}
          />
        )}
      </svg>
    </div>
  );
}

// ─── Occupancy ring ───────────────────────────────────────────────────────────
function OccupancyRing({ value, label, color = "#03A4EF" }: { value: number; label: string; color?: string }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setProgress(value / 100), 900);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-32 h-32 overflow-visible flex items-center justify-center">
        <svg className="w-full h-full -rotate-90" viewBox="-10 -10 92 92">
          <circle cx="36" cy="36" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="5"
            strokeLinecap="round" strokeDasharray={circ}
            style={{
              strokeDashoffset: circ * (1 - progress),
              transition: "stroke-dashoffset 1.2s ease-out",
              filter: `drop-shadow(0 0 6px ${color})`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-[#f0f6fc]" style={{ fontFamily: "var(--font-space)" }}>
            {value}%
          </span>
        </div>
      </div>
      <span className="text-[10px] text-[#8b949e] text-center leading-tight max-w-[72px]">{label}</span>
    </div>
  );
}

// ─── Main Hero ────────────────────────────────────────────────────────────────
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const yLeft = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const yRight = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const words = ["B&Bs", "Villas", "Apartments", "Agritourisms"];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setWordIndex((i) => (i + 1) % words.length), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="dashboard" ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 55% 70% at 15% 50%, rgba(3,164,239,0.08) 0%, transparent 65%), radial-gradient(ellipse 40% 60% at 80% 40%, rgba(3,164,239,0.05) 0%, transparent 60%)",
      }} />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none z-0 hero-bottom-fade" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

        {/* ── LEFT ── */}
        <motion.div style={{ y: yLeft, opacity }} className="flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-7 rounded-full border border-[#03A4EF]/30 bg-[#03A4EF]/10 text-[#03A4EF] text-xs font-semibold tracking-widest uppercase w-fit"
          >
            <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-[#03A4EF]" />
            Live Revenue Intelligence
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.15] tracking-tight mb-6"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            <span className="text-[#f0f6fc]">Maximum Revenue</span>
            <br />
            <span className="text-[#f0f6fc]">for Your </span>
            <span className="relative inline-block">
              <span className="invisible select-none" aria-hidden>Agritourisms</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ y: 20, opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -20, opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="gradient-text absolute inset-0 flex items-center"
                >
                  {words[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-base md:text-lg text-[#8b949e] leading-relaxed mb-8 max-w-lg"
          >
            Dynamic pricing powered by proprietary algorithms. We manage rates,
            optimize channels, and grow revenue for{" "}
            <span className="text-[#f0f6fc]">5,000+ properties across 17 countries</span>{" "}
            — while you focus on hospitality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            <a href="#contact"
              className="px-7 py-3.5 text-sm font-bold text-[#030712] bg-[#03A4EF] rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(3,164,239,0.5)] transition-all duration-300">
              Book Free Analysis
            </a>
            <a href="#services"
              className="px-7 py-3.5 text-sm font-semibold text-[#f0f6fc] rounded-full border border-white/10 hover:border-[#03A4EF]/50 hover:bg-[#03A4EF]/10 transition-all duration-300 flex items-center gap-2">
              See Services <span className="text-[#03A4EF]">→</span>
            </a>
          </motion.div>

          {/* ── Fixed stats frame (replaces toasts) ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="glass rounded-2xl p-4 border border-white/7 grid grid-cols-2 gap-3"
          >
            {statsData.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.75 + i * 0.08 }}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-white/3 hover:bg-white/5 transition-colors"
              >
                <span className="text-xl">{s.icon}</span>
                <div>
                  <div className="text-sm font-bold text-[#03A4EF]" style={{ fontFamily: "var(--font-space)" }}>
                    {s.value}
                  </div>
                  <div className="text-[10px] text-[#8b949e]">{s.label}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT: Dashboard ── */}
        <motion.div
          style={{ y: yRight, opacity }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative glass rounded-3xl p-5 border border-white/8 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-[#8b949e] mb-0.5">Portfolio Overview</div>
                <div className="text-sm font-bold text-[#f0f6fc]" style={{ fontFamily: "var(--font-space)" }}>
                  Revenue Intelligence Dashboard
                </div>
              </div>
            </div>

            <RevenueChart />

            {/* Occupancy rings */}
            <div className="flex items-center justify-around mt-5 mb-5 gap-2">
              <OccupancyRing value={88} label="Peak occupancy (documented)" />
              <div className="text-center">
                <div className="text-2xl font-bold text-[#f0f6fc] mb-1" style={{ fontFamily: "var(--font-space)" }}>
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                    €180M+
                  </motion.span>
                </div>
                <div className="text-[10px] text-[#8b949e]">Annual Revenue Managed</div>
                <div className="text-[10px] font-semibold text-[#34d399] mt-0.5">across 17 countries</div>
              </div>
              <OccupancyRing value={60} label="Before Full Price" color="#8b949e" />
            </div>

            {/* Property list */}
            <div className="space-y-2">
              {properties.map((p, i) => (
                <motion.div key={p.name}
                  initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.12 }}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/3 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#03A4EF]/15 flex items-center justify-center text-sm flex-shrink-0">🏡</div>
                  <div className="w-40 flex-shrink-0">
                    <div className="text-xs font-semibold text-[#f0f6fc] truncate">{p.name}</div>
                    <div className="text-[10px] text-[#8b949e] truncate">{p.loc}</div>
                  </div>
                  <div className="flex items-start gap-3 flex-shrink-0 pt-1">
                    <div className="w-16 h-2 rounded-full bg-white/8 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p.occ}%` }}
                        transition={{ delay: 1 + i * 0.15, duration: 0.8, ease: "easeOut" }}
                        className="h-full rounded-full bg-[#03A4EF]"
                      />
                    </div>
                    <span className="text-[10px] text-[#8b949e] w-8">{p.occ}%</span>
                    <span className="text-[10px] font-semibold text-[#03A4EF]">{p.service}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="absolute -inset-4 rounded-3xl -z-10 pointer-events-none"
            style={{ background: "radial-gradient(circle at 50% 50%, rgba(3,164,239,0.12) 0%, transparent 70%)", filter: "blur(30px)" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
