'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  MotionValue,
} from 'framer-motion';
import {
  IconShieldCheck,
  IconBolt,
  IconAward,
  IconUserHeart,
  IconBulb,
  IconArrowsShuffle,
  type Icon as TablerIcon,
} from '@tabler/icons-react';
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

// Line icon for each adjective — same set, same stroke weight, same brand color, so the
// six cards read as a coherent illustrated suite instead of unrelated ornaments.
const ICONS: Record<ItemKey, TablerIcon> = {
  reliability: IconShieldCheck,
  efficiency: IconBolt,
  expertise: IconAward,
  personalization: IconUserHeart,
  innovation: IconBulb,
  flexibility: IconArrowsShuffle,
};

// Vertical offset between cards in their final stacked state. Each previous card stays
// visible by exactly this amount above the next, exposing its number/title strip.
const STACK_OFFSET_VH = 3;

// Top of the first card in the sticky container — leaves room for the eyebrow + headline
// floating in the upper-left, then begins the card stack.
const BASE_TOP_VH = 28;

function StackedCard({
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
  const finalY = `${BASE_TOP_VH + index * STACK_OFFSET_VH}vh`;

  // Each card has a "slot" of scroll progress during which it slides up from below the
  // viewport into its stacked position. Slots are evenly distributed; first card is in
  // place from the start, subsequent cards arrive sequentially.
  const slotStart = Math.max(0, (index - 0.5) / total);
  const slotEnd = Math.min(1, (index + 0.5) / total);

  const y = useTransform(
    scrollYProgress,
    [slotStart, slotEnd],
    index === 0 ? [finalY, finalY] : ['100vh', finalY],
  );

  return (
    <motion.div
      style={{
        y,
        top: 0,
        left: '50%',
        x: '-50%',
        zIndex: index + 1,
        background: 'var(--ed-bg)',
        boxShadow:
          '0 -3px 8px -2px rgba(28,25,22,0.12), 0 8px 16px -8px rgba(28,25,22,0.30), 0 18px 30px -16px rgba(28,25,22,0.22)',
        willChange: 'transform',
      }}
      className="absolute w-full max-w-xl rounded-3xl px-8 py-10 md:px-12 md:py-12"
    >
      {(() => {
        const Icon = ICONS[itemKey];
        return (
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-baseline gap-4">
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
            <Icon
              size={64}
              stroke={1.4}
              color="var(--ed-accent)"
              aria-hidden
            />
          </div>
        );
      })()}

      <h3 className="ed-display text-2xl md:text-3xl leading-tight mb-4">
        {t(`editorial.advantage.items.${itemKey}.title`)}
      </h3>

      <p className="text-sm md:text-base leading-relaxed ed-muted">
        {t(`editorial.advantage.items.${itemKey}.body`)}
      </p>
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
    const n = Math.min(
      Math.max(1, Math.round(v * (ITEMS.length - 1)) + 1),
      ITEMS.length,
    );
    setCurrentIndex(n);
  });

  const headlineParts = t('editorial.advantage.headline').split('||');

  return (
    <section
      ref={sectionRef}
      className="relative border-t ed-divider"
      style={{
        height: `${ITEMS.length * 100}vh`,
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
          <StackedCard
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
