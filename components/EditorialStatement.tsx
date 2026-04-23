'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

type StatDef = {
  key: 'properties' | 'cities' | 'analyses';
  target: number;
  showOver: boolean;
  format: (n: number) => string;
};

const STATS: StatDef[] = [
  { key: 'properties', target: 7500, showOver: true, format: (n) => n.toLocaleString('en-US').replace(/,/g, '.') },
  { key: 'cities', target: 100, showOver: false, format: (n) => String(n) },
  { key: 'analyses', target: 200, showOver: true, format: (n) => String(n) },
];

function StatBlock({
  stat,
  delay,
  t,
  overLabel,
}: {
  stat: StatDef;
  delay: number;
  t: (k: string) => any;
  overLabel: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const count = useMotionValue(0);
  const display = useTransform(count, (v) => stat.format(Math.round(v)));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, stat.target, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, count, stat.target]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="min-h-[1.5rem] mb-3">
        {stat.showOver && <p className="ed-eyebrow">{overLabel}</p>}
      </div>
      <motion.div
        className="ed-display text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight mb-8"
        style={{ color: 'var(--ed-accent-warm)' }}
      >
        {display}
      </motion.div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, delay: delay + 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left', background: 'var(--ed-divider)' }}
        className="h-px w-16 mb-6"
      />
      <p className="text-base md:text-lg leading-relaxed ed-muted max-w-xs">
        {t(`editorial.statement.stats.${stat.key}`)}
      </p>
    </motion.div>
  );
}

export default function EditorialStatement() {
  const { t } = useTranslations();
  const overLabel = t('editorial.statement.over');

  return (
    <section className="relative py-32 md:py-48 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="ed-eyebrow mb-16 md:mb-20"
        >
          {t('editorial.statement.eyebrow')}
        </motion.p>

        <div className="grid md:grid-cols-3 gap-16 md:gap-12 mb-24 md:mb-32">
          {STATS.map((s, idx) => (
            <StatBlock key={s.key} stat={s} delay={idx * 0.15} t={t} overLabel={overLabel} />
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left', background: 'var(--ed-text)' }}
          className="h-px w-24 opacity-40 mb-10"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl leading-relaxed max-w-2xl ed-muted"
        >
          {t('editorial.statement.body')}
        </motion.p>
      </div>
    </section>
  );
}
