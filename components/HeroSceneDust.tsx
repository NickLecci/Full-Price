'use client';

import {
  motion,
  useReducedMotion,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';
import { useEffect } from 'react';
import DustEffect from './DustEffect';

// Single, shared dust layer that lives at body level (in page.tsx) and is fixed at the
// viewport top. It's the SAME instance from HeroMaximise's wipe transition all the way
// through HeroTitle — no per-section instance with its own random particle pattern, so
// the seam between heroes is invisible. The wipe sweep and visibility are scroll-driven
// off HeroMaximise's and HeroTitle's section bounding rects (queried via DOM, since the
// component owns its scroll listener). z-index 15 places it above each hero's bg-black
// layer (z 0) and below their content (z 30+).
export default function HeroSceneDust() {
  const reduced = useReducedMotion();
  const dustWipe = useMotionValue(reduced ? 110 : -15);
  const opacity = useMotionValue(reduced ? 1 : 0);
  const y = useMotionValue(0);

  useEffect(() => {
    if (reduced) {
      dustWipe.set(110);
      opacity.set(1);
      return;
    }

    const update = () => {
      const heroMaximise = document.querySelector(
        'section[aria-label*="maximise" i]',
      );
      const heroTitle = document.querySelector('section.hero-title');
      if (!heroMaximise || !heroTitle) return;

      const maxRect = heroMaximise.getBoundingClientRect();
      const titleRect = heroTitle.getBoundingClientRect();
      const vh = window.innerHeight;

      // Reproduce HeroMaximise's progress calculation so the wipe matches what would
      // have been computed inside the section.
      const totalScroll = maxRect.height - vh;
      const p =
        totalScroll > 0
          ? Math.max(0, Math.min(1, -maxRect.top / totalScroll))
          : 0;

      // Wipe edge sweeps from -15% (off-screen left) to 110% (off-screen right) over
      // HeroMaximise progress 0.7 → 0.98.
      const wipeT = Math.max(0, Math.min(1, (p - 0.7) / (0.98 - 0.7)));
      dustWipe.set(-15 + wipeT * 125);

      // Phases mirror HeroTitle's:
      //   - PINNED: dust at viewport top, full opacity, y = 0
      //   - EXIT: dust translates up alongside HeroTitle's content (so the whole hero
      //     scene scrolls up as one unit), opacity stays 1 until off-screen
      //   - GONE: invisible
      if (p < 0.65 || titleRect.bottom <= 0) {
        opacity.set(0);
        y.set(0);
      } else if (titleRect.bottom > vh) {
        opacity.set(1);
        y.set(0);
      } else {
        opacity.set(1);
        y.set(titleRect.bottom - vh);
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [dustWipe, opacity, y, reduced]);

  const dustMask = useMotionTemplate`linear-gradient(to right, black ${dustWipe}%, transparent calc(${dustWipe}% + 18%))`;

  return (
    <motion.div
      style={{
        opacity,
        y,
        maskImage: dustMask,
        WebkitMaskImage: dustMask,
        zIndex: 15,
      }}
      className="fixed inset-x-0 top-0 h-screen w-full pointer-events-none"
    >
      {!reduced && <DustEffect />}
    </motion.div>
  );
}
