'use client';

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

const TOTAL_FRAMES = 61;
const framePath = (n: number) =>
  `/scrolly/frames/frame-${String(n).padStart(3, '0')}.webp`;

// Cover-fit drawImage: crops the source to match the destination aspect, no stretch.
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: ImageBitmap,
  dw: number,
  dh: number,
) {
  const sAspect = img.width / img.height;
  const dAspect = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;
  if (sAspect > dAspect) {
    sw = img.height * dAspect;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / dAspect;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh);
}

function splitLast(s: string): [string, string] {
  const trimmed = s.trim();
  const i = trimmed.lastIndexOf(' ');
  if (i === -1) return ['', trimmed];
  return [trimmed.slice(0, i + 1), trimmed.slice(i + 1)];
}

function ColoredLast({ text, color }: { text: string; color: string }) {
  const [pre, last] = splitLast(text);
  return (
    <>
      {pre}
      <span style={{ color }}>{last}</span>
    </>
  );
}

function AnimatedGradientLast({ text }: { text: string }) {
  const [pre, last] = splitLast(text);
  return (
    <>
      {pre}
      <motion.span
        animate={{ backgroundPosition: ['0% 50%', '200% 50%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        style={{
          backgroundImage:
            'linear-gradient(90deg, #facc15 0%, #f97316 25%, #a855f7 50%, #f97316 75%, #facc15 100%)',
          backgroundSize: '200% 100%',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
          display: 'inline-block',
        }}
      >
        {last}
      </motion.span>
    </>
  );
}

export default function ScrollyVideo() {
  const { t } = useTranslations();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useMotionValue(0);
  // Critically damped: no oscillation around integer frame boundaries.
  const smoothProgress = useSpring(progress, {
    damping: 40,
    stiffness: 200,
    mass: 1,
  });

  const [ready, setReady] = useState(false);
  const framesRef = useRef<(ImageBitmap | null)[]>([]);
  const lastDrawnRef = useRef<number>(-1);

  // Preload all frames as ImageBitmap — eager decode, no main-thread stall on first paint.
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const bmps: (ImageBitmap | null)[] = new Array(TOTAL_FRAMES).fill(null);
    framesRef.current = bmps;
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      (async () => {
        try {
          const res = await fetch(framePath(i));
          const blob = await res.blob();
          const bmp = await createImageBitmap(blob);
          if (cancelled) {
            bmp.close?.();
            return;
          }
          bmps[i - 1] = bmp;
        } catch {
          // Count as loaded anyway so we don't hang ready forever.
        } finally {
          loaded += 1;
          if (loaded >= TOTAL_FRAMES && !cancelled) setReady(true);
        }
      })();
    }
    return () => {
      cancelled = true;
      bmps.forEach((b) => b?.close?.());
    };
  }, []);

  // Size canvas bitmap to viewport * DPR so CSS scaling is 1:1 (no per-scroll resample).
  useEffect(() => {
    if (!ready) return;

    const sizeAndRedraw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 3);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const targetIdx = reduced
        ? TOTAL_FRAMES - 1
        : Math.max(0, lastDrawnRef.current);
      const bmp = framesRef.current[targetIdx] ?? framesRef.current[0];
      if (bmp) {
        drawCover(ctx, bmp, w, h);
        lastDrawnRef.current = targetIdx;
      }
    };

    sizeAndRedraw();
    window.addEventListener('resize', sizeAndRedraw);
    return () => window.removeEventListener('resize', sizeAndRedraw);
  }, [ready, reduced]);

  // Scroll progress tracking (skipped when reduced motion is on).
  useEffect(() => {
    if (reduced) return;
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
  }, [progress, reduced]);

  // Render the frame on canvas from the smoothed scroll progress.
  useMotionValueEvent(smoothProgress, 'change', (v) => {
    if (!ready || reduced) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const idx = Math.max(
      0,
      Math.min(TOTAL_FRAMES - 1, Math.round(v * (TOTAL_FRAMES - 1)))
    );
    if (idx === lastDrawnRef.current) return;

    const bmp = framesRef.current[idx];
    if (!bmp) return;

    // Re-assert smoothing per draw (Chromium can reset the flag silently).
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    drawCover(ctx, bmp, canvas.width, canvas.height);
    lastDrawnRef.current = idx;
  });

  // Step copy transforms. When reduced, pin the final step visible and lock the scroll bar full.
  const step1Opacity = useTransform(
    progress,
    [0.0, 0.08, 0.28, 0.36],
    reduced ? [0, 0, 0, 0] : [0, 1, 1, 0],
  );
  const step2Opacity = useTransform(
    progress,
    [0.36, 0.44, 0.6, 0.68],
    reduced ? [0, 0, 0, 0] : [0, 1, 1, 0],
  );
  const step3Opacity = useTransform(
    progress,
    [0.68, 0.76, 0.92, 1.0],
    reduced ? [1, 1, 1, 1] : [0, 1, 1, 0],
  );

  const step1Y = useTransform(
    progress,
    [0.0, 0.08, 0.28, 0.36],
    reduced ? [0, 0, 0, 0] : [40, 0, 0, -40],
  );
  const step2Y = useTransform(
    progress,
    [0.36, 0.44, 0.6, 0.68],
    reduced ? [0, 0, 0, 0] : [40, 0, 0, -40],
  );
  const step3Y = useTransform(
    progress,
    [0.68, 0.76, 0.92, 1.0],
    reduced ? [0, 0, 0, 0] : [40, 0, 0, -40],
  );

  const barWidth = useTransform(
    progress,
    [0, 1],
    reduced ? ['100%', '100%'] : ['0%', '100%'],
  );

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: reduced ? '100vh' : '400vh' }}
      aria-label="Our approach"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{
            width: '100%',
            height: '100%',
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
          }}
        />

        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <motion.h2
            style={{ opacity: step1Opacity, y: step1Y }}
            className="absolute max-w-5xl text-center font-bold text-white text-[3rem] md:text-[5rem] lg:text-[6rem] leading-tight tracking-tight"
          >
            <ColoredLast text={t('scrollyVideo.step1')} color="#7dd3fc" />
          </motion.h2>
          <motion.h2
            style={{ opacity: step2Opacity, y: step2Y }}
            className="absolute max-w-5xl text-center font-bold text-white text-[3rem] md:text-[5rem] lg:text-[6rem] leading-tight tracking-tight"
          >
            <ColoredLast text={t('scrollyVideo.step2')} color="#facc15" />
          </motion.h2>
          <motion.h2
            style={{ opacity: step3Opacity, y: step3Y }}
            className="absolute max-w-5xl text-center font-bold text-white text-[3rem] md:text-[5rem] lg:text-[6rem] leading-tight tracking-tight"
          >
            <AnimatedGradientLast text={t('scrollyVideo.step3')} />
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
