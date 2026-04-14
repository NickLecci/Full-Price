"use client";

import { useRef } from "react";
import { useScroll, useTransform, MotionValue } from "framer-motion";

interface ParallaxOptions {
  speed?: number; // 0.1 to 0.5 range (0.2 = 20% of scroll movement)
  offset?: [number, number]; // scroll range [start, end]
}

export function useParallax(
  ref: React.RefObject<HTMLDivElement>,
  options: ParallaxOptions = {}
): MotionValue<number> {
  const { speed = 0.2, offset = [0, 1] } = options;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -100 * speed] // negative value for upward movement
  );

  return y;
}
