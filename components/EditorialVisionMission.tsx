'use client';

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useRef } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

const NAVY = 'var(--ed-text)';
const IVORY = 'oklch(0.96 0.012 85)';
const IVORY_FAINT = 'oklch(0.96 0.012 85 / 0.18)';
// Editorial/Monocle palette — warmer, less saturated than the brand cyan/gold.
// Cream-on-ivory beam instead of pure yellow, terracotta accent for warmth.
const CREAM = 'oklch(0.92 0.06 80)';      // warm paper-cream
const OCHRE = 'oklch(0.78 0.13 75)';      // softened ochre
const TERRACOTTA = 'oklch(0.62 0.13 40)'; // earth-warm haze
const STROKE = 'oklch(0.94 0.015 80)';    // ivory line-art stroke color
const GOLD = OCHRE;                        // legacy alias — text uses ochre now
const EASE = [0.22, 1, 0.36, 1] as const;

// ─── Block ────────────────────────────────────────────────────────────────────
function Block({
  label,
  body,
  delay,
  labelColor,
  bodyColor,
  dividerColor,
}: {
  label: string;
  body: string;
  delay: number;
  labelColor: string;
  bodyColor: string;
  dividerColor: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      <p className="ed-eyebrow mb-6" style={{ color: labelColor }}>
        {label}
      </p>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, delay: delay + 0.2, ease: EASE }}
        style={{ transformOrigin: 'left', background: dividerColor }}
        className="h-px w-16 mb-8"
      />
      <p
        className="ed-display text-2xl md:text-3xl lg:text-[2.25rem] leading-[1.25] tracking-tight"
        style={{ color: bodyColor }}
      >
        {body}
      </p>
    </motion.div>
  );
}

function Content({ t }: { t: (k: string) => string }) {
  // Body labels and text are NAVY (= bg, invisible until beam passes behind).
  // The top eyebrow is the editorial section label — kept visible (ochre) as
  // a typographical wayfinder; the reveal magic is for the body text.
  return (
    <>
      <p className="ed-eyebrow mb-16 md:mb-20" style={{ color: OCHRE, opacity: 0.85 }}>
        {t('editorial.visionMission.eyebrow')}
      </p>
      <div className="grid md:grid-cols-2 gap-14 md:gap-20">
        <Block
          label={t('editorial.visionMission.vision.label')}
          body={t('editorial.visionMission.vision.body')}
          delay={0}
          labelColor={NAVY}
          bodyColor={NAVY}
          dividerColor={NAVY}
        />
        <Block
          label={t('editorial.visionMission.mission.label')}
          body={t('editorial.visionMission.mission.body')}
          delay={0.15}
          labelColor={NAVY}
          bodyColor={NAVY}
          dividerColor={NAVY}
        />
      </div>
    </>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
// Lamp position constants. Lighthouse is positioned so that the lamp (at SVG
// y=81 in a 360-tall SVG) aligns vertically with the section's center —
// where the body text lives. This way the horizontal beam exits the lamp
// at the same Y as the text, and the cone fans symmetrically around it.
const LAMP_X_PX = 80;
const LAMP_OFFSET_FROM_CENTER_PX = 0; // lamp at section vertical center

export default function EditorialVisionMission() {
  const { t } = useTranslations();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-driven progress on a STICKY section. Outer is 200vh tall, inner
  // sticks at top-0 with h-screen → during the 100vh "sticky window" the
  // animation plays. Offset 'start start'..'end end' maps progress 0..1
  // exactly to that window.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // beamReach = how far the beam has extended laterally (% of section width).
  // Reaches full at 75% of the sticky window — leaving 25% as "read time"
  // with the beam fully on before the section releases.
  const beamReach = useTransform(scrollYProgress, [0, 0.75], [0, 110]);

  // SVG cone is designed at 1800px wide; we scale it horizontally so its
  // visual reach matches beamReach as a % of the section. Sized generously
  // (2000px assumed) so the beam reaches the far-right edge on wide viewports.
  const SVG_WIDTH = 1800;
  const APPROX_SECTION_W = 2000;
  const beamScaleX = useTransform(
    beamReach,
    (r) => (r / 100) * (APPROX_SECTION_W / SVG_WIDTH)
  );


  // Lamp occulting pulse — Mediterranean lighthouse rhythm.
  const lampPulse = reduceMotion
    ? { opacity: 1 }
    : { opacity: [1, 1, 0.4, 1, 0.4, 1] };
  const lampPulseTransition = reduceMotion
    ? { duration: 0 }
    : {
        duration: 6,
        repeat: Infinity,
        ease: 'linear' as const,
        times: [0, 0.62, 0.7, 0.8, 0.88, 1],
      };

  return (
    <section
      ref={sectionRef}
      className="relative md:h-[200vh]"
      aria-labelledby="vm-heading"
      style={{ backgroundColor: NAVY }}
    >
    <div
      className="md:sticky md:top-0 md:h-screen md:overflow-hidden md:flex md:flex-col md:justify-center relative py-28 md:py-0 px-6 isolate"
      style={{ backgroundColor: NAVY }}
    >
      {/* ─── Lighthouse — line-art / engraving (Monocle editorial) ──────── */}
      <div
        aria-hidden
        className="hidden md:block absolute left-2 lg:left-6 pointer-events-none z-0"
        style={{ top: 'calc(50% - 81px)' }}
      >
        <svg
          width="120"
          height="360"
          viewBox="0 0 120 360"
          fill="none"
          stroke={STROKE}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <defs>
            <radialGradient id="lhLamp" cx="0.5" cy="0.5" r="0.55">
              <stop offset="0%" stopColor="#FFF6D4" />
              <stop offset="55%" stopColor={OCHRE} />
              <stop offset="100%" stopColor={OCHRE} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Rocky base — etched scribble silhouette */}
          <path d="M 0 332 L 8 320 L 18 326 L 30 308 L 42 322 L 56 300 L 68 322 L 82 312 L 96 322 L 108 314 L 120 320" />
          {/* Hatching for shadow under base */}
          {[336, 344, 352].map((y, i) => (
            <line key={i} x1="0" y1={y} x2="120" y2={y} strokeWidth="0.5" opacity={0.5 - i * 0.12} />
          ))}

          {/* Tower body — open rectangle outline */}
          <path d="M 36 308 L 40 250 L 80 250 L 84 308" />
          <line x1="36" y1="308" x2="84" y2="308" />
          {/* Door */}
          <rect x="56" y="284" width="8" height="22" rx="0.5" />
          <line x1="60" y1="284" x2="60" y2="306" strokeWidth="0.6" opacity="0.7" />

          {/* Tower upper — tapered */}
          <path d="M 40 250 L 44 108 L 76 108 L 80 250" />

          {/* Indicate red bands as horizontal hatching (engraving style) */}
          {[
            [142, 162],
            [178, 198],
            [214, 234],
          ].map(([y0, y1], i) => {
            const lines: React.ReactElement[] = [];
            for (let y = y0; y <= y1; y += 1.6) {
              lines.push(
                <line
                  key={`b-${i}-${y}`}
                  x1="44"
                  y1={y}
                  x2="76"
                  y2={y}
                  strokeWidth="0.4"
                  opacity="0.55"
                />
              );
            }
            // Bracket the band with a slightly thicker rule
            lines.push(
              <line key={`b-${i}-top`} x1="44" y1={y0} x2="76" y2={y0} strokeWidth="0.8" />
            );
            lines.push(
              <line key={`b-${i}-bot`} x1="44" y1={y1} x2="76" y2={y1} strokeWidth="0.8" />
            );
            return <g key={i}>{lines}</g>;
          })}

          {/* Tiny windows — open squares */}
          {[120, 156, 192, 228].map((y, i) => (
            <rect key={i} x="58" y={y} width="4" height="7" strokeWidth="0.6" />
          ))}

          {/* Gallery walkway — thin horizontal with pillarettes */}
          <line x1="36" y1="100" x2="84" y2="100" strokeWidth="1.4" />
          <line x1="36" y1="108" x2="84" y2="108" />
          {[40, 48, 56, 64, 72, 80].map((x, i) => (
            <line key={i} x1={x} y1="92" x2={x} y2="100" strokeWidth="0.5" opacity="0.7" />
          ))}

          {/* Lantern room — outlined rectangle with mullions */}
          <rect x="44" y="62" width="32" height="38" strokeWidth="1.4" />
          {[52, 60, 68].map((x) => (
            <line key={x} x1={x} y1="62" x2={x} y2="100" strokeWidth="0.5" opacity="0.85" />
          ))}
          <line x1="44" y1="80" x2="76" y2="80" strokeWidth="0.5" opacity="0.85" />

          {/* Lamp glow — pulses */}
          <motion.circle
            cx="60"
            cy="81"
            r="14"
            fill="url(#lhLamp)"
            stroke="none"
            animate={lampPulse}
            transition={lampPulseTransition}
            style={{ filter: 'blur(1.5px)' }}
          />
          <motion.circle
            cx="60"
            cy="81"
            r="2.5"
            fill="#FFF6D4"
            stroke="none"
            animate={lampPulse}
            transition={lampPulseTransition}
          />

          {/* Domed roof — open arc */}
          <path d="M 40 62 Q 60 38 80 62" strokeWidth="1.4" />
          <line x1="40" y1="62" x2="80" y2="62" strokeWidth="0.6" opacity="0.6" />

          {/* Lightning rod */}
          <line x1="60" y1="40" x2="60" y2="22" strokeWidth="1" />
          <circle cx="60" cy="20" r="1.6" fill={STROKE} stroke="none" />
          {/* Tiny finial cross */}
          <line x1="56" y1="26" x2="64" y2="26" strokeWidth="0.5" opacity="0.6" />

          {/* Compass-rose decorative tick to the side (editorial flourish) */}
          <g opacity="0.35" strokeWidth="0.5">
            <circle cx="106" cy="80" r="6" />
            <line x1="106" y1="74" x2="106" y2="86" />
            <line x1="100" y1="80" x2="112" y2="80" />
            <text
              x="106"
              y="68"
              textAnchor="middle"
              fontSize="4"
              fill={STROKE}
              stroke="none"
              style={{ letterSpacing: '0.2em' }}
            >
              N
            </text>
          </g>
        </svg>
      </div>

      {/* ─── Always-on lamp halo (warm cream, visible at scroll=0) ────────── */}
      <div
        aria-hidden
        className="hidden md:block absolute pointer-events-none z-0"
        style={{
          left: `${LAMP_X_PX - 80}px`,
          top: `calc(50% - ${LAMP_OFFSET_FROM_CENTER_PX + 80}px)`,
          width: 160,
          height: 160,
          background: `radial-gradient(circle, rgba(255,246,212,0.65) 0%, rgba(217,164,65,0.32) 28%, rgba(176,108,53,0.10) 55%, rgba(176,108,53,0) 72%)`,
          mixBlendMode: 'screen',
          filter: 'blur(12px)',
        }}
      />

      {/* ─── Beam — horizontal cone, extends laterally with scroll ────────── */}
      <motion.div
        aria-hidden
        className="hidden md:block absolute pointer-events-none z-0"
        style={{
          left: `${LAMP_X_PX}px`,
          top: `calc(50% - ${LAMP_OFFSET_FROM_CENTER_PX}px)`,
          width: '0',
          height: '0',
          transformOrigin: '0% 50%',
          scaleX: beamScaleX,
        }}
      >
        <svg
          width="1800"
          height="900"
          viewBox="0 0 1800 900"
          overflow="visible"
          style={{
            position: 'absolute',
            left: 0,
            top: '-450px',
            mixBlendMode: 'screen',
          }}
          aria-hidden
        >
          <defs>
            {/* Watercolor displacement — uneven paper-on-paint feel */}
            <filter id="vmBeamWater" x="-10%" y="-30%" width="120%" height="160%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.025"
                numOctaves="2"
                seed="3"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="22"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            {/* Soft halo blur */}
            <filter id="vmBeamBlur" x="-5%" y="-50%" width="110%" height="200%">
              <feGaussianBlur stdDeviation="26" />
            </filter>
            {/* Paper-grain overlay (subtle dots) */}
            <filter id="vmGrain" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves="2"
                seed="7"
              />
              <feColorMatrix
                values="0 0 0 0 0.95
                        0 0 0 0 0.88
                        0 0 0 0 0.72
                        0 0 0 0.20 0"
              />
              <feComposite in2="SourceGraphic" operator="in" />
            </filter>

            <linearGradient id="vmBeamCore" x1="0" x2="1" y1="0.5" y2="0.5">
              <stop offset="0%" stopColor="#FFF6D4" stopOpacity="0.92" />
              <stop offset="22%" stopColor={CREAM} stopOpacity="0.60" />
              <stop offset="58%" stopColor={OCHRE} stopOpacity="0.30" />
              <stop offset="100%" stopColor={OCHRE} stopOpacity="0" />
            </linearGradient>
            <linearGradient id="vmBeamHalo" x1="0" x2="1" y1="0.5" y2="0.5">
              <stop offset="0%" stopColor={CREAM} stopOpacity="0.55" />
              <stop offset="50%" stopColor={TERRACOTTA} stopOpacity="0.22" />
              <stop offset="100%" stopColor={TERRACOTTA} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer halo — apex tight, wide aperture both up AND down. */}
          <polygon
            points="0,420 1800,-150 1800,1150 0,480"
            fill="url(#vmBeamHalo)"
            filter="url(#vmBeamBlur)"
          />
          {/* Mid cone — main body of the beam, wide vertical spread. */}
          <g filter="url(#vmBeamWater)">
            <polygon points="0,435 1800,50 1800,950 0,465" fill="url(#vmBeamCore)" />
          </g>
          {/* Inner soft ray — bright cream core, opened wider */}
          <polygon
            points="0,445 1800,250 1800,750 0,455"
            fill="#FFF6D4"
            opacity="0.34"
            filter="url(#vmBeamWater)"
          />
          {/* Paper-grain overlay confined to the cone area */}
          <g filter="url(#vmGrain)" opacity="0.5" style={{ mixBlendMode: 'overlay' }}>
            <polygon points="0,435 1800,50 1800,950 0,465" fill="#FFFFFF" />
          </g>
        </svg>
      </motion.div>

      {/* ─── Content — single layer, all NAVY (same as bg) ────────────────── */}
      <div className="max-w-6xl mx-auto relative z-10 md:pl-40 lg:pl-48">
        <div id="vm-heading">
          <Content t={t} />
        </div>
      </div>
    </div>
    </section>
  );
}
