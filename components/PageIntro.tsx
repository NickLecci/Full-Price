"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageIntro() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if intro has been shown in this session
    const hasShownIntro = sessionStorage.getItem("pageIntroShown");

    if (hasShownIntro) {
      setIsVisible(false);
    } else {
      // Mark as shown after component mounts
      const timer = setTimeout(() => {
        sessionStorage.setItem("pageIntroShown", "true");
        setIsVisible(false);
      }, 2200); // 1.2s animation + 1s buffer

      return () => clearTimeout(timer);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden pointer-events-none">
      {/* Left curtain */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.2,
        }}
        className="fixed left-0 top-0 w-1/2 h-full bg-[#030712]"
      />

      {/* Right curtain */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{
          duration: 1.2,
          ease: [0.22, 1, 0.36, 1],
          delay: 0.2,
        }}
        className="fixed right-0 top-0 w-1/2 h-full bg-[#030712]"
      />

      {/* Center logo/text (optional) */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{
          duration: 0.4,
          delay: 0.8,
        }}
        className="fixed inset-0 flex items-center justify-center"
      >
        <div className="text-4xl font-bold text-[#FFC107]" style={{ fontFamily: "var(--font-space)" }}>
          Full Price
        </div>
      </motion.div>
    </div>
  );
}
