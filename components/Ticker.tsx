'use client';

import { motion } from 'framer-motion';
import { useTranslations } from '@/lib/TranslationContext';

export default function Ticker() {
  const { t } = useTranslations();

  const items = [
    t('footer.stats.0.label'),
    '85 Cities Worldwide',
    t('footer.stats.1.label'),
    t('footer.stats.2.label'),
    t('services.revenuePlan.title'),
    t('services.revenueCoaching.title'),
    t('services.fullVision.title'),
    t('services.fullScaling.title'),
    'Florence · Milan · London · Miami · Dubai',
    'Non-Hotel Revenue Management Since 2017',
  ];
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-3 border-y border-white/5 bg-[#0d1117]/30">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#030712] to-transparent z-10 pointer-events-none" />

      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex items-center gap-0 whitespace-nowrap"
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="text-xs font-medium text-[#8b949e] tracking-wide px-6">
              {item}
            </span>
            <span className="text-[#03A4EF]/40 text-xs">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
