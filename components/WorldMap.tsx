'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import * as d3geo from 'd3-geo';
import * as topojson from 'topojson-client';
import type { Topology } from 'topojson-specification';
import type { GeometryCollection } from 'topojson-specification';
import { useTranslations } from '@/lib/TranslationContext';

// ─── Real cities from Full Price website ─────────────────────────────────────
const italianCities = [
  { name: "Firenze", coords: [11.26, 43.77] as [number, number], size: "hq" as const },
  { name: "Milano", coords: [9.19, 45.46] as [number, number], size: "md" as const },
  { name: "Roma", coords: [12.49, 41.89] as [number, number], size: "md" as const },
  { name: "Venezia", coords: [12.33, 45.44] as [number, number], size: "md" as const },
  { name: "Napoli", coords: [14.27, 40.85] as [number, number], size: "md" as const },
  { name: "Bologna", coords: [11.34, 44.49] as [number, number], size: "md" as const },
  { name: "Palermo", coords: [13.36, 38.11] as [number, number], size: "md" as const },
  { name: "Bergamo", coords: [9.67, 45.69] as [number, number], size: "sm" as const },
  { name: "Brescia", coords: [10.22, 45.54] as [number, number], size: "sm" as const },
  { name: "Verona", coords: [10.99, 45.43] as [number, number], size: "sm" as const },
  { name: "Treviso", coords: [12.24, 45.67] as [number, number], size: "sm" as const },
  { name: "Padova", coords: [11.88, 45.41] as [number, number], size: "sm" as const },
  { name: "Varese", coords: [8.83, 45.82] as [number, number], size: "sm" as const },
  { name: "Como", coords: [9.09, 45.81] as [number, number], size: "sm" as const },
  { name: "Siena", coords: [11.33, 43.32] as [number, number], size: "sm" as const },
  { name: "Lucca", coords: [10.50, 43.84] as [number, number], size: "sm" as const },
  { name: "Livorno", coords: [10.31, 43.55] as [number, number], size: "sm" as const },
  { name: "Grosseto", coords: [11.11, 42.76] as [number, number], size: "sm" as const },
  { name: "Forlì", coords: [12.04, 44.22] as [number, number], size: "sm" as const },
  { name: "Cesena", coords: [12.24, 44.14] as [number, number], size: "sm" as const },
  { name: "Rimini", coords: [12.57, 44.06] as [number, number], size: "sm" as const },
  { name: "Spoleto", coords: [12.74, 42.74] as [number, number], size: "sm" as const },
  { name: "Viterbo", coords: [12.11, 42.42] as [number, number], size: "sm" as const },
  { name: "Bari", coords: [16.87, 41.12] as [number, number], size: "sm" as const },
  { name: "Lecce", coords: [18.17, 40.36] as [number, number], size: "sm" as const },
  { name: "Trani", coords: [16.42, 41.28] as [number, number], size: "sm" as const },
  { name: "Matera", coords: [16.60, 40.67] as [number, number], size: "sm" as const },
  { name: "Cosenza", coords: [16.26, 39.30] as [number, number], size: "sm" as const },
  { name: "Catania", coords: [15.09, 37.50] as [number, number], size: "sm" as const },
  { name: "Messina", coords: [15.55, 38.19] as [number, number], size: "sm" as const },
  { name: "Agrigento", coords: [13.58, 37.31] as [number, number], size: "sm" as const },
  { name: "Cefalù", coords: [14.02, 38.04] as [number, number], size: "sm" as const },
  { name: "Ischia", coords: [13.9, 40.73] as [number, number], size: "sm" as const },
  { name: "Capri", coords: [14.24, 40.55] as [number, number], size: "sm" as const },
  { name: "Jesolo", coords: [12.65, 45.53] as [number, number], size: "sm" as const },
];

const internationalCities = [
  { name: "London", country: "UK", coords: [-0.12, 51.51] as [number, number], flag: "🇬🇧" },
  { name: "Amsterdam", country: "NL", coords: [4.89, 52.37] as [number, number], flag: "🇳🇱" },
  { name: "Berlin", country: "DE", coords: [13.40, 52.52] as [number, number], flag: "🇩🇪" },
  { name: "Brussels", country: "BE", coords: [4.35, 50.85] as [number, number], flag: "🇧🇪" },
  { name: "San Francisco", country: "USA", coords: [-122.41, 37.77] as [number, number], flag: "🇺🇸" },
  { name: "Los Angeles", country: "USA", coords: [-118.24, 34.05] as [number, number], flag: "🇺🇸" },
  { name: "San Diego", country: "USA", coords: [-117.16, 32.71] as [number, number], flag: "🇺🇸" },
  { name: "Sacramento", country: "USA", coords: [-121.49, 38.58] as [number, number], flag: "🇺🇸" },
  { name: "New Orleans", country: "USA", coords: [-90.07, 29.95] as [number, number], flag: "🇺🇸" },
  { name: "Orlando", country: "USA", coords: [-81.38, 28.54] as [number, number], flag: "🇺🇸" },
  { name: "Miami", country: "USA", coords: [-80.19, 25.77] as [number, number], flag: "🇺🇸" },
  { name: "Phuket", country: "TH", coords: [98.81, 8.11] as [number, number], flag: "🇹🇭" },
  { name: "Krabi", country: "TH", coords: [98.90, 8.27] as [number, number], flag: "🇹🇭" },
  { name: "Cartagena", country: "COL", coords: [-75.51, 10.40] as [number, number], flag: "🇨🇴" },
  { name: "Barranquilla", country: "COL", coords: [-74.76, 10.96] as [number, number], flag: "🇨🇴" },
  { name: "Medellín", country: "COL", coords: [-75.50, 6.22] as [number, number], flag: "🇨🇴" },
  { name: "Bogotá", country: "COL", coords: [-74.08, 4.71] as [number, number], flag: "🇨🇴" },
  { name: "Mambrui", country: "KE", coords: [40.84, -3.27] as [number, number], flag: "🇰🇪" },
  { name: "Dubai", country: "UAE", coords: [55.27, 25.20] as [number, number], flag: "🇦🇪" },
  { name: "Santo Domingo", country: "DOM", coords: [-69.90, 18.48] as [number, number], flag: "🇩🇴" },
];

// Width/height for the SVG viewBox
const W = 960;
const H = 500;

export default function WorldMap() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10%' });
  const [countryPaths, setCountryPaths] = useState<string[]>([]);
  const [tooltip, setTooltip] = useState<{ name: string; x: number; y: number } | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  // Mercator projection centered on Europe/Atlantic
  const projection = useMemo(() =>
    d3geo.geoMercator()
      .center([15, 30])
      .scale(140)
      .translate([W / 2, H / 2]),
    []
  );

  const pathGenerator = useMemo(() => d3geo.geoPath(projection), [projection]);

  // Load and convert TopoJSON → SVG paths
  useEffect(() => {
    fetch("/world-110m.json")
      .then((r) => r.json())
      .then((topo: Topology) => {
        const geojson = topojson.feature(
          topo,
          topo.objects.countries as GeometryCollection
        );
        const paths = (geojson as GeoJSON.FeatureCollection).features.map(
          (f) => pathGenerator(f) ?? ""
        );
        setCountryPaths(paths);
      })
      .catch(console.error);
  }, [pathGenerator]);

  // Pulse loop for city dots
  useEffect(() => {
    const t = setInterval(() => setPulseKey((k) => k + 1), 3000);
    return () => clearInterval(t);
  }, []);

  // Project city coordinates → SVG pixel coords
  const projectCity = (coords: [number, number]) =>
    projection(coords) ?? [0, 0];

  const handleMouseMove = (e: React.MouseEvent<SVGCircleElement>, name: string) => {
    const rect = e.currentTarget.closest("svg")!.getBoundingClientRect();
    setTooltip({ name, x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-[#03A4EF]/25 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-widest uppercase text-[#03A4EF] mb-4"
          >
            {t('worldmap.label')}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-5xl font-bold text-[#f0f6fc] leading-tight"
            style={{ fontFamily: "var(--font-space)" }}
          >
            {t('worldmap.title')}
            <br />
            <span className="gradient-text">17 Countries. </span>
            <span className="rainbow-one">ONE</span>
            <span className="gradient-text"> Team.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-4 text-[#8b949e] max-w-lg mx-auto text-sm"
          >
            Headquartered in Florence. Operating from the hills of Tuscany
            to Miami, Dubai, and beyond.
          </motion.p>
        </div>

        {/* Map card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative glass rounded-3xl overflow-hidden border border-white/7"
          style={{ boxShadow: "0 0 60px rgba(3,164,239,0.06), inset 0 1px 0 rgba(255,255,255,0.04)" }}
        >
          {/* Header bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-[#34d399]"
              />
              <span className="text-xs font-semibold text-[#8b949e]">Live Portfolio Map</span>
            </div>
            <div className="flex items-center gap-5 text-[10px] text-[#8b949e]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#f97316] inline-block" style={{ boxShadow: "0 0 6px #f97316" }} />
                HQ Firenze
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] inline-block" />
                Italy
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] inline-block" />
                International
              </span>
            </div>
          </div>

          {/* SVG Map */}
          <div className="relative bg-[#050d18]">
            {/* Center glow */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 60% 60% at 52% 48%, rgba(3,164,239,0.05) 0%, transparent 70%)" }}
            />

            {/* Tooltip */}
            <AnimatePresence>
              {tooltip && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute z-30 px-3 py-1.5 rounded-lg bg-[#0d1117] border border-white/10 text-xs text-[#f0f6fc] font-semibold pointer-events-none shadow-xl"
                  style={{ left: tooltip.x + 14, top: tooltip.y - 36 }}
                >
                  {tooltip.name}
                </motion.div>
              )}
            </AnimatePresence>

            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full"
              style={{ display: "block" }}
            >
              <defs>
                <radialGradient id="hqGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#03A4EF" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#03A4EF" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="intlGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                </radialGradient>
                <filter id="glow-blue">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="glow-purple">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="glow-orange">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>

              {/* Country fills */}
              {countryPaths.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="#0d1a2d"
                  stroke="#1a2d45"
                  strokeWidth={0.4}
                />
              ))}

              {/* Connection lines: Florence → International */}
              {internationalCities.map((city) => {
                const [fx, fy] = projectCity([11.26, 43.77]);
                const [tx, ty] = projectCity(city.coords);
                const mx = (fx + tx) / 2;
                const my = Math.min(fy, ty) - 60;
                return (
                  <motion.path
                    key={`line-${city.name}`}
                    d={`M ${fx} ${fy} Q ${mx} ${my} ${tx} ${ty}`}
                    fill="none"
                    stroke="rgba(3,164,239,0.2)"
                    strokeWidth={0.8}
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                    transition={{ duration: 1.5, delay: 0.8 + internationalCities.indexOf(city) * 0.2 }}
                  />
                );
              })}

              {/* Italian city dots */}
              {italianCities.map((city) => {
                const [x, y] = projectCity(city.coords);
                const isHQ = city.size === "hq";
                const isMd = city.size === "md";
                const r = isHQ ? 5 : isMd ? 3 : 2;
                const color = isHQ ? "#f97316" : isMd ? "#38bdf8" : "#0ea5e9";

                return (
                  <g key={city.name}>
                    {/* Pulse rings for HQ */}
                    {isHQ && (
                      <>
                        <motion.circle
                          cx={x} cy={y} r={5}
                          fill="none" stroke="#f97316" strokeWidth={1}
                          animate={{ r: [5, 22], opacity: [0.7, 0] }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                        />
                        <motion.circle
                          cx={x} cy={y} r={5}
                          fill="none" stroke="#f97316" strokeWidth={1}
                          animate={{ r: [5, 14], opacity: [0.5, 0] }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
                        />
                      </>
                    )}
                    <circle
                      cx={x} cy={y} r={r}
                      fill={color}
                      filter={isHQ ? "url(#glow-orange)" : undefined}
                      style={{ cursor: "pointer" }}
                      onMouseMove={(e) => handleMouseMove(e, isHQ ? "🏛 HQ — Firenze" : city.name)}
                      onMouseLeave={() => setTooltip(null)}
                    />
                    {isHQ && (
                      <text
                        x={x} y={y - 10}
                        textAnchor="middle"
                        fontSize={7}
                        fontWeight="bold"
                        fill="#f97316"
                      >
                        HQ
                      </text>
                    )}
                  </g>
                );
              })}

              {/* International city dots */}
              {internationalCities.map((city, i) => {
                const [x, y] = projectCity(city.coords);
                return (
                  <g key={city.name}>
                    <motion.circle
                      cx={x} cy={y} r={4}
                      fill="none" stroke="#a78bfa" strokeWidth={1}
                      animate={{ r: [4, 16], opacity: [0.6, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: i * 0.4 }}
                    />
                    <circle
                      cx={x} cy={y} r={4}
                      fill="#a78bfa"
                      style={{ cursor: "pointer" }}
                      onMouseMove={(e) => handleMouseMove(e, `${city.flag} ${city.name}, ${city.country}`)}
                      onMouseLeave={() => setTooltip(null)}
                    />
                    <text
                      x={x} y={y - 10}
                      textAnchor="middle"
                      fontSize={9}
                    >
                      {city.flag}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bottom stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-white/5">
            {[
              { value: "5,000+", label: "Properties" },
              { value: "17", label: "Countries" },
              { value: "€180M+", label: "Revenue Managed" },
              { value: "Since 2017", label: "Headquartered in Florence" },
            ].map((s, i) => (
              <div
                key={i}
                className="flex flex-col items-center py-4 px-2 text-center border-r border-white/5 last:border-r-0"
              >
                <span className="text-lg font-bold text-[#03A4EF]" style={{ fontFamily: "var(--font-space)" }}>
                  {s.value}
                </span>
                <span className="text-[10px] text-[#8b949e] mt-0.5">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* City pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mt-6"
        >
          {["🏛 Firenze HQ", "Milano", "Roma", "Venezia", "Napoli", "Palermo", "Bari", "🇬🇧 London", "🇺🇸 Miami", "🇦🇪 Dubai", "🇩🇴 Santo Domingo", "🇺🇸 Milwaukee", "+85 more cities"].map((city) => (
            <span
              key={city}
              className="px-3 py-1 rounded-full text-[10px] text-[#8b949e] border border-white/6 bg-[#0d1117]/50 hover:border-[#03A4EF]/30 hover:text-[#03A4EF] transition-colors cursor-default"
            >
              {city}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
