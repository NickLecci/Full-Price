'use client';

import { motion } from 'framer-motion';
import { useTranslations } from '@/lib/TranslationContext';

function Block({
  label,
  body,
  delay,
}: {
  label: string;
  body: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <p
        className="ed-eyebrow mb-6"
        style={{ color: 'var(--ed-accent)' }}
      >
        {label}
      </p>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, delay: delay + 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left', background: 'var(--ed-divider)' }}
        className="h-px w-16 mb-8"
      />
      <p className="ed-display text-2xl md:text-3xl lg:text-[2.25rem] leading-[1.25] tracking-tight">
        {body}
      </p>
    </motion.div>
  );
}

export default function EditorialVisionMission() {
  const { t } = useTranslations();

  return (
    <section className="relative py-24 md:py-40 px-6 border-t ed-divider">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="ed-eyebrow mb-16 md:mb-20"
        >
          {t('editorial.visionMission.eyebrow')}
        </motion.p>

        <div className="grid md:grid-cols-2 gap-14 md:gap-20">
          <Block
            label={t('editorial.visionMission.vision.label')}
            body={t('editorial.visionMission.vision.body')}
            delay={0}
          />
          <Block
            label={t('editorial.visionMission.mission.label')}
            body={t('editorial.visionMission.mission.body')}
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}
