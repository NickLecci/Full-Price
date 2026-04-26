'use client';

import { motion } from 'framer-motion';
import { useTranslations } from '@/lib/TranslationContext';

export default function EditorialPullQuote() {
  const { t } = useTranslations();

  return (
    <section
      className="relative py-14 md:py-20 px-6"
      style={{ backgroundColor: 'var(--ed-accent)' }}
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-8 md:gap-12 items-start">
        <div className="md:col-span-1">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="block ed-display text-6xl leading-none"
            style={{ color: 'white', opacity: 0.9 }}
          >
            &ldquo;
          </motion.span>
        </div>

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-10 ed-display text-3xl md:text-5xl lg:text-6xl leading-[1.2] italic"
          style={{ color: 'white' }}
        >
          {t('editorial.pullQuote.text')}
        </motion.blockquote>

        <div className="md:col-span-1 md:self-end">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="block ed-display text-6xl leading-none text-right"
            style={{ color: 'white', opacity: 0.9 }}
          >
            &rdquo;
          </motion.span>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="md:col-span-10 md:col-start-2 mt-6 text-sm tracking-wider"
          style={{ color: 'rgba(255,255,255,0.78)' }}
        >
          — {t('editorial.pullQuote.author')}
        </motion.div>
      </div>
    </section>
  );
}
