"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

export default function ComparisonBar() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={ref}
      className="relative py-16 px-6 flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        className="w-full max-w-2xl"
      >
        {/* Labels */}
        <div className="flex justify-between items-center mb-4 px-2">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="text-xs font-semibold text-[#03A4EF] tracking-widest uppercase"
          >
            Without Us
          </motion.span>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.5 }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="text-xs font-semibold text-[#FFC107] tracking-widest uppercase"
          >
            With Us
          </motion.span>
        </div>

        {/* Progress bar container */}
        <div className="relative h-2.5 rounded-full overflow-hidden border border-white/10 bg-white/5">
          {/* Celeste fill (0-68%) */}
          <motion.div
            initial={{ width: "0%" }}
            whileInView={{ width: "68%" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="absolute left-0 top-0 h-full bg-[#03A4EF]"
          />

          {/* Giallo fill (68-100%) */}
          <motion.div
            initial={{ width: "0%" }}
            whileInView={{ width: "32%" }}
            transition={{ duration: 1.2, delay: 1.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="absolute h-full bg-[#FFC107]"
            style={{ left: "68%" }}
          />
        </div>

        {/* Percentage text */}
        <motion.div
          className="text-center mt-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 2.7 }}
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
        >
          <span
            className="text-sm font-bold text-[#FFC107]"
            style={{ filter: "drop-shadow(0 0 8px rgba(255, 193, 7, 0.6))" }}
          >
            We Boost Your Profits
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
