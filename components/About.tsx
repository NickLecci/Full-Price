'use client';

import { useTranslations } from '@/lib/TranslationContext';

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedText from "./AnimatedText";
import RevealBlock from "./RevealBlock";
import Image from "next/image";

const getValues = (t: (key: string) => string) => [
  { label: t('about.values.0.label'), desc: t('about.values.0.desc') },
  { label: t('about.values.1.label'), desc: t('about.values.1.desc') },
  { label: t('about.values.2.label'), desc: t('about.values.2.desc') },
  { label: t('about.values.3.label'), desc: t('about.values.3.desc') },
  { label: t('about.values.4.label'), desc: t('about.values.4.desc') },
  { label: t('about.values.5.label'), desc: t('about.values.5.desc') },
];

export default function About() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const imageInView = useInView(imageRef, { once: true, margin: "-15%" });

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden" style={{
      background: "linear-gradient(135deg, rgba(3,164,239,0.06) 0%, rgba(3,164,239,0.01) 100%)"
    }}>
      {/* Background grid subtle */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div ref={ref}>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block text-xs font-semibold tracking-widest uppercase text-[#03A4EF] mb-4"
            >
              {t('about.label')}
            </motion.span>

            <RevealBlock variant="slide-left" delay={0.1} className="text-4xl md:text-5xl font-bold text-[#f0f6fc] leading-tight mb-6" style={{ fontFamily: "var(--font-space)" }}>
              <AnimatedText text={t('about.title')} mode="words" staggerDelay={0.07} />
              <br />
              <span className="gradient-text shiny">
                <AnimatedText text={t('about.subtitle')} mode="words" staggerDelay={0.06} containerDelay={0.25} />
              </span>
            </RevealBlock>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#8b949e] text-base leading-relaxed mb-4"
            >
              Since 2017, Full Price has been the trusted partner for non-hotel
              accommodation managers across the globe. Based in Florence, our team
              of revenue managers, data analysts, and software engineers has built
              a platform that combines proprietary technology with human expertise.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[#8b949e] text-base leading-relaxed mb-8"
            >
              We never stop because{" "}
              <span className="text-[#f0f6fc] font-medium">
                we never stop caring about your revenue
              </span>
              . Every rate adjustment, every market analysis, every strategy is
              designed with one goal: your sustainable growth.
            </motion.p>

            {/* Team founders */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-4 mb-10 p-4 glass rounded-xl"
            >
              <div className="flex -space-x-3">
                {["MC", "AL", "RB"].map((initials, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-[#03A4EF]/20 border-2 border-[#030712] flex items-center justify-center text-xs font-bold text-[#03A4EF]"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="text-xs font-semibold text-[#f0f6fc]">
                  Marco, Antonio & Roberto
                </div>
                <div className="text-xs text-[#8b949e]">
                  Founders — Combined 30+ years in hospitality revenue
                </div>
              </div>
            </motion.div>

            {/* Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {getValues(t).map((v, i) => (
                <motion.div
                  key={v.label}
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.45 + i * 0.07 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/3 transition-colors group"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#03A4EF] mt-1.5 flex-shrink-0 group-hover:shadow-[0_0_8px_#03A4EF] transition-all" />
                  <div>
                    <div className="text-sm font-semibold text-[#f0f6fc] mb-0.5">
                      {v.label}
                    </div>
                    <div className="text-xs text-[#8b949e] leading-relaxed">{v.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <div ref={imageRef} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={imageInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl overflow-hidden"
            >
              {/* Glow behind image */}
              <div className="absolute inset-0 -m-4 rounded-3xl"
                style={{
                  background: "radial-gradient(circle, rgba(3,164,239,0.15) 0%, transparent 70%)",
                  filter: "blur(30px)",
                }}
              />
              <div className="relative glass rounded-2xl overflow-hidden">
                <Image
                  src="https://www.full-price.it/wp-content/uploads/2025/01/full-price-revenue-management-extralberghiero-home-chi-siamo-resize.jpg"
                  alt="Full Price Team"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  unoptimized
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-xs font-semibold tracking-widest uppercase text-[#03A4EF] mb-1">
                    Florence, Italy
                  </div>
                  <div className="text-sm text-[#f0f6fc] font-medium">
                    Global operations from our home city
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Team strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={imageInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 rounded-xl overflow-hidden"
            >
              <Image
                src="https://www.full-price.it/wp-content/uploads/2026/02/full-price-revenue-management-extralberghiero-chi-siamo-team-scala-grigi-1536x363.webp"
                alt="Full Price Team"
                width={600}
                height={145}
                className="w-full h-auto object-cover opacity-70 hover:opacity-100 transition-opacity duration-500"
                unoptimized
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
