'use client';

import { useTranslations } from '@/lib/TranslationContext';

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedText from "./AnimatedText";
import RevealBlock from "./RevealBlock";

const steps = [
  {
    number: "01",
    title: "Market Analysis",
    description:
      "We analyze your property, local market dynamics, competitors, seasonality patterns, and historical data. This comprehensive audit takes ~1 month and forms the foundation of your strategy.",
    details: ["Competitor benchmarking", "Demand forecasting", "Seasonal mapping", "Channel audit"],
  },
  {
    number: "02",
    title: "Strategy Design",
    description:
      "Our revenue managers craft a bespoke pricing strategy using our proprietary algorithms. Every rate, every channel, every policy — optimized for your specific property type and market.",
    details: ["Dynamic rate matrix", "Channel mix strategy", "OTA optimization", "Minimum stay rules"],
  },
  {
    number: "03",
    title: "Live Optimization",
    description:
      "We take over daily rate management. Our team monitors market changes in real time and adjusts pricing continuously, keeping your property ahead of the curve — every single day.",
    details: ["Daily rate updates", "Event-based surges", "Last-minute yield", "Performance reporting"],
  },
  {
    number: "04",
    title: "Sustainable Growth",
    description:
      "With stable revenue growth, we identify expansion opportunities. From new properties to new markets — you scale with confidence, backed by data, not assumptions.",
    details: ["Growth forecasting", "Expansion analysis", "KPI tracking", "Quarterly reviews"],
  },
];

export default function Process() {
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
            How It Works
          </motion.span>
          <RevealBlock variant="slide-up" delay={0.1} className="text-4xl md:text-5xl font-bold text-[#f0f6fc] leading-tight" style={{ fontFamily: "var(--font-space)" }}>
            <AnimatedText text="From First Analysis" mode="words" staggerDelay={0.07} />
            <br />
            <span className="gradient-text">
              <AnimatedText text="To Lasting Growth" mode="words" staggerDelay={0.06} containerDelay={0.25} />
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
            {steps.map((step, i) => (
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
                {i < steps.length - 1 && (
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
