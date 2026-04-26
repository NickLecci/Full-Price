'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export default function RevealText({
  text,
  className = '',
  delay = 0,
  stagger = 0.08,
  as = 'h2',
}: RevealTextProps) {
  const words = useMemo(() => text.split(/(\s+)/), [text]);
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((w, i) =>
        /\s+/.test(w) ? (
          <span key={i}>{w}</span>
        ) : (
          <span key={i} className="reveal-line">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          </span>
        )
      )}
    </Tag>
  );
}
