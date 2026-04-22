'use client';

import { motion } from 'framer-motion';
import { useTranslations } from '@/lib/TranslationContext';
import RevealText from './RevealText';
import MagneticButton from './MagneticButton';

export default function EditorialClose() {
  const { t } = useTranslations();
  const headlineParts = t('editorial.close.headline').split('||');

  return (
    <section id="contact" className="relative py-32 md:py-56 px-6 border-t ed-divider">
      <div className="max-w-5xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="ed-eyebrow mb-12"
        >
          {t('editorial.close.eyebrow')}
        </motion.p>

        <h2 className="ed-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] mb-16 max-w-4xl mx-auto">
          <RevealText text={headlineParts[0]} as="span" stagger={0.05} />
          {headlineParts[1] && (
            <>
              {' '}
              <span className="italic" style={{ color: 'var(--ed-accent)' }}>
                <RevealText text={headlineParts[1]} as="span" stagger={0.05} delay={0.3} />
              </span>
            </>
          )}
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col md:flex-row gap-6 items-center justify-center"
        >
          <MagneticButton
            href="mailto:hello@fullprice.com"
            strength={14}
            className="group inline-flex items-center gap-3 px-10 py-5 text-xs font-medium tracking-[0.2em] uppercase rounded-full text-[#F5F1EA] cursor-pointer"
            style={{ background: 'var(--ed-accent)' }}
          >
            <span>{t('editorial.close.cta')}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </MagneticButton>

          <a
            href="mailto:hello@fullprice.com"
            className="text-sm tracking-[0.1em] ed-muted hover:text-[var(--ed-text)] transition-colors"
          >
            {t('editorial.close.email')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
