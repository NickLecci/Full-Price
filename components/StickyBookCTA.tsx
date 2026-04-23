'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

export default function StickyBookCTA() {
  const { t } = useTranslations();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolly = document.querySelector<HTMLElement>('[aria-label="Our approach"]');
      const cta = document.querySelector<HTMLElement>('#contact');
      if (!scrolly) return;
      const vh = window.innerHeight;
      const scrollyBottom = scrolly.getBoundingClientRect().bottom;
      const ctaTop = cta ? cta.getBoundingClientRect().top : Infinity;
      setVisible(scrollyBottom < vh * 0.2 && ctaTop > vh * 0.6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3, scale: 1.02 }}
            className="pointer-events-auto px-8 py-4 text-xs font-medium tracking-[0.18em] uppercase rounded-full transition-shadow duration-300 whitespace-nowrap"
            style={{
              background: 'var(--ed-accent)',
              color: '#FFFFFF',
              boxShadow: '0 10px 30px rgba(10,37,64,0.18)',
            }}
          >
            {t('stickyCta.book')}
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
