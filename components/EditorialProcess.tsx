'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useTranslations } from '@/lib/TranslationContext';
import RevealText from './RevealText';

const STEPS = ['discovery', 'setup', 'operate'];

export default function EditorialProcess() {
  const { t } = useTranslations();
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-120px' });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-40 px-6 border-t ed-divider"
      style={{ background: 'var(--ed-bg-alt)' }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="ed-eyebrow mb-10"
        >
          {t('editorial.process.eyebrow')}
        </motion.p>

        <h2 className="ed-display text-4xl md:text-6xl leading-[1.05] max-w-3xl mb-24">
          <RevealText text={t('editorial.process.headline')} as="span" stagger={0.05} />
        </h2>

        <div className="grid md:grid-cols-3 gap-12 md:gap-20 relative">
          {/* Connecting line behind numbers — draws on scroll */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left', background: 'var(--ed-accent)', opacity: 0.2 }}
            className="hidden md:block absolute top-7 left-0 right-0 h-px"
          />

          {STEPS.map((step, idx) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: idx * 0.2 + 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Number with dot above */}
              <div className="relative mb-6">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: idx * 0.2 + 0.6, ease: 'backOut' }}
                  className="absolute -top-[7px] left-0 w-4 h-4 rounded-full"
                  style={{ background: 'var(--ed-accent)' }}
                />
                <div className="flex items-baseline gap-4 pt-6">
                  <span
                    className="ed-display text-5xl md:text-6xl font-normal leading-none"
                    style={{ color: 'var(--ed-accent)' }}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="ed-eyebrow text-xs">{t(`editorial.process.${step}.duration`)}</span>
                </div>
              </div>

              <h3 className="ed-display text-2xl md:text-3xl leading-tight mb-5">
                {t(`editorial.process.${step}.title`)}
              </h3>

              <p className="text-base leading-relaxed ed-muted">
                {t(`editorial.process.${step}.body`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
