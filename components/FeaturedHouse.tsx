'use client';

import { motion, useScroll, useTransform, useMotionTemplate } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export default function FeaturedHouse() {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end center'],
  });

  // House cutout: slides from RIGHT to LEFT
  const cutoutX = useTransform(scrollYProgress, [0, 0.65], [800, 0]);
  const cutoutOpacity = useTransform(scrollYProgress, [0, 0.18], [0, 1]);

  // Full image: slides from LEFT to RIGHT
  const fullImageX = useTransform(scrollYProgress, [0.15, 0.65], [-800, 0]);
  const fullImageOpacity = useTransform(scrollYProgress, [0.12, 0.35], [0, 1]);

  // Text: slides UP from BOTTOM, synchronized with images
  const textY = useTransform(scrollYProgress, [0, 0.65], [100, 0]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

  // Mask-image: fades to transparent at borders during animation, becomes fully opaque when images reach position
  const leftFadePercent = useTransform(scrollYProgress, [0, 0.65], [70, 0]);
  const leftMaskImage = useMotionTemplate`linear-gradient(to right, transparent 0%, transparent 35%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.9) 62%, black ${leftFadePercent}%, black 100%)`;

  const rightFadePercent = useTransform(scrollYProgress, [0, 0.65], [70, 0]);
  const rightMaskImage = useMotionTemplate`linear-gradient(to left, transparent 0%, transparent 35%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.9) 62%, black ${rightFadePercent}%, black 100%)`;

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        <div
          ref={containerRef}
          className="relative rounded-2xl shadow-2xl group h-[500px] md:h-[600px]"
          style={{ overflow: 'visible' }}
        >
          {/* Background - slides from LEFT */}
          <motion.div
            style={{
              x: fullImageX,
              opacity: fullImageOpacity,
              maskImage: leftMaskImage,
              WebkitMaskImage: leftMaskImage,
            }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src="/images/featured-house-bg-only.png"
              alt="Luxury ocean view"
              fill
              priority
              quality={90}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>

          {/* House Cutout - slides from RIGHT */}
          <motion.div
            style={{
              x: cutoutX,
              opacity: cutoutOpacity,
              maskImage: rightMaskImage,
              WebkitMaskImage: rightMaskImage,
            }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src="/images/featured-house-cutout.png"
              alt="Modern luxury property"
              fill
              quality={90}
              className="w-full h-full object-cover"
            />
          </motion.div>


          {/* Text overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white z-20">
            <motion.div
              style={{
                y: textY,
                opacity: textOpacity,
              }}
            >
              <p className="text-sm md:text-base font-semibold text-[#03A4EF] mb-2">PROPRIETÀ PREMIUM</p>
              <h3 className="text-2xl md:text-4xl font-bold text-white leading-tight">
                Trasforma il Potenziale dei Tuoi Immobili
              </h3>
              <p className="mt-4 text-[#e0e0e0] text-sm md:text-base max-w-2xl">
                Ogni proprietà ha un valore nascosto. Le nostre strategie di revenue management rivelano e ottimizzano quel potenziale.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
