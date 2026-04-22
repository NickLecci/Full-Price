'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

const SERVICES = [
  { num: '01', key: 'revenuePlan' },
  { num: '02', key: 'coaching' },
  { num: '03', key: 'distribution' },
  { num: '04', key: 'insights' },
];

export default function EditorialServices() {
  const { t } = useTranslations();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="relative py-24 md:py-40 px-6 border-t ed-divider">
      <div className="max-w-6xl mx-auto">
        <p className="ed-eyebrow mb-10">{t('editorial.services.eyebrow')}</p>

        <h2 className="ed-display text-4xl md:text-6xl leading-[1.05] max-w-3xl mb-20">
          {(() => {
            const full = t('editorial.services.headline');
            const idx = full.lastIndexOf(': ');
            if (idx === -1) return full;
            const before = full.slice(0, idx + 2);
            const after = full.slice(idx + 2);
            return (
              <>
                {before}
                <em className="italic relative inline-block" style={{ color: 'var(--ed-accent)' }}>
                  {after}
                  <span
                    className="absolute left-0 right-0 bottom-[0.06em] h-[2px]"
                    style={{ background: 'var(--ed-accent)', opacity: 0.35 }}
                  />
                </em>
              </>
            );
          })()}
        </h2>

        <ul className="border-t ed-divider">
          {SERVICES.map((s, idx) => (
            <motion.li
              key={s.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
              className="relative border-b ed-divider py-10 md:py-12 grid md:grid-cols-12 gap-6 md:gap-10 cursor-default transition-colors duration-300"
              style={{
                backgroundColor: hovered === idx ? 'var(--ed-accent-soft)' : 'transparent',
              }}
            >
              <div className="md:col-span-1 text-sm ed-muted font-mono tracking-widest pt-1.5">
                {s.num}
              </div>
              <div className="md:col-span-5">
                <h3 className="ed-display text-2xl md:text-4xl leading-tight">
                  {t(`editorial.services.${s.key}.title`)}
                </h3>
              </div>
              <div className="md:col-span-5 md:pt-2">
                <p className="text-base md:text-lg ed-muted leading-relaxed">
                  {t(`editorial.services.${s.key}.body`)}
                </p>
              </div>
              <div className="md:col-span-1 flex items-start justify-end pt-2">
                <motion.span
                  animate={{ x: hovered === idx ? 6 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-xl"
                  style={{ color: hovered === idx ? 'var(--ed-accent)' : 'var(--ed-text-muted)' }}
                >
                  →
                </motion.span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
