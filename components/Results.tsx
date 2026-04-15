'use client';

import { useTranslations } from '@/lib/TranslationContext';

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import AnimatedText from "./AnimatedText";
import RevealBlock from "./RevealBlock";

export default function Results() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  const testimonials = [
    {
      quote: t('results.testimonials.0.quote'),
      author: t('results.testimonials.0.author'),
      type: t('results.testimonials.0.type'),
      metric: t('results.testimonials.0.metric'),
      metricLabel: t('results.testimonials.0.metricLabel'),
    },
    {
      quote: t('results.testimonials.1.quote'),
      author: t('results.testimonials.1.author'),
      type: t('results.testimonials.1.type'),
      metric: t('results.testimonials.1.metric'),
      metricLabel: t('results.testimonials.1.metricLabel'),
    },
    {
      quote: t('results.testimonials.2.quote'),
      author: t('results.testimonials.2.author'),
      type: t('results.testimonials.2.type'),
      metric: t('results.testimonials.2.metric'),
      metricLabel: t('results.testimonials.2.metricLabel'),
    },
  ];

  return (
    <section id="results" className="relative py-32 px-6 overflow-hidden" style={{
      background: "linear-gradient(135deg, rgba(3,164,239,0.07) 0%, rgba(3,164,239,0.02) 100%)"
    }}>
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0d1117]/60 results-bg-overlay" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(3,164,239,0.05) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-widest uppercase text-[#03A4EF] mb-4"
          >
            Results
          </motion.span>
          <RevealBlock variant="slide-up" delay={0.1} className="text-4xl md:text-5xl font-bold text-[#f0f6fc] leading-tight" style={{ fontFamily: "var(--font-space)" }}>
            <AnimatedText text="Real Numbers" mode="words" staggerDelay={0.06} />
            <br />
            <span className="gradient-text">
              <AnimatedText text="Real Properties" mode="words" staggerDelay={0.06} containerDelay={0.2} />
            </span>
          </RevealBlock>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <RevealBlock
              key={i}
              variant={i % 2 === 0 ? "slide-left" : "slide-right"}
              delay={0.2 + i * 0.15}
              className="glass rounded-2xl p-6 relative overflow-hidden group hover:border-[#03A4EF]/20 transition-all duration-300"
            >
              {/* Quote mark */}
              <div className="absolute top-4 right-6 text-6xl text-[#03A4EF]/10 font-serif leading-none select-none">
                "
              </div>

              {/* Metric */}
              <div className="flex items-baseline gap-2 mb-4">
                <span
                  className="text-4xl font-bold text-[#03A4EF]"
                  style={{ fontFamily: "var(--font-space)" }}
                >
                  {t.metric}
                </span>
                <span className="text-sm text-[#8b949e]">{t.metricLabel}</span>
              </div>

              <p className="text-[#8b949e] text-sm leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#03A4EF]/20 flex items-center justify-center text-xs font-bold text-[#03A4EF]">
                  {t.author[0]}
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#f0f6fc]">
                    {t.author}
                  </div>
                  <div className="text-xs text-[#8b949e]">{t.type}</div>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>

        {/* Books / resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="glass rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="flex items-center gap-4 flex-shrink-0">
            <a
              href="https://www.amazon.it/stores/Marco-Nicosia/author/B09MSD1TFZ?language=en&ref=ap_rdr&shoppingPortalEnabled=true"
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-20 rounded-lg overflow-hidden shadow-lg cursor-pointer transition-transform duration-300 hover:scale-150 hover:z-10"
            >
              <Image
                src="https://www.full-price.it/wp-content/uploads/2023/10/full-price-revenue-management-extralberghiero-libri-revenue-management-extralberghiero-dx.png"
                alt="Revenue Management Book"
                width={64}
                height={80}
                className="w-full h-full object-cover"
                unoptimized
              />
            </a>
            <a
              href="https://www.amazon.it/stores/Marco-Nicosia/author/B09MSD1TFZ?language=en&ref=ap_rdr&shoppingPortalEnabled=true"
              target="_blank"
              rel="noopener noreferrer"
              className="w-16 h-20 rounded-lg overflow-hidden shadow-lg -ml-4 mt-4 cursor-pointer transition-transform duration-300 hover:scale-150 hover:z-10"
            >
              <Image
                src="https://www.full-price.it/wp-content/uploads/2023/11/full-price-revenue-management-extralberghiero-libri-extra-book-guida-decisiva-emergere-dx.png"
                alt="Extra Book"
                width={64}
                height={80}
                className="w-full h-full object-cover"
                unoptimized
              />
            </a>
          </div>
          <div>
            <div className="text-xs font-semibold tracking-widest uppercase text-[#03A4EF] mb-2">
              Knowledge Library
            </div>
            <h3
              className="text-xl font-bold text-[#f0f6fc] mb-2"
              style={{ fontFamily: "var(--font-space)" }}
            >
              We Literally Wrote the Book on Non-Hotel Revenue
            </h3>
            <p className="text-sm text-[#8b949e] leading-relaxed">
              Our founders authored the definitive manual on Non-Hotel Revenue
              Management and the Extra Book guide — resources used by hundreds
              of property managers across Europe.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 px-6 py-3 text-sm font-semibold text-[#030712] bg-[#03A4EF] rounded-full hover:bg-[#38bdf8] transition-all hover:shadow-[0_0_20px_rgba(3,164,239,0.4)]"
          >
            Get Free Resources →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
