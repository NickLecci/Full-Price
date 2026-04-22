'use client';

import { motion } from 'framer-motion';
import { useTranslations } from '@/lib/TranslationContext';
import RevealText from './RevealText';

export default function EditorialStatement() {
  const { t } = useTranslations();
  const headlineParts = t('editorial.statement.headline').split('||');

  return (
    <section className="relative py-32 md:py-48 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="ed-eyebrow mb-10"
        >
          {t('editorial.statement.eyebrow')}
        </motion.p>

        <h2 className="ed-display text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
          <RevealText text={headlineParts[0]} as="span" stagger={0.06} />
          {headlineParts[1] && (
            <>
              {' '}
              <span className="italic" style={{ color: 'var(--ed-accent)' }}>
                <RevealText text={headlineParts[1]} as="span" stagger={0.06} delay={0.3} />
              </span>
            </>
          )}
        </h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
          className="mt-20 h-px w-24 bg-[var(--ed-text)] opacity-40"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 text-lg md:text-xl leading-relaxed max-w-2xl ed-muted"
        >
          {t('editorial.statement.body')}
        </motion.p>
      </div>
    </section>
  );
}
