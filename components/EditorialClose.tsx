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
          className="flex items-center justify-center"
        >
          <MagneticButton
            href="mailto:hello@fullprice.com"
            strength={18}
            className="group inline-flex items-center gap-4 px-14 py-7 md:px-16 md:py-8 text-sm md:text-base font-medium tracking-[0.2em] uppercase rounded-full text-[#F5F1EA] cursor-pointer"
            style={{
              background: 'var(--ed-accent)',
              boxShadow: '0 18px 50px rgba(3,164,239,0.35)',
            }}
          >
            <span>{t('stickyCta.book')}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
