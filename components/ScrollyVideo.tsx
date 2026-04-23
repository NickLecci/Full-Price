'use client';

import { motion, useMotionValue, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

export default function ScrollyVideo() {
  const { t } = useTranslations();
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, { damping: 30, stiffness: 140, mass: 0.3 });
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const totalScroll = rect.height - vh;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / totalScroll));
      progress.set(p);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [progress]);

  // Read video duration + prevent autoplay.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onMeta = () => {
      setDuration(video.duration);
      video.pause();
      video.currentTime = 0;
    };
    const forcePause = () => video.pause();
    if (video.readyState >= 1) onMeta();
    else video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('play', forcePause);
    return () => {
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('play', forcePause);
    };
  }, []);

  // Drive video.currentTime from smoothed progress.
  useMotionValueEvent(smoothProgress, 'change', (v) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const target = Math.max(0, Math.min(duration - 0.001, v * duration));
    if (Math.abs(video.currentTime - target) > 0.01) {
      video.currentTime = target;
    }
  });

  const step1Opacity = useTransform(progress, [0.00, 0.08, 0.28, 0.36], [0, 1, 1, 0]);
  const step2Opacity = useTransform(progress, [0.36, 0.44, 0.60, 0.68], [0, 1, 1, 0]);
  const step3Opacity = useTransform(progress, [0.68, 0.76, 0.92, 1.00], [0, 1, 1, 0]);

  const step1Y = useTransform(progress, [0.00, 0.08, 0.28, 0.36], [40, 0, 0, -40]);
  const step2Y = useTransform(progress, [0.36, 0.44, 0.60, 0.68], [40, 0, 0, -40]);
  const step3Y = useTransform(progress, [0.68, 0.76, 0.92, 1.00], [40, 0, 0, -40]);

  const barWidth = useTransform(progress, [0, 1], ['0%', '100%']);
  const videoScale = useTransform(progress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: '400vh' }}
      aria-label="Our approach"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <motion.div
          style={{ scale: videoScale, willChange: 'transform' }}
          className="absolute inset-0 origin-center"
        >
          <video
            ref={videoRef}
            src="/scrolly/hero-video.mp4"
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            className="absolute inset-0 h-full w-full object-cover"
          />
        </motion.div>

        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <motion.h2
            style={{ opacity: step1Opacity, y: step1Y }}
            className="absolute max-w-5xl text-center font-bold text-white text-4xl md:text-6xl lg:text-7xl leading-tight tracking-tight"
          >
            {t('scrollyVideo.step1')}
          </motion.h2>
          <motion.h2
            style={{ opacity: step2Opacity, y: step2Y }}
            className="absolute max-w-5xl text-center font-bold text-white text-4xl md:text-6xl lg:text-7xl leading-tight tracking-tight"
          >
            {t('scrollyVideo.step2')}
          </motion.h2>
          <motion.h2
            style={{ opacity: step3Opacity, y: step3Y }}
            className="absolute max-w-5xl text-center font-bold text-white text-4xl md:text-6xl lg:text-7xl leading-tight tracking-tight"
          >
            {t('scrollyVideo.step3')}
          </motion.h2>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-20">
          <motion.div className="h-full bg-[#03A4EF]" style={{ width: barWidth }} />
        </div>
      </div>
    </section>
  );
}
