'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { useTranslations } from '@/lib/TranslationContext';

export default function VideoCarousel() {
  const { t } = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15%' });
  const [activeIndex, setActiveIndex] = useState(0);

  const videos = [
    { id: 'Fe0HoPs4Tp0', title: t('videos.titles.0') },
    { id: '_BXTpJ-tWQ8', title: t('videos.titles.1') },
    { id: 'onqNuJpBCVA', title: t('videos.titles.2') },
    { id: 'xWD3deCRp0k', title: t('videos.titles.3') },
  ];

  const nextVideo = () => {
    setActiveIndex((prev) => (prev + 1) % videos.length);
  };

  const prevVideo = () => {
    setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, rgba(14,165,233,0.04) 0%, rgba(3,164,239,0.01) 100%)"
      }}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/50 via-transparent to-[#030712]/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#03A4EF] mb-4">
            {t('videos.label')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#f0f6fc] leading-tight">
            {t('videos.title')}
          </h2>
          <p className="mt-4 text-[#8b949e] max-w-2xl mx-auto">
            {t('videos.description')}
          </p>
        </motion.div>

        {/* Main video display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mb-12 rounded-2xl overflow-hidden"
        >
          {/* Glow behind */}
          <div
            className="absolute inset-0 -m-4 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              background: "radial-gradient(circle, rgba(3,164,239,0.2) 0%, transparent 70%)",
              filter: "blur(30px)",
            }}
          />

          {/* Video iframe */}
          <div className="relative w-full bg-[#0d1117] rounded-2xl overflow-hidden" style={{ paddingBottom: "56.25%" }}>
            <iframe
              key={activeIndex}
              src={`https://www.youtube.com/embed/${videos[activeIndex].id}`}
              title={videos[activeIndex].title}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full border-0"
            />
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex items-center justify-between mb-12">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={prevVideo}
            className="px-6 py-3 rounded-full border border-[#03A4EF]/30 text-[#03A4EF] hover:bg-[#03A4EF]/10 transition-all"
          >
            {t('videos.previous')}
          </motion.button>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex gap-2"
          >
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? "bg-[#03A4EF] w-8"
                    : "bg-[#03A4EF]/30 hover:bg-[#03A4EF]/60"
                }`}
              />
            ))}
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={nextVideo}
            className="px-6 py-3 rounded-full border border-[#03A4EF]/30 text-[#03A4EF] hover:bg-[#03A4EF]/10 transition-all"
          >
            {t('videos.next')}
          </motion.button>
        </div>

        {/* Video grid thumbnails */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {videos.map((video, index) => (
            <motion.button
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              onClick={() => setActiveIndex(index)}
              className={`relative rounded-xl overflow-hidden group cursor-pointer transition-all ${
                activeIndex === index ? "ring-2 ring-[#03A4EF]" : ""
              }`}
            >
              <div className="w-full bg-[#0d1117] rounded-xl overflow-hidden" style={{ paddingBottom: "56.25%" }}>
                <img
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                  alt={video.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform"
                />
              </div>

              {/* Play icon overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/60 transition-all">
                <div className="w-12 h-12 rounded-full bg-[#03A4EF] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-white ml-1">▶</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
