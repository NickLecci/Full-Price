'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import AnimatedText from './AnimatedText';
import RevealBlock from './RevealBlock';
import { useTranslations } from '@/lib/TranslationContext';

const serviceImages = [
  "https://www.full-price.it/wp-content/uploads/2023/10/full-price-revenue-management-extralberghiero-servizio-revenue-plan-01-768x768.png",
  "https://www.full-price.it/wp-content/uploads/2023/10/full-price-revenue-management-extralberghiero-servizio-revenue-coaching-01-768x768.png",
  "https://www.full-price.it/wp-content/uploads/2023/10/full-price-revenue-management-extralberghiero-servizio-full-vision-01-768x768.png",
  "https://www.full-price.it/wp-content/uploads/2023/10/full-price-revenue-management-extralberghiero-servizio-full-scaling-01-768x768.png",
];

const serviceColors = ["#03A4EF", "#38bdf8", "#0ea5e9", "#06b6d4"];
const serviceKeys = ["revenuePlan", "revenueCoaching", "fullVision", "fullScaling"];

const getServices = (t: (key: string) => string) => [
  {
    id: "01",
    title: t(`services.${serviceKeys[0]}.title`),
    subtitle: t(`services.${serviceKeys[0]}.subtitle`),
    description: t(`services.${serviceKeys[0]}.description`),
    image: serviceImages[0],
    highlight: t(`services.${serviceKeys[0]}.highlight`),
    color: serviceColors[0],
  },
  {
    id: "02",
    title: t(`services.${serviceKeys[1]}.title`),
    subtitle: t(`services.${serviceKeys[1]}.subtitle`),
    description: t(`services.${serviceKeys[1]}.description`),
    image: serviceImages[1],
    highlight: t(`services.${serviceKeys[1]}.highlight`),
    color: serviceColors[1],
  },
  {
    id: "03",
    title: t(`services.${serviceKeys[2]}.title`),
    subtitle: t(`services.${serviceKeys[2]}.subtitle`),
    description: t(`services.${serviceKeys[2]}.description`),
    image: serviceImages[2],
    highlight: t(`services.${serviceKeys[2]}.highlight`),
    color: serviceColors[2],
  },
  {
    id: "04",
    title: t(`services.${serviceKeys[3]}.title`),
    subtitle: t(`services.${serviceKeys[3]}.subtitle`),
    description: t(`services.${serviceKeys[3]}.description`),
    image: serviceImages[3],
    highlight: t(`services.${serviceKeys[3]}.highlight`),
    color: serviceColors[3],
  },
];

type ServiceType = ReturnType<typeof getServices>[0];

function ServiceCard({
  service,
  index,
}: {
  service: ServiceType;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative glass rounded-2xl overflow-hidden cursor-default hover:border-[#03A4EF]/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(3,164,239,0.08)]"
    >
      {/* Hover glow overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, rgba(3,164,239,0.08) 0%, transparent 60%)`,
        }}
      />

      <div className="p-8">
        {/* Header row */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <span className="text-xs font-mono text-[#03A4EF] tracking-widest opacity-60 mb-2 block">
              {service.id}
            </span>
            <h3
              className="text-xl font-bold text-[#f0f6fc] group-hover:text-[#03A4EF] transition-colors duration-300"
              style={{ fontFamily: "var(--font-space)" }}
            >
              {service.title}
            </h3>
            <p className="text-sm text-[#8b949e] mt-0.5">{service.subtitle}</p>
          </div>
          <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
            <Image
              src={service.image}
              alt={service.title}
              width={64}
              height={64}
              className="w-full h-full object-cover"
              unoptimized
            />
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-[#8b949e] leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Highlight pill */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#03A4EF]/10 text-[#f0f6fc] text-xs font-semibold">
            <span className="w-1 h-1 rounded-full bg-[#03A4EF]" />
            {service.highlight}
          </span>
          <span className="text-xs text-[#8b949e] group-hover:text-[#03A4EF] transition-colors flex items-center gap-1">
            Learn more
            <motion.span
              className="inline-block"
              animate={{ x: 0 }}
              whileHover={{ x: 3 }}
            >
              →
            </motion.span>
          </span>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#03A4EF]/0 to-transparent group-hover:via-[#03A4EF]/40 transition-all duration-500" />
    </motion.div>
  );
}

export default function Services() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section id="services" className="relative py-32 px-6" style={{
      background: "linear-gradient(135deg, rgba(3,164,239,0.08) 0%, rgba(3,164,239,0.02) 100%)"
    }}>
      {/* Section fade top */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#030712] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block text-xs font-semibold tracking-widest uppercase text-[#03A4EF] mb-4"
          >
            {t('services.label')}
          </motion.span>
          <RevealBlock variant="slide-up" delay={0.1} className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#f0f6fc] leading-tight" style={{ fontFamily: "var(--font-space)" }}>
            <AnimatedText text={t('services.title')} mode="words" staggerDelay={0.07} />
            <br />
            <span className="gradient-text">
              <AnimatedText text={t('services.subtitle')} mode="words" staggerDelay={0.06} containerDelay={0.25} />
            </span>
          </RevealBlock>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-[#8b949e] max-w-xl mx-auto text-base"
          >
            Four specialized services — one mission: sustainable, profitable growth
            for your non-hotel accommodation.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {getServices(t).map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
