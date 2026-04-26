'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

const UPLIFT = 32;
const WITHOUT_DATA = [100, 104, 99, 102, 100, 98, 103];
const WITH_DATA = [100, 107, 114, 120, 125, 129, 132];
const MONTHS = ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'];

const CHART_W = 800;
const CHART_H = 180;
const MIN_V = 92;
const MAX_V = 138;

function pointFor(value: number, index: number, len: number) {
  const x = (CHART_W / (len - 1)) * index;
  const y = CHART_H - ((value - MIN_V) / (MAX_V - MIN_V)) * CHART_H;
  return { x, y };
}

function pathFor(values: number[]): string {
  return values
    .map((v, i) => {
      const { x, y } = pointFor(v, i, values.length);
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function EditorialRevenue() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });
  const count = useMotionValue(0);
  const percent = useTransform(count, (v) => `+${Math.round(v)}%`);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, UPLIFT, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, count]);

  return (
    <section ref={ref} className="relative py-24 md:py-40 px-6 border-t ed-divider">
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 md:gap-20 items-center">
        <div className="md:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="ed-eyebrow mb-8"
          >
            {t('editorial.revenue.eyebrow')}
          </motion.p>

          <div className="flex items-baseline mb-6">
            <motion.span
              className="ed-display text-7xl md:text-8xl lg:text-9xl font-normal leading-none tracking-tight"
              style={{ color: 'var(--ed-accent)' }}
            >
              {percent}
            </motion.span>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-lg md:text-xl leading-relaxed ed-muted max-w-md"
          >
            {t('editorial.revenue.body')}
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="mt-8 text-sm ed-muted tracking-wide"
          >
            {t('editorial.revenue.caption')}
          </motion.p>
        </div>

        <div className="md:col-span-7">
          <svg
            viewBox={`-10 -20 ${CHART_W + 20} ${CHART_H + 60}`}
            className="w-full h-auto overflow-visible"
            preserveAspectRatio="none"
            onMouseLeave={() => setHoverIdx(null)}
          >
            <defs>
              <linearGradient id="edWithFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--ed-accent)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--ed-accent)" stopOpacity="0" />
              </linearGradient>
              <filter id="edGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Horizontal grid lines */}
            {[0.33, 0.66].map((f) => (
              <line
                key={f}
                x1={0}
                x2={CHART_W}
                y1={CHART_H * f}
                y2={CHART_H * f}
                stroke="rgba(28,25,22,0.08)"
                strokeWidth="1"
              />
            ))}

            {/* Area fill under WITH line */}
            <motion.path
              d={`${pathFor(WITH_DATA)} L ${CHART_W} ${CHART_H} L 0 ${CHART_H} Z`}
              fill="url(#edWithFill)"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1.4, delay: 1.5 }}
            />

            {/* WITHOUT line — dashed charcoal */}
            <motion.path
              d={pathFor(WITHOUT_DATA)}
              fill="none"
              stroke="#1C1916"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="4 6"
              opacity="0.35"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 1.4, delay: 0.4, ease: 'easeOut' }}
            />

            {/* WITH line — solid sage with subtle glow */}
            <motion.path
              d={pathFor(WITH_DATA)}
              fill="none"
              stroke="var(--ed-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#edGlow)"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Data points — WITH line */}
            {WITH_DATA.map((v, i) => {
              const { x, y } = pointFor(v, i, WITH_DATA.length);
              const isHovered = hoverIdx === i;
              return (
                <g key={`w-${i}`}>
                  <motion.circle
                    cx={x}
                    cy={y}
                    r={isHovered ? 6 : 3.5}
                    fill="var(--ed-accent)"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 1.8 + i * 0.1, ease: 'backOut' }}
                    style={{ transition: 'r 0.2s ease' }}
                  />
                  {/* Pulse ring on final point */}
                  {i === WITH_DATA.length - 1 && inView && (
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={8}
                      fill="none"
                      stroke="var(--ed-accent)"
                      strokeWidth="1.5"
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: [0.5, 2.2], opacity: [0.6, 0] }}
                      transition={{ duration: 1.8, delay: 2.8, repeat: 2, repeatDelay: 0.2 }}
                    />
                  )}
                  {/* Invisible hover target */}
                  <rect
                    x={x - 28}
                    y={0}
                    width={56}
                    height={CHART_H}
                    fill="transparent"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoverIdx(i)}
                  />
                </g>
              );
            })}

            {/* Vertical guide line on hover */}
            {hoverIdx !== null && (() => {
              const { x } = pointFor(WITH_DATA[hoverIdx], hoverIdx, WITH_DATA.length);
              const withY = pointFor(WITH_DATA[hoverIdx], hoverIdx, WITH_DATA.length).y;
              const withoutY = pointFor(WITHOUT_DATA[hoverIdx], hoverIdx, WITHOUT_DATA.length).y;
              const delta = WITH_DATA[hoverIdx] - WITHOUT_DATA[hoverIdx];
              return (
                <g style={{ pointerEvents: 'none' }}>
                  <line x1={x} x2={x} y1={0} y2={CHART_H} stroke="#1C1916" strokeWidth="1" opacity="0.15" strokeDasharray="2 3" />
                  <circle cx={x} cy={withoutY} r={4} fill="#1C1916" opacity="0.5" />
                  <circle cx={x} cy={withY} r={6} fill="var(--ed-accent)" />
                  {/* Month label at bottom */}
                  <text
                    x={x}
                    y={CHART_H + 20}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#1C1916"
                    opacity="0.55"
                    style={{ fontFamily: 'var(--font-inter)', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                  >
                    {MONTHS[hoverIdx]}
                  </text>
                  {/* Tooltip: +Δ% */}
                  <g transform={`translate(${x}, ${withY - 22})`}>
                    <rect x={-28} y={-18} width={56} height={22} rx={4} fill="#1C1916" />
                    <text
                      x={0}
                      y={-3}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#F5F1EA"
                      style={{ fontFamily: 'var(--font-inter)', fontWeight: 600 }}
                    >
                      {`+${delta}%`}
                    </text>
                  </g>
                </g>
              );
            })()}
          </svg>

          <div className="mt-8 flex gap-10 text-xs tracking-widest uppercase">
            <div className="flex items-center gap-3">
              <span className="block w-6 border-t-2 border-dashed border-[#1C1916] opacity-40" />
              <span className="ed-muted">{t('editorial.revenue.without')}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="block w-6 border-t-[2.5px] border-solid" style={{ borderColor: 'var(--ed-accent)' }} />
              <span style={{ color: 'var(--ed-accent)' }} className="font-semibold">
                {t('editorial.revenue.with')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
