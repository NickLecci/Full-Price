"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

type RevealVariant = "slide-up" | "slide-left" | "slide-right" | "mask" | "scale";

interface RevealBlockProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function RevealBlock({
  children,
  variant = "slide-up",
  delay = 0,
  duration = 0.7,
  className = "",
  style = {},
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  const getVariants = (type: RevealVariant) => {
    const baseTransition = {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    };

    switch (type) {
      case "slide-up":
        return {
          initial: { opacity: 0, y: 40 },
          animate: inView ? { opacity: 1, y: 0 } : {},
          transition: baseTransition,
        };

      case "slide-left":
        return {
          initial: { opacity: 0, x: -40 },
          animate: inView ? { opacity: 1, x: 0 } : {},
          transition: baseTransition,
        };

      case "slide-right":
        return {
          initial: { opacity: 0, x: 40 },
          animate: inView ? { opacity: 1, x: 0 } : {},
          transition: baseTransition,
        };

      case "mask":
        return {
          initial: {
            opacity: 0,
            clipPath: "inset(100% 0 0 0)",
          },
          animate: inView
            ? {
                opacity: 1,
                clipPath: "inset(0% 0 0 0)",
              }
            : {},
          transition: { ...baseTransition, duration: duration + 0.2 },
        };

      case "scale":
        return {
          initial: { opacity: 0, scale: 0.85 },
          animate: inView ? { opacity: 1, scale: 1 } : {},
          transition: baseTransition,
        };

      default:
        return {
          initial: { opacity: 0 },
          animate: inView ? { opacity: 1 } : {},
          transition: baseTransition,
        };
    }
  };

  const variants = getVariants(variant);

  return (
    <motion.div
      ref={ref}
      initial={variants.initial}
      animate={variants.animate}
      transition={variants.transition}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
