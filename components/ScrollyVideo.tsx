'use client';

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

const TOTAL_FRAMES = 61;
const framePath = (n: number) =>
  `/scrolly/frames/frame-${String(n).padStart(3, '0')}.webp`;

export default function ScrollyVideo() {
  const { t } = useTranslations();
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, {
    damping: 30,
    stiffness: 140,
    mass: 0.3,
  });

  const [ready, setReady] = useState(false);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnRef = useRef<number>(-1);

  // Preload all frame images into memory.
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const imgs: HTMLImageElement[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = framePath(i);
      img.decoding = 'async';
      img.onload = () => {
        loaded += 1;
        if (loaded >= TOTAL_FRAMES && !cancelled) setReady(true);
      };
      img.onerror = () => {
        loaded += 1;
        if (loaded >= TOTAL_FRAMES && !cancelled) setReady(true);
      };
      imgs.push(img);
    }
    framesRef.current = imgs;
    return () => {
      cancelled = true;
    };
  }, []);

  // Size canvas to the image natural size (crisp pixel mapping + devicePixelRatio).
  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const first = framesRef.current[0];
    if (!canvas || !first) return;
    canvas.width = first.naturalWidth;
    canvas.height = first.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(first, 0, 0);
      lastDrawnRef.current = 0;
    }
  }, [ready]);

  // Scroll progress tracking.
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

  // Render the frame on canvas from the smoothed scroll progress.
  useMotionValueEvent(smoothProgress, 'change', (v) => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const idx = Math.max(
      0,
      Math.min(TOTAL_FRAMES - 1, Math.round(v * (TOTAL_FRAMES - 1)))
    );
    if (idx === lastDrawnRef.current) return;

    const img = framesRef.current[idx];
    if (!img || !img.complete) return;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    lastDrawnRef.current = idx;
  });

  const step1Opacity = useTransform(progress, [0.0, 0.08, 0.28, 0.36], [0, 1, 1, 0]);
  const step2Opacity = useTransform(progress, [0.36, 0.44, 0.6, 0.68], [0, 1, 1, 0]);
  const step3Opacity = useTransform(progress, [0.68, 0.76, 0.92, 1.0], [0, 1, 1, 0]);

  const step1Y = useTransform(progress, [0.0, 0.08, 0.28, 0.36], [40, 0, 0, -40]);
  const step2Y = useTransform(progress, [0.36, 0.44, 0.6, 0.68], [40, 0, 0, -40]);
  const step3Y = useTransform(progress, [0.68, 0.76, 0.92, 1.0], [40, 0, 0, -40]);

  const barWidth = useTransform(progress, [0, 1], ['0%', '100%']);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: '400vh' }}
      aria-label="Our approach"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
        />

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
          <motion.div
            className="h-full"
            style={{ width: barWidth, background: 'var(--ed-accent)' }}
          />
        </div>
      </div>
    </section>
  );
}
