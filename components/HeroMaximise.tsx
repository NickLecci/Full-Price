'use client';

import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
  easeInOut,
} from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const TOTAL_FRAMES = 60;
const framePath = (n: number) =>
  `/scrolly2/frames/frame-${String(n).padStart(3, '0')}.webp`;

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

export default function HeroMaximise() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, {
    damping: 40,
    stiffness: 200,
    mass: 1,
  });

  const [ready, setReady] = useState(false);
  const framesRef = useRef<(ImageBitmap | null)[]>([]);
  const lastDrawnRef = useRef<number>(-1);

  // Preload frames as ImageBitmap for zero-decode draw cost during scrub.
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
          // count as loaded anyway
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

  // Size canvas bitmap to viewport * DPR (cap 2×), redraw current frame on resize.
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
        ctx.clearRect(0, 0, w, h);
        drawCover(ctx, bmp, w, h);
        lastDrawnRef.current = targetIdx;
      }
    };

    sizeAndRedraw();
    window.addEventListener('resize', sizeAndRedraw);
    return () => window.removeEventListener('resize', sizeAndRedraw);
  }, [ready, reduced]);

  // Scroll → progress, skipped under reduced motion.
  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;
    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const totalScroll = rect.height - vh;
      const p = Math.max(0, Math.min(1, -rect.top / totalScroll));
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

  // Draw current frame on smoothed progress change.
  useMotionValueEvent(smoothProgress, 'change', (v) => {
    if (!ready || reduced) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const idx = Math.max(
      0,
      Math.min(TOTAL_FRAMES - 1, Math.round(v * (TOTAL_FRAMES - 1))),
    );
    if (idx === lastDrawnRef.current) return;
    const bmp = framesRef.current[idx];
    if (!bmp) return;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawCover(ctx, bmp, canvas.width, canvas.height);
    lastDrawnRef.current = idx;
  });

  // Word reveal timings.
  // 0.00 – base line (MAXIMISE YOUR REVENUE) already visible, video starts revealing skyline.
  // 0.08 – 0.18: WE fades in from the left.
  // 0.22 – 0.32: "not hotel" fades in, the gap between YOUR and REVENUE opens to host it.
  // 0.75 – 1.00: merge to black + dust ramp-up, seamless handoff to HeroTitle below.
  // Slowed animations: each transition now takes ~22% of scroll instead of 10%,
  // and "non hotel" starts later for better breathing room after WE finishes.
  const weOpacity = useTransform(
    progress,
    [0.42, 0.62],
    reduced ? [1, 1] : [0, 1],
    { ease: easeInOut },
  );
  const weX = useTransform(
    progress,
    [0.42, 0.62],
    reduced ? [0, 0] : [-60, 0],
    { ease: easeInOut },
  );

  const notHotelOpacity = useTransform(
    progress,
    [0.42, 0.62],
    reduced ? [1, 1] : [0, 1],
    { ease: easeInOut },
  );
  const notHotelScale = useTransform(
    progress,
    [0.42, 0.62],
    reduced ? [1, 1] : [0.85, 1],
    { ease: easeInOut },
  );
  const gapWidth = useTransform(
    progress,
    [0.42, 0.62],
    reduced ? ['72px', '72px'] : ['0px', '72px'],
    { ease: easeInOut },
  );

  // Optical balance shift removed — even subtle horizontal motion on MAXIMISE YOUR
  // REVENUE attracted the eye and broke the smoothness of the scroll-tied animations.
  // The block stays mathematically centered; WE on the left is accepted as an accent.

  const textOpacity = useTransform(
    progress,
    [0, 0.08, 0.80, 0.94],
    reduced ? [1, 1, 1, 1] : [0, 1, 1, 0],
  );

  // Text starts small, sized to sit *between* the visible bridge cables, and grows
  // through scroll until it dominates the frame. Cables frame the text via composition
  // instead of via per-pixel masking — a directorial trick that sidesteps the impossible
  // alpha problem entirely.
  const textScale = useTransform(
    progress,
    [0, 0.55],
    reduced ? [1, 1] : [0.45, 1],
    { ease: easeInOut },
  );

  // Canvas (the bridge video) fades out a touch earlier than the text — the two
  // overlap in the middle of the outro but the text outlasts the video, so by the
  // time the bridge is fully gone the headline is still partially visible on bg-black.
  const canvasOpacity = useTransform(
    progress,
    [0.70, 0.88],
    reduced ? [1, 1] : [1, 0],
  );

  // The shared dust wipe + persistence layer lives in HeroSceneDust (page-level), so
  // there's a single particle instance that spans HeroMaximise and HeroTitle. No dust
  // logic in this component anymore.

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: reduced ? '100vh' : '400vh' }}
      aria-label="We maximise your (not hotel) revenue"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Text layer — sits ABOVE the canvas, anchored to the top (just under the navbar)
            so the composition reads "starts up there, grows down through scroll". Scale
            transform-origin is top-center so the top edge stays fixed while the text
            extends downward as it grows. */}
        <motion.div
          style={{
            opacity: textOpacity,
            scale: textScale,
            transformOrigin: '50% 0%',
          }}
          className="absolute inset-x-0 top-0 z-20 flex items-start justify-center px-4 pt-[20vh]"
        >
          <div
            className="relative flex items-baseline gap-x-[clamp(0.3rem,0.7vw,1rem)] max-w-[95vw]"
            style={{
              fontFamily: 'var(--font-fraunces)',
              textShadow:
                '0 0 12px rgba(0,0,0,0.95), 0 4px 18px rgba(0,0,0,0.85), 0 10px 50px rgba(0,0,0,0.65)',
            }}
          >
            {/* WE — first natural flex child. Always occupies its slot in the layout
                (so MAXIMISE et al. don't shift when WE fades in/out), only opacity and
                a small slide-in animate. */}
            <motion.span
              style={{ opacity: weOpacity, x: weX }}
              className="font-black leading-none tracking-tight text-[clamp(2rem,5.5vw,8.5rem)] whitespace-nowrap"
            >
              <span style={{ color: '#03A4EF' }}>WE</span>
            </motion.span>

            <span className="font-black leading-none tracking-tight text-[clamp(2rem,5.5vw,8.5rem)]" style={{ color: '#ffffff' }}>
              MAXIMISE
            </span>

            <span className="font-black leading-none tracking-tight text-[clamp(2rem,5.5vw,8.5rem)]" style={{ color: '#ffffff' }}>
              YOUR
            </span>

            {/* The gap that opens between YOUR and REVENUE to host "not hotel" vertical. */}
            <motion.div
              style={{ width: gapWidth }}
              className="relative flex-shrink-0 self-stretch flex items-center justify-center"
            >
              <motion.div
                style={{
                  opacity: notHotelOpacity,
                  scale: notHotelScale,
                }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  className="font-bold tracking-widest uppercase whitespace-nowrap text-[clamp(0.7rem,1.2vw,1.3rem)]"
                  style={{
                    color: '#facc15',
                    transform: 'rotate(-90deg)',
                  }}
                >
                  non hotel
                </div>
              </motion.div>
            </motion.div>

            <span className="font-black leading-none tracking-tight text-[clamp(2rem,5.5vw,8.5rem)]" style={{ color: '#ffffff' }}>
              REVENUE
            </span>
          </div>
        </motion.div>

        {/* Canvas layer — full-color bridge frames sit BELOW the text (z-10 vs text z-20).
            No blend mode: text is the subject, video is the background scene. Cables
            visually frame the text from outside thanks to its small initial scale. */}
        <motion.canvas
          ref={canvasRef}
          style={{
            opacity: canvasOpacity,
            width: '100%',
            height: '100%',
            transform: 'translateZ(0)',
            backfaceVisibility: 'hidden',
          }}
          className="absolute inset-0 z-10 h-full w-full pointer-events-none"
        />

        {/* Top fade — kills the bright horizon sliver of the first frames that sits just below
            the navbar bottom edge. Solid black through the navbar zone (~64px / ~5vh) and well
            past it, then a soft fade so the transition into the canvas content stays invisible. */}
        <div
          className="absolute top-0 left-0 right-0 h-[14vh] z-20 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, #000 0%, #000 80%, transparent 100%)',
          }}
        />

      </div>
    </section>
  );
}
