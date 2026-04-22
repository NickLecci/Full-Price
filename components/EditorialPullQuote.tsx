'use client';

import { motion } from 'framer-motion';
import { useTranslations } from '@/lib/TranslationContext';

export default function EditorialPullQuote() {
  const { t } = useTranslations();

  return (
    <section className="relative py-20 md:py-32 px-6 border-t ed-divider">
      <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-8 md:gap-12 items-start">
        <div className="md:col-span-1">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="block ed-display text-6xl leading-none"
            style={{ color: 'var(--ed-accent)' }}
          >
            &ldquo;
          </motion.span>
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-10 ed-display text-2xl md:text-3xl lg:text-4xl leading-[1.3] italic"
        >
          {t('editorial.pullQuote.text')}
        </motion.blockquote>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="md:col-span-10 md:col-start-2 mt-8 text-sm ed-muted tracking-wider"
        >
          — {t('editorial.pullQuote.author')}
        </motion.div>
      </div>
    </section>
  );
}
