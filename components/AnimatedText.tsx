"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

type TextMode = "words" | "chars";

interface AnimatedTextProps {
  text: string;
  mode?: TextMode;
  className?: string;
  staggerDelay?: number;
  containerDelay?: number;
}

export default function AnimatedText({
  text,
  mode = "words",
  className = "",
  staggerDelay = 0.05,
  containerDelay = 0,
}: AnimatedTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });

  const elements = mode === "words" ? text.split(" ") : text.split("");
  const isWords = mode === "words";

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: containerDelay,
      },
    },
  };

  const elementVariants: Variants = {
    hidden: { opacity: 0, y: 60, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={`overflow-hidden ${className}`}
    >
      <div className="flex flex-wrap gap-1">
        {elements.map((element, index) => (
          <motion.span
            key={index}
            variants={elementVariants}
            className="inline-block"
            style={{ whiteSpace: isWords ? "pre" : "normal" }}
          >
            {isWords ? `${element}${index < elements.length - 1 ? "\u00A0" : ""}` : element}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
