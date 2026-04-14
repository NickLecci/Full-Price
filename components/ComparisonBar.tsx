'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

export default function ComparisonBar() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={ref}
      className="relative py-16 px-6 flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        className="w-full max-w-2xl"
      >
        {/* Labels */}
        <div className="flex justify-between items-center mb-4 px-2">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="text-xs font-semibold text-[#03A4EF] tracking-widest uppercase"
          >
            {t('comparisonBar.without')}
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="text-xs font-semibold text-[#FFC107] tracking-widest uppercase"
          >
            {t('comparisonBar.with')}
          </motion.span>
        </div>

        {/* Progress bar container */}
        <div className="relative h-4 rounded-full overflow-hidden border border-white/10 bg-white/5">
          {/* Background glow */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(3,164,239,0.2) 0%, transparent 70%)",
              filter: "blur(8px)",
            }}
          />

          {/* Celeste fill (0-68%) */}
          <motion.div
            initial={{ width: "0%", clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ width: "68%", clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="relative h-full bg-gradient-to-r from-[#03A4EF] to-[#0ea5e9] shadow-[0_0_30px_rgba(3,164,239,0.9),inset_0_0_20px_rgba(255,255,255,0.2)]"
          >
            {/* Shimmer effect */}
            <motion.div
              initial={{ x: "-100%" }}
              whileInView={{ x: "100%" }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeIn" }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              className="absolute inset-0"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                width: "30%",
              }}
            />
          </motion.div>

          {/* Giallo fill (68-100%) */}
          <motion.div
            initial={{ width: "0%", clipPath: "inset(0% 100% 0% 0%)" }}
            whileInView={{ width: "32%", clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 1.5, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="absolute top-0 h-full bg-gradient-to-r from-[#FFC107] to-[#FFD54F] shadow-[0_0_30px_rgba(255,193,7,0.9),inset_0_0_20px_rgba(255,255,255,0.2)]"
            style={{ left: "68%", zIndex: 10 }}
          >
            {/* Shimmer effect */}
            <motion.div
              initial={{ x: "-100%" }}
              whileInView={{ x: "100%" }}
              transition={{ duration: 1, delay: 2.3, ease: "easeIn" }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              className="absolute inset-0"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
                width: "30%",
              }}
            />
          </motion.div>
        </div>

        {/* Percentage text */}
        <motion.div
          className="text-center mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 2.7 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          <span
            className="text-2xl font-bold text-[#FFC107]"
            style={{ filter: "drop-shadow(0 0 8px rgba(255, 193, 7, 0.6))" }}
          >
            {t('comparisonBar.message')}
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
