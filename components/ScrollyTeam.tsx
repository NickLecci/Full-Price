'use client';

import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  MotionValue,
} from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from '@/lib/TranslationContext';

type Member = { slug: string; name: string; photo: string };

const TEAM: Member[] = [
  { slug: 'nicosia', name: 'Marco Nicosia', photo: '/team/nicosia.jpg' },
  { slug: 'licausi', name: 'Antonio Li Causi', photo: '/team/licausi.jpg' },
  { slug: 'bonanni', name: 'Roberto Bonanni', photo: '/team/bonanni.jpg' },
  { slug: 'saracino', name: 'Marta Saracino', photo: '/team/saracino.jpg' },
  { slug: 'mayuri', name: 'Maria Mayuri', photo: '/team/mayuri.jpg' },
  { slug: 'palmieri', name: 'Fabio Palmieri', photo: '/team/palmieri.jpg' },
  { slug: 'ahmadi', name: 'Sirwan Ahmadi', photo: '/team/ahmadi.jpg' },
  { slug: 'bevere', name: 'Daniele Bevere', photo: '/team/bevere.jpg' },
  { slug: 'dellaratta', name: 'Danilo della Ratta', photo: '/team/dellaratta.jpg' },
  { slug: 'bernardi', name: 'Massimo Bernardi', photo: '/team/bernardi.jpg' },
  { slug: 'materassi', name: 'Kilian Materassi', photo: '/team/materassi.jpg' },
];

const LOGO_URL =
  'https://yt3.googleusercontent.com/ytc/AIdro_mxyql2O8uS7rneazvX4bOUtdGK1Uxwr2TfNElQhK4SaA=s160-c-k-c0x00ffffff-no-rj';

// Layout constants
const CARDS_PER_ROW = 4;
const CARD_WIDTH_VW = 12;
const CARD_GAP_VW = 1.2;
const ROW_OFFSET_VH = 14;     // vertical distance between row tops — covers info, leaves photo visible
const ARC_DEPTH_VH = 1.2;     // outer cards in the arc sit slightly lower than inner
const ROW_TILT_DEG = 4;       // tilt step between adjacent cards in an arc
const ROW_BASE_VH = -10;      // first row vertical offset from container center (smaller magnitude
                              // = first row sits lower, well below the headline at the top of the
                              // section so the title and cards never overlap)

// Deck position & initial pile spread
const DECK_X_VW = 0;
const DECK_Y_VH = 50;         // bottom-center, half-visible at the viewport bottom edge — kept
                              // well clear of the dealt rows above so the deck never reads as
                              // sitting in the middle of the laid-out hand

function CardBack() {
  return (
    <div
      className="absolute inset-0 rounded-2xl flex items-center justify-center overflow-hidden"
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        background: `
          radial-gradient(circle at 1px 1px, rgba(255,255,255,0.18) 1px, transparent 0),
          linear-gradient(135deg, #0284c7 0%, #03A4EF 50%, #0369a1 100%)
        `,
        backgroundSize: '12px 12px, cover',
        boxShadow:
          'inset 0 0 0 1px rgba(255,255,255,0.10), inset 0 -40px 80px rgba(2,49,103,0.35)',
      }}
    >
      <div
        className="absolute inset-2.5 rounded-xl pointer-events-none"
        style={{ border: '1px solid rgba(255,255,255,0.18)' }}
      />
      <div className="relative z-10 flex items-center justify-center w-[44%] aspect-square rounded-full bg-white/10 backdrop-blur-sm ring-1 ring-white/25">
        <Image
          src={LOGO_URL}
          alt=""
          width={120}
          height={120}
          unoptimized
          className="rounded-full w-[78%] h-[78%] object-contain"
          draggable={false}
        />
      </div>
    </div>
  );
}

function CardFront({
  member,
  t,
}: {
  member: Member;
  t: (k: string) => string;
}) {
  return (
    <div
      className="absolute inset-0 rounded-2xl overflow-hidden flex flex-col"
      style={{
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        transform: 'rotateY(180deg)',
        background: 'var(--ed-bg)',
      }}
    >
      {/* Square portrait — anchored to top so heads are never cropped */}
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="(max-width: 768px) 60vw, 16vw"
          className="object-cover object-top"
          priority={false}
        />
      </div>

      {/* Info — fills remaining card height */}
      <div className="p-3 md:p-3.5 flex flex-col gap-1 flex-1">
        <p
          className="ed-eyebrow text-[0.6rem]"
          style={{ color: 'var(--ed-accent)' }}
        >
          {t(`editorial.team.members.${member.slug}.role`)}
        </p>
        <h3 className="ed-display text-sm md:text-base leading-tight">
          {member.name}
        </h3>
        <p className="text-[0.7rem] leading-snug ed-muted line-clamp-3">
          {t(`editorial.team.members.${member.slug}.bio`)}
        </p>
      </div>
    </div>
  );
}

function DealtCard({
  member,
  index,
  total,
  scrollYProgress,
  t,
}: {
  member: Member;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  t: (k: string) => string;
}) {
  const row = Math.floor(index / CARDS_PER_ROW);
  const col = index % CARDS_PER_ROW;
  const cardsInRow = Math.min(CARDS_PER_ROW, total - row * CARDS_PER_ROW);
  const center = (cardsInRow - 1) / 2;
  const distFromCenter = Math.abs(col - center);

  // Final position: arc within the row, rows offset vertically
  const finalXVw = (col - center) * (CARD_WIDTH_VW + CARD_GAP_VW);
  const finalYVh = ROW_BASE_VH + row * ROW_OFFSET_VH + distFromCenter * ARC_DEPTH_VH;
  const finalRotateZDeg = (col - center) * ROW_TILT_DEG;

  // Initial pile-spread rotation so the deck looks like a pile, not a single card
  const deckRotateZDeg = ((index - (total - 1) / 2) * 1.4);

  // Each card has a slot of progress for its dealing animation. Reserve last 8% as
  // settle time so all cards end up in place before scroll completes.
  const slotStart = (index / total) * 0.92;
  const slotEnd = ((index + 1) / total) * 0.92;

  const x = useTransform(
    scrollYProgress,
    [slotStart, slotEnd],
    [`${DECK_X_VW}vw`, `${finalXVw}vw`],
  );
  const y = useTransform(
    scrollYProgress,
    [slotStart, slotEnd],
    [`${DECK_Y_VH}vh`, `${finalYVh}vh`],
  );
  const rotateZ = useTransform(
    scrollYProgress,
    [slotStart, slotEnd],
    [`${deckRotateZDeg}deg`, `${finalRotateZDeg}deg`],
  );
  const rotateY = useTransform(
    scrollYProgress,
    [slotStart, slotEnd],
    [0, 180],
  );
  const scale = useTransform(
    scrollYProgress,
    [slotStart, slotEnd],
    [0.9, 1],
  );

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        perspective: 1500,
        width: `${CARD_WIDTH_VW}vw`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        className="relative aspect-[2/3]"
        style={{
          x,
          y,
          rotateZ,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          // Stronger, more directional shadow + a faint outline so each card pops off
          // the near-white section background (cards #FFFFFF vs section #F0F7FC was too
          // subtle a contrast on its own, especially with the yellow-haloed portraits).
          boxShadow:
            '0 0 0 1px rgba(10,37,64,0.06), 0 -3px 8px -2px rgba(10,37,64,0.10), 0 10px 20px -8px rgba(10,37,64,0.30), 0 24px 36px -16px rgba(10,37,64,0.22)',
          borderRadius: '1rem',
        }}
      >
        <CardBack />
        <CardFront member={member} t={t} />
      </motion.div>
    </div>
  );
}

export default function ScrollyTeam() {
  const { t } = useTranslations();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      ref={sectionRef}
      className="relative border-t ed-divider"
      style={{ height: '500vh', background: 'var(--ed-accent-warm)' }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Header */}
        <div className="absolute top-12 md:top-20 left-0 right-0 z-20 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <p className="ed-eyebrow mb-3">{t('editorial.team.eyebrow')}</p>
            <h2 className="ed-display text-3xl md:text-5xl lg:text-6xl leading-[1.05]">
              The Full Price{' '}
              <span className="italic" style={{ color: 'var(--ed-accent)' }}>
                Team
              </span>
            </h2>
          </div>
        </div>

        {/* Cards — start at deck (bottom-center face-down), animate to dealt arc */}
        {TEAM.map((m, i) => (
          <DealtCard
            key={m.slug}
            member={m}
            index={i}
            total={TEAM.length}
            scrollYProgress={scrollYProgress}
            t={t}
          />
        ))}
      </div>
    </section>
  );
}
