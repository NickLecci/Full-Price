'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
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

const SLOT_SPACING_VW = 7;
const SLOT_SCALE = 0.17;
const SLOT_Y_VH = 32;

const PER_MEMBER_VH = 120;
const SIGNATURE_BUFFER_VH = 90;
const MEMBER_END_FRACTION =
  (TEAM.length * PER_MEMBER_VH) / (TEAM.length * PER_MEMBER_VH + SIGNATURE_BUFFER_VH);

function slotXOffsetVw(index: number, total: number) {
  return (index - (total - 1) / 2) * SLOT_SPACING_VW;
}

function MemberScene({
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
  const side: 'right' | 'left' = index % 2 === 0 ? 'right' : 'left';
  const start = (index / total) * MEMBER_END_FRACTION;
  const end = ((index + 1) / total) * MEMBER_END_FRACTION;
  const local = useTransform(scrollYProgress, [start, end], [0, 1]);

  const photoEnter = side === 'right' ? '-100vw' : '100vw';
  const photoSettled = side === 'right' ? '25vw' : '-25vw';
  const slotX = `${slotXOffsetVw(index, total)}vw`;

  const photoX = useTransform(
    local,
    [0, 0.15, 0.3, 0.85, 1],
    [photoEnter, '0vw', photoSettled, photoSettled, slotX]
  );
  const photoY = useTransform(local, [0.85, 1], ['0vh', `${SLOT_Y_VH}vh`]);
  const photoScale = useTransform(local, [0.85, 1], [1, SLOT_SCALE]);
  const photoOpacity = useTransform(local, [0, 0.05, 1], [0, 1, 1]);

  const textFar = side === 'right' ? '-100vw' : '100vw';
  const textNear = side === 'right' ? '-25vw' : '25vw';

  const textX = useTransform(
    local,
    [0, 0.2, 0.35, 0.75, 0.9, 1],
    [textFar, textFar, textNear, textNear, textFar, textFar]
  );
  const textOpacity = useTransform(local, [0.2, 0.35, 0.75, 0.9], [0, 1, 1, 0]);

  return (
    <>
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          x: photoX,
          y: photoY,
          scale: photoScale,
          opacity: photoOpacity,
          willChange: 'transform, opacity',
        }}
      >
        <div
          className="relative aspect-square w-[min(70vw,52vh)]"
          style={{ background: 'var(--ed-bg-alt)' }}
        >
          <Image
            src={member.photo}
            alt={member.name}
            fill
            sizes="(max-width: 768px) 70vw, 52vh"
            className="object-cover"
            priority={index < 2}
          />
        </div>
      </motion.div>

      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          x: textX,
          opacity: textOpacity,
          willChange: 'transform, opacity',
        }}
      >
        <div className="w-[min(90vw,28rem)] px-4">
          <p
            className="ed-eyebrow mb-4"
            style={{ color: 'var(--ed-accent)' }}
          >
            {t(`editorial.team.members.${member.slug}.role`)}
          </p>
          <h3 className="ed-display text-3xl md:text-5xl leading-tight mb-5">
            {member.name}
          </h3>
          <p className="text-base md:text-lg leading-relaxed ed-muted">
            {t(`editorial.team.members.${member.slug}.bio`)}
          </p>
        </div>
      </motion.div>
    </>
  );
}

export default function ScrollyTeam() {
  const { t } = useTranslations();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [currentIndex, setCurrentIndex] = useState(1);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const n = Math.min(Math.floor(v * TEAM.length) + 1, TEAM.length);
    setCurrentIndex(n);
  });

  const sigFadeInStart = MEMBER_END_FRACTION;
  const sigFadeInEnd = MEMBER_END_FRACTION + (1 - MEMBER_END_FRACTION) * 0.25;
  const sigGrowStart = MEMBER_END_FRACTION + (1 - MEMBER_END_FRACTION) * 0.55;
  const signatureOpacity = useTransform(
    scrollYProgress,
    [sigFadeInStart, sigFadeInEnd, sigGrowStart, 1],
    [0, 1, 1, 0]
  );
  const signatureY = useTransform(scrollYProgress, [sigFadeInStart, sigFadeInEnd], [16, 0]);
  const signatureFontSize = useTransform(
    scrollYProgress,
    [sigFadeInStart, sigGrowStart, 1],
    ['1.5rem', '1.5rem', '3rem']
  );
  const signatureLetterSpacing = useTransform(
    scrollYProgress,
    [sigFadeInStart, sigGrowStart, 1],
    ['0.32em', '0.32em', '0.4em']
  );

  return (
    <section
      ref={sectionRef}
      className="relative border-t ed-divider"
      style={{ height: `${TEAM.length * PER_MEMBER_VH + SIGNATURE_BUFFER_VH}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute top-24 md:top-28 left-0 right-0 flex justify-between items-baseline px-8 md:px-16 z-20 pointer-events-none">
          <p className="ed-eyebrow">{t('editorial.team.eyebrow')}</p>
          <p className="ed-eyebrow tabular-nums">
            <span style={{ color: 'var(--ed-accent)' }}>
              {String(currentIndex).padStart(2, '0')}
            </span>
            <span className="mx-1 opacity-40">/</span>
            <span className="opacity-60">
              {String(TEAM.length).padStart(2, '0')}
            </span>
          </p>
        </div>

        {TEAM.map((m, i) => (
          <MemberScene
            key={m.slug}
            member={m}
            index={i}
            total={TEAM.length}
            scrollYProgress={scrollYProgress}
            t={t}
          />
        ))}

        <motion.div
          className="absolute left-0 right-0 flex justify-center pointer-events-none z-20"
          style={{
            top: '86vh',
            opacity: signatureOpacity,
            y: signatureY,
            willChange: 'transform, opacity',
          }}
        >
          <motion.p
            className="ed-display uppercase whitespace-nowrap"
            style={{
              color: 'var(--ed-text)',
              fontSize: signatureFontSize,
              letterSpacing: signatureLetterSpacing,
            }}
          >
            The Full Price Team
          </motion.p>
        </motion.div>

        <div
          className="absolute bottom-0 left-0 right-0 h-px z-20"
          style={{ background: 'var(--ed-divider)' }}
        >
          <motion.div
            className="h-full origin-left"
            style={{ background: 'var(--ed-accent)', scaleX: scrollYProgress }}
          />
        </div>
      </div>
    </section>
  );
}
