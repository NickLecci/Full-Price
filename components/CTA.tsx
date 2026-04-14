"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import AnimatedText from "./AnimatedText";
import RevealBlock from "./RevealBlock";

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden" style={{
      background: "linear-gradient(135deg, rgba(3,164,239,0.08) 0%, rgba(3,164,239,0.02) 100%)"
    }}>
      {/* Big glow background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-[700px] h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(3,164,239,0.2) 0%, rgba(3,164,239,0.05) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Gradient overlay edges */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#030712] via-transparent to-[#030712] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#030712] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent pointer-events-none" />

      <div
        ref={ref}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-[#03A4EF]/30 bg-[#03A4EF]/10 text-[#f0f6fc] text-xs font-semibold tracking-widest uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#03A4EF] animate-pulse" />
          Free Consultation Available
        </motion.div>

        <RevealBlock variant="slide-up" delay={0.1} className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6" style={{ fontFamily: "var(--font-space)" }}>
          <AnimatedText text="Ready to Stop" mode="words" staggerDelay={0.07} className="text-[#f0f6fc]" />
          <br />
          <span className="gradient-text">
            <AnimatedText text="Leaving Money Behind?" mode="words" staggerDelay={0.06} containerDelay={0.3} />
          </span>
        </RevealBlock>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-[#8b949e] text-lg max-w-xl mx-auto leading-relaxed mb-10"
        >
          Book a free consultation with our team. We&apos;ll analyze your property,
          benchmark your market, and show you exactly how much revenue you could
          be earning.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="mailto:info@full-price.it"
            className="group relative px-10 py-4 text-base font-bold text-[#030712] bg-[#03A4EF] rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(3,164,239,0.6)]"
          >
            Book Free Consultation
          </a>
          <a
            href="tel:+390550107987"
            className="px-8 py-4 text-base font-semibold text-[#f0f6fc] rounded-full border border-white/10 hover:border-[#03A4EF]/50 hover:bg-[#03A4EF]/10 transition-all duration-300 flex items-center gap-2"
          >
            <span className="text-[#03A4EF]">+39</span> 055 0107987
          </a>
        </motion.div>

        {/* Contact details */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 text-xs text-[#8b949e]"
        >
          <span className="flex items-center gap-1.5">
            <span className="text-[#03A4EF]">✉</span>
            info@full-price.it
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[#03A4EF]">📍</span>
            Via Maria Malibran 67, Florence, Italy
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-[#03A4EF]">💬</span>
            WhatsApp Available
          </span>
        </motion.div>
      </div>
    </section>
  );
}
