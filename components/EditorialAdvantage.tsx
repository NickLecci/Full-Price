'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  MotionValue,
} from 'framer-motion';
import { useTranslations } from '@/lib/TranslationContext';

const ITEMS = [
  'reliability',
  'efficiency',
  'expertise',
  'personalization',
  'innovation',
  'flexibility',
] as const;

type ItemKey = (typeof ITEMS)[number];

function useCardMotion(
  scrollYProgress: MotionValue<number>,
  index: number,
  total: number
) {
  const padded = useTransform(scrollYProgress, [0.04, 0.96], [0, 1]);
  const local = useTransform(padded, (v) => v * (total - 1) - index);

  const y = useTransform(
    local,
    [-1.2, -0.4, 0, 1, 2, 3, 4.5],
    ['55vh', '14vh', '0vh', '-7vh', '-11vh', '-14vh', '-14vh']
  );
  const scale = useTransform(
    local,
    [-1.2, 0, 1, 2, 3, 4.5],
    [0.9, 1, 0.92, 0.84, 0.76, 0.7]
  );
  const opacity = useTransform(
    local,
    [-1.2, -0.4, 0, 0.9, 2, 3, 4.5],
    [0, 0.85, 1, 0.65, 0.28, 0.1, 0]
  );
  const filter = useTransform(
    local,
    [0, 1, 2, 3, 4.5],
    ['blur(0px)', 'blur(2px)', 'blur(5px)', 'blur(9px)', 'blur(14px)']
  );

  return { y, scale, opacity, filter };
}

function Card({
  itemKey,
  index,
  total,
  scrollYProgress,
  t,
}: {
  itemKey: ItemKey;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  t: (k: string) => string;
}) {
  const { y, scale, opacity, filter } = useCardMotion(
    scrollYProgress,
    index,
    total
  );

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none"
      style={{
        y,
        scale,
        opacity,
        filter,
        willChange: 'transform, opacity, filter',
      }}
    >
      <div
        className="w-full max-w-xl p-10 md:p-14"
        style={{
          background: 'var(--ed-bg)',
          boxShadow: '0 30px 80px rgba(28,25,22,0.14), 0 4px 12px rgba(28,25,22,0.06)',
        }}
      >
        <div className="flex items-baseline gap-4 mb-6">
          <span
            className="w-3 h-3 rounded-full"
            style={{ background: 'var(--ed-accent)' }}
          />
          <span
            className="ed-display text-5xl md:text-6xl font-normal leading-none"
            style={{ color: 'var(--ed-accent)' }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="ed-display text-3xl md:text-4xl leading-tight mb-6">
          {t(`editorial.advantage.items.${itemKey}.title`)}
        </h3>

        <p className="text-base md:text-lg leading-relaxed ed-muted">
          {t(`editorial.advantage.items.${itemKey}.body`)}
        </p>
      </div>
    </motion.div>
  );
}

export default function EditorialAdvantage() {
  const { t } = useTranslations();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const [currentIndex, setCurrentIndex] = useState(1);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const padded = Math.max(0, Math.min(1, (v - 0.04) / 0.92));
    const n = Math.min(Math.round(padded * (ITEMS.length - 1)) + 1, ITEMS.length);
    setCurrentIndex(n);
  });

  const headlineParts = t('editorial.advantage.headline').split('||');

  return (
    <section
      ref={sectionRef}
      className="relative border-t ed-divider"
      style={{
        height: `${ITEMS.length * 110 + 40}vh`,
        background: 'var(--ed-bg-alt)',
      }}
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute top-24 md:top-28 left-0 right-0 flex justify-between items-start px-8 md:px-16 z-30 pointer-events-none">
          <div className="max-w-md">
            <p className="ed-eyebrow mb-3">{t('editorial.advantage.eyebrow')}</p>
            <p className="ed-display text-xl md:text-2xl leading-tight">
              {headlineParts[0]}
              {headlineParts[1] && (
                <>
                  {' '}
                  <span className="italic" style={{ color: 'var(--ed-accent)' }}>
                    {headlineParts[1]}
                  </span>
                </>
              )}
            </p>
          </div>
          <p className="ed-eyebrow tabular-nums">
            <span style={{ color: 'var(--ed-accent)' }}>
              {String(currentIndex).padStart(2, '0')}
            </span>
            <span className="mx-1 opacity-40">/</span>
            <span className="opacity-60">
              {String(ITEMS.length).padStart(2, '0')}
            </span>
          </p>
        </div>

        {ITEMS.map((item, i) => (
          <Card
            key={item}
            itemKey={item}
            index={i}
            total={ITEMS.length}
            scrollYProgress={scrollYProgress}
            t={t}
          />
        ))}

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
