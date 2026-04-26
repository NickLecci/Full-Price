'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate, AnimatePresence } from 'framer-motion';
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

function CountUp({
  from,
  to,
  prefix = '',
  suffix = '',
  formatFn,
}: {
  from: number;
  to: number;
  prefix?: string;
  suffix?: string;
  formatFn?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const count = useMotionValue(from);
  const fmt = formatFn ?? ((n: number) => String(n));
  const display = useTransform(count, (v) => `${prefix}${fmt(Math.round(v))}${suffix}`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, { duration: 2.0, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, count, to]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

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
    <section className="relative py-24 md:py-40 px-6 border-t ed-divider overflow-hidden">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="ed-eyebrow mb-8"
          >
            {t('worldmap.label')}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="ed-display text-4xl md:text-6xl leading-[1.05] max-w-3xl mb-6"
          >
            {t('worldmap.title')}{' '}
            <span className="italic" style={{ color: 'var(--ed-accent)' }}>
              worldwide.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-base md:text-lg leading-relaxed max-w-xl ed-muted"
          >
            Headquartered in Florence. Working from the hills of Tuscany to Miami, Dubai, and beyond.
          </motion.p>
        </div>

        {/* Map card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden"
          style={{
            background: 'var(--ed-bg)',
            border: '1px solid var(--ed-divider)',
          }}
        >
          {/* Header bar */}
          <div
            className="flex items-center justify-between px-6 py-4"
            style={{ borderBottom: '1px solid var(--ed-divider)' }}
          >
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-2 h-2 rounded-full"
                style={{ background: 'var(--ed-accent)' }}
              />
              <span className="ed-eyebrow">Global portfolio</span>
            </div>
            <div
              className="hidden md:flex items-center gap-5 text-[10px] tracking-widest uppercase"
              style={{ color: 'var(--ed-text-muted)' }}
            >
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full inline-block" style={{ background: 'var(--ed-accent)' }} />
                HQ Firenze
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: 'var(--ed-accent)', opacity: 0.55 }} />
                Italy
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: 'var(--ed-text)' }} />
                International
              </span>
            </div>
          </div>

          {/* SVG Map */}
          <div className="relative" style={{ background: 'var(--ed-bg-alt)' }}>
            {/* Tooltip */}
            <AnimatePresence>
              {tooltip && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.15 }}
                  className="absolute z-30 px-3 py-1.5 text-xs font-semibold pointer-events-none"
                  style={{
                    left: tooltip.x + 14,
                    top: tooltip.y - 36,
                    background: 'var(--ed-text)',
                    color: 'var(--ed-bg)',
                  }}
                >
                  {tooltip.name}
                </motion.div>
              )}
            </AnimatePresence>

            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="w-full"
              style={{ display: 'block' }}
            >
              <defs>
                <filter id="mapGlowSage">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Country fills */}
              {countryPaths.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="rgba(3,164,239,0.09)"
                  stroke="rgba(10,37,64,0.16)"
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
                    stroke="rgba(3,164,239,0.32)"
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
                const isHQ = city.size === 'hq';
                const isMd = city.size === 'md';
                const r = isHQ ? 5 : isMd ? 3 : 2;
                const fill = isHQ
                  ? '#03A4EF'
                  : isMd
                    ? '#03A4EF'
                    : 'rgba(3,164,239,0.65)';

                return (
                  <g key={city.name}>
                    {isHQ && (
                      <>
                        <motion.circle
                          cx={x} cy={y} r={5}
                          fill="none" stroke="#03A4EF" strokeWidth={1}
                          animate={{ r: [5, 22], opacity: [0.55, 0] }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
                        />
                        <motion.circle
                          cx={x} cy={y} r={5}
                          fill="none" stroke="#03A4EF" strokeWidth={1}
                          animate={{ r: [5, 14], opacity: [0.4, 0] }}
                          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut', delay: 0.8 }}
                        />
                      </>
                    )}
                    <circle
                      cx={x} cy={y} r={r}
                      fill={fill}
                      filter={isHQ ? 'url(#mapGlowSage)' : undefined}
                      style={{ cursor: 'pointer' }}
                      onMouseMove={(e) =>
                        handleMouseMove(e, isHQ ? 'HQ — Firenze' : city.name)
                      }
                      onMouseLeave={() => setTooltip(null)}
                    />
                    {isHQ && (
                      <text
                        x={x} y={y - 10}
                        textAnchor="middle"
                        fontSize={7}
                        fontWeight="bold"
                        fill="#03A4EF"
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
                      fill="none" stroke="#0A2540" strokeWidth={1}
                      animate={{ r: [4, 16], opacity: [0.45, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut', delay: i * 0.4 }}
                    />
                    <circle
                      cx={x} cy={y} r={4}
                      fill="#0A2540"
                      style={{ cursor: 'pointer' }}
                      onMouseMove={(e) =>
                        handleMouseMove(e, `${city.flag} ${city.name}, ${city.country}`)
                      }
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
          <div
            className="grid grid-cols-2 md:grid-cols-4"
            style={{ borderTop: '1px solid var(--ed-divider)' }}
          >
            {[
              { from: 0, to: 7500, suffix: '+', label: 'Properties', formatFn: (n: number) => n.toLocaleString('en-US') },
              { from: 0, to: 17, label: 'Countries' },
              { from: 0, to: 180, prefix: '€', suffix: 'M+', label: 'Revenue managed' },
              { from: new Date().getFullYear(), to: 2017, label: 'In Florence since' },
            ].map((s, i, arr) => (
              <div
                key={i}
                className="flex flex-col items-center py-6 px-3 text-center"
                style={{
                  borderRight:
                    i < arr.length - 1 ? '1px solid var(--ed-divider)' : 'none',
                }}
              >
                <span
                  className="ed-display text-2xl md:text-3xl leading-none"
                  style={{ color: 'var(--ed-accent)' }}
                >
                  <CountUp
                    from={s.from}
                    to={s.to}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    formatFn={s.formatFn}
                  />
                </span>
                <span
                  className="ed-eyebrow mt-2"
                  style={{ color: 'var(--ed-text-muted)' }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* City pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mt-8"
        >
          {[
            'Firenze HQ',
            'Milano',
            'Roma',
            'Venezia',
            'Napoli',
            'Palermo',
            'Bari',
            'London',
            'Miami',
            'Dubai',
            'Santo Domingo',
            'Medellín',
            '+85 more cities',
          ].map((city) => (
            <span
              key={city}
              className="px-3 py-1 text-xs tracking-wide cursor-default transition-colors hover:text-[color:var(--ed-accent)]"
              style={{
                color: 'var(--ed-text-muted)',
                border: '1px solid var(--ed-divider)',
                background: 'var(--ed-bg)',
              }}
            >
              {city}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
