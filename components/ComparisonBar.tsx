'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

const UPLIFT = 32;
const WITHOUT_DATA = [100, 105, 98, 102, 100, 99, 104];
const WITH_DATA = [100, 108, 115, 120, 125, 128, 132];

const CHART_W = 800;
const CHART_H = 200;
const MIN_V = 90;
const MAX_V = 140;

function pathFor(values: number[]): string {
  const stepX = CHART_W / (values.length - 1);
  return values
    .map((v, i) => {
      const x = i * stepX;
      const y = CHART_H - ((v - MIN_V) / (MAX_V - MIN_V)) * CHART_H;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function endY(value: number): number {
  return CHART_H - ((value - MIN_V) / (MAX_V - MIN_V)) * CHART_H;
}

export default function ComparisonBar() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -120px 0px' });
  const count = useMotionValue(0);
  const percentText = useTransform(count, (v) => `+${Math.round(v)}%`);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, UPLIFT, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, count]);

  const withoutPath = pathFor(WITHOUT_DATA);
  const withPath = pathFor(WITH_DATA);

  return (
    <section ref={ref} className="relative py-24 px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-xs md:text-sm font-semibold text-[#03A4EF] tracking-[0.3em] uppercase text-center mb-8"
        >
          {t('comparisonBar.message')}
        </motion.p>

        <div className="text-center mb-3">
          <motion.span
            className="inline-block font-bold text-7xl md:text-9xl tracking-tight leading-none bg-gradient-to-br from-[#FFD54F] via-[#FFC107] to-[#FF9800] bg-clip-text text-transparent"
            style={{ filter: 'drop-shadow(0 0 40px rgba(255,193,7,0.3))' }}
          >
            {percentText}
          </motion.span>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center text-sm md:text-base text-white/70 tracking-widest uppercase mb-14"
        >
          {t('comparisonBar.upliftLabel')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative w-full max-w-4xl mx-auto"
        >
          <svg
            viewBox={`-10 -10 ${CHART_W + 20} ${CHART_H + 20}`}
            className="w-full h-auto"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="withGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#FFC107" />
                <stop offset="100%" stopColor="#FFD54F" />
              </linearGradient>
              <linearGradient id="withFillGrad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#FFC107" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#FFC107" stopOpacity="0" />
              </linearGradient>
              <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {[0.25, 0.5, 0.75].map((f) => (
              <line
                key={f}
                x1={0}
                x2={CHART_W}
                y1={CHART_H * f}
                y2={CHART_H * f}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
            ))}

            <motion.path
              d={`${withPath} L ${CHART_W} ${CHART_H} L 0 ${CHART_H} Z`}
              fill="url(#withFillGrad)"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 1.6 }}
            />

            <motion.path
              d={withoutPath}
              fill="none"
              stroke="#03A4EF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="6 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 0.55 } : {}}
              transition={{ duration: 1.4, delay: 0.5, ease: 'easeOut' }}
            />

            <motion.path
              d={withPath}
              fill="none"
              stroke="url(#withGrad)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#lineGlow)"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : {}}
              transition={{ duration: 2, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />

            <motion.circle
              cx={CHART_W}
              cy={endY(104)}
              r="5"
              fill="#03A4EF"
              opacity="0.6"
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 1.9 }}
            />

            <motion.circle
              cx={CHART_W}
              cy={endY(132)}
              r="8"
              fill="#FFC107"
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 2.9, ease: 'backOut' }}
              style={{ filter: 'drop-shadow(0 0 12px rgba(255,193,7,0.8))' }}
            />
          </svg>

          <div className="flex justify-center gap-10 mt-8 flex-wrap">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-[3px] rounded-full bg-[#03A4EF] opacity-60" style={{ backgroundImage: 'repeating-linear-gradient(to right, #03A4EF 0 6px, transparent 6px 12px)' }} />
              <span className="text-xs md:text-sm text-white/60 tracking-wider uppercase">
                {t('comparisonBar.without')}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-[4px] rounded-full bg-gradient-to-r from-[#FFC107] to-[#FFD54F]" style={{ boxShadow: '0 0 10px rgba(255,193,7,0.6)' }} />
              <span className="text-xs md:text-sm text-[#FFC107] tracking-wider uppercase font-semibold">
                {t('comparisonBar.with')}
              </span>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 2.4 }}
          className="text-center text-xs text-white/40 mt-10 tracking-wider"
        >
          {t('comparisonBar.caption')}
        </motion.p>
      </div>
    </section>
  );
}
