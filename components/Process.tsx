'use client';

import { useTranslations } from '@/lib/TranslationContext';

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedText from "./AnimatedText";
import RevealBlock from "./RevealBlock";

type Step = {
  number: string;
  title: string;
  description: string;
  details: string[];
};

const getSteps = (t: (key: string) => any): Step[] => [
  {
    number: "01",
    title: t('process.steps.0.title'),
    description: t('process.steps.0.description'),
    details: t('process.steps.0.details'),
  },
  {
    number: "02",
    title: t('process.steps.1.title'),
    description: t('process.steps.1.description'),
    details: t('process.steps.1.details'),
  },
  {
    number: "03",
    title: t('process.steps.2.title'),
    description: t('process.steps.2.description'),
    details: t('process.steps.2.details'),
  },
  {
    number: "04",
    title: t('process.steps.3.title'),
    description: t('process.steps.3.description'),
    details: t('process.steps.3.details'),
  },
];

export default function Process() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section id="process" className="relative py-32 px-6 overflow-hidden" style={{
      background: "linear-gradient(135deg, rgba(14,165,233,0.05) 0%, rgba(3,164,239,0.01) 100%)"
    }}>
      {/* Background pulse */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(3,164,239,0.04) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-widest uppercase text-[#03A4EF] mb-4"
          >
            {t('process.label')}
          </motion.span>
          <RevealBlock variant="slide-up" delay={0.1} className="text-4xl md:text-5xl font-bold text-[#f0f6fc] leading-tight" style={{ fontFamily: "var(--font-space)" }}>
            <AnimatedText text={t('process.title')} mode="words" staggerDelay={0.07} />
            <br />
            <span className="gradient-text">
              <AnimatedText text={t('process.subtitle')} mode="words" staggerDelay={0.06} containerDelay={0.25} />
            </span>
          </RevealBlock>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line desktop */}
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
              className="h-full origin-left"
              style={{
                background: "linear-gradient(90deg, transparent 0%, rgba(3,164,239,0.3) 20%, rgba(3,164,239,0.3) 80%, transparent 100%)",
              }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {getSteps(t).map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.2 + i * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative group"
              >
                {/* Step circle */}
                <div className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto lg:mx-0 border border-[#03A4EF]/30 bg-[#030712] group-hover:border-[#03A4EF]/70 group-hover:shadow-[0_0_20px_rgba(3,164,239,0.2)] transition-all duration-300">
                  <span
                    className="text-lg font-bold text-[#03A4EF]"
                    style={{ fontFamily: "var(--font-space)" }}
                  >
                    {step.number}
                  </span>
                  {/* Pulse ring */}
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                    className="absolute inset-0 rounded-full border border-[#03A4EF]/20"
                  />
                </div>

                {/* Content */}
                <div className="text-center lg:text-left">
                  <h3
                    className="text-lg font-bold text-[#f0f6fc] mb-3 group-hover:text-[#03A4EF] transition-colors"
                    style={{ fontFamily: "var(--font-space)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#8b949e] leading-relaxed mb-4">
                    {step.description}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                    {step.details.map((d) => (
                      <span
                        key={d}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#03A4EF]/8 text-[#8b949e] border border-white/5"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Arrow connector (desktop) */}
                {i < getSteps(t).length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 z-10 text-[#03A4EF]/40 text-lg">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
