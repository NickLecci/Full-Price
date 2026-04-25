'use client';

import { motion, useReducedMotion, useMotionValue } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import DustEffect from './DustEffect';
import AnimatedText from './AnimatedText';
import { useTranslations } from '@/lib/TranslationContext';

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
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // The hero scene is rendered with `position: fixed` — always anchored to the viewport
  // top, never floating up from below as a section box. The opacity we drive here is the
  // ONLY thing that decides whether the user sees it: 1 while the section's top has
  // crossed the viewport top AND its bottom hasn't left yet (= "we are inside HeroTitle"),
  // 0 in any other state. So HeroTitle never visually "arrives" — it just *is there* the
  // instant HeroMaximise finishes, and quietly disappears once we scroll past it.
  const heroOpacity = useMotionValue(reduced ? 1 : 0);
  const heroY = useMotionValue(0);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (reduced) {
      setActivated(true);
      return;
    }
    const update = () => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      // Three phases:
      //   - ENTRY (rect.top > vh): not yet in scene → opacity 0
      //   - PINNED (rect.top <= vh, rect.bottom > vh): scene fully covers viewport,
      //     fixed at top with no translation
      //   - EXIT (rect.bottom in (0, vh]): scene scrolls up naturally to make room for
      //     ScrollyVideo rising in from below — translateY equals (bottom - vh), going
      //     from 0 to -vh linearly over the last viewport-height of scroll
      //   - GONE (rect.bottom <= 0): off-screen
      if (rect.top > vh) {
        heroOpacity.set(0);
        heroY.set(0);
      } else if (rect.bottom > vh) {
        heroOpacity.set(1);
        heroY.set(0);
      } else if (rect.bottom > 0) {
        heroOpacity.set(1);
        heroY.set(rect.bottom - vh);
      } else {
        heroOpacity.set(0);
        heroY.set(-vh);
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [heroOpacity, reduced]);

  // Trigger the FULL PRICE entry animations only the first time the hero becomes
  // visible — gates whileInView-style behavior on opacity instead of intersection so
  // they don't fire silently while the wrapper is still at opacity 0.
  useEffect(() => {
    const unsub = heroOpacity.on('change', (v) => {
      if (v >= 1) setActivated(true);
    });
    return unsub;
  }, [heroOpacity]);

  return (
    <section ref={ref} className="hero-title relative h-[150vh]">
      {/* Background layer — fixed, z-2. The positive z-index is critical: it lifts this
          bg into "step 7" of the CSS stacking order (positive z), above the next section
          (ScrollyVideo) which paints with z-auto in "step 6". Without this lift,
          ScrollyVideo's sticky bg would paint OVER HeroTitle's bg as it rises into the
          viewport, so the villa would visibly climb up behind FULL PRICE during the
          handoff. With z-2, HeroTitle stays opaque until heroOpacity itself snaps to 0
          (= the moment ScrollyVideo's sticky engages at the viewport top). */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY, zIndex: 2 }}
        className="fixed inset-x-0 top-0 h-screen w-full bg-black pointer-events-none"
      />

      {/* Content layer — fixed, z-30. Sits ABOVE the shared dust at z-15 so FULL PRICE,
          chip, team image etc. paint over the particles. */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY, zIndex: 30 }}
        className="fixed inset-x-0 top-0 h-screen w-full overflow-hidden flex items-center justify-center pointer-events-none"
      >
        {/* No DustEffect here — HeroMaximise renders the single shared dust instance via
            position:fixed, which persists into this hero so particles stay continuous. */}

        <div className="relative flex flex-col items-center text-center px-6 w-full pointer-events-auto">
          {/* Category chip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={activated ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-[#03A4EF]/30 bg-[#03A4EF]/10 text-[#f0f6fc] text-xs font-semibold tracking-widest uppercase"
          >
            <motion.span
              animate={activated ? { opacity: [1, 0.3, 1] } : { opacity: 1 }}
              transition={{ duration: 1.5, repeat: activated ? Infinity : 0 }}
              className="w-1.5 h-1.5 rounded-full bg-[#03A4EF]"
            />
            {t('hero.title')}
          </motion.div>

          {/* FULL PRICE — with team image animation */}
          <div className="overflow-visible mb-4 relative inline-block">
            {/* Glow background */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={activated ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 1.2, delay: 0.5 }}
              className="absolute inset-0 -z-10"
              style={{
                background: 'radial-gradient(ellipse 120% 100% at 50% 50%, var(--brand-glow, rgba(3,164,239,0.4)) 0%, rgba(3,164,239,0.2) 30%, transparent 70%)',
                filter: 'blur(40px)',
                top: '-20%',
                bottom: '-20%',
                left: '-10%',
                right: '-10%',
              }}
            />

            {/* Animated text for FULL PRICE */}
            <motion.h1
              initial={{ opacity: 0, y: -80 }}
              animate={activated ? { opacity: 1, y: 0 } : { opacity: 0, y: -80 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(4rem,14vw,12rem)] font-black leading-none tracking-tight text-[#f0f6fc] select-none relative z-10 m-0"
              style={{ fontFamily: 'var(--font-space)', letterSpacing: '-0.03em', filter: 'drop-shadow(0 0 40px rgba(3,164,239,0.6))' }}
            >
              FULL PRICE
            </motion.h1>

            {/* Team image ascending from bottom — overlays to mid-text */}
            <motion.div
              initial={{ y: 120, opacity: 0 }}
              animate={activated ? { y: 0, opacity: 1 } : { y: 120, opacity: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-1/2 -translate-x-1/2 top-[45%] z-20 w-[95vw] max-w-5xl pointer-events-none"
            >
              <div className="relative">
                <img
                  src="/team.webp"
                  alt="Full Price Team"
                  className="w-full h-auto object-cover rounded-lg"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0) 90%, rgba(0,0,0,0) 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 65%, rgba(0,0,0,0) 90%, rgba(0,0,0,0) 100%)',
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
            animate={activated ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl md:text-3xl text-[#8b949e] font-light tracking-wide max-w-3xl mb-10 -mt-8"
          >
            {t('hero.tagline')}
          </motion.p>

          {/* Scroll CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={activated ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1.4 }}
            className="flex flex-col items-center gap-3"
          >
            <a
              href="#contact"
              className="px-8 py-3.5 text-sm font-bold text-[#030712] bg-[#03A4EF] rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(3,164,239,0.5)] transition-all duration-300"
            >
              {t('hero.cta')}
            </a>
          </motion.div>
        </div>
      </motion.div>

    </section>
  );
}
