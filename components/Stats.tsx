"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  {
    prefix: "",
    value: 5000,
    suffix: "+",
    label: "Properties Managed",
    description: "Across apartments, B&Bs, and agritourisms worldwide",
  },
  {
    prefix: "€",
    value: 180,
    suffix: "M+",
    label: "Annual Revenue Managed",
    description: "In optimized bookings and pricing outcomes",
  },
  {
    prefix: "",
    value: 17,
    suffix: "",
    label: "Countries Worldwide",
    description: "From Florence to Miami, London to Dubai",
  },
  {
    prefix: "",
    value: 2017,
    suffix: "",
    label: "Founded in Florence",
    description: "8+ years of non-hotel revenue expertise",
  },
];

function AnimatedNumber({
  value,
  prefix,
  suffix,
  inView,
}: {
  value: number;
  prefix: string;
  suffix: string;
  inView: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    // 2017 counts DOWN from current year — everything else counts UP
    const isYear = value === 2017;
    const start = isYear ? new Date().getFullYear() : value > 100 ? Math.floor(value * 0.6) : 0;
    const controls = animate(start, value, {
      duration: isYear ? 1.5 : 2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Horizontal rule glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#03A4EF]/30 to-transparent" />

      {/* Background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(3,164,239,0.06) 0%, transparent 70%)",
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col items-center text-center p-6 rounded-2xl glass hover:border-[#03A4EF]/20 transition-all duration-300 group"
            >
              <div
                className="text-4xl md:text-5xl font-bold text-[#03A4EF] mb-2 group-hover:text-glow transition-all"
                style={{ fontFamily: "var(--font-space)" }}
              >
                <AnimatedNumber
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  inView={inView}
                />
              </div>
              <div className="text-sm font-semibold text-[#f0f6fc] mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-[#8b949e] leading-relaxed">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-[#03A4EF]/30 to-transparent" />
    </section>
  );
}
