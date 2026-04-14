'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { IconSun, IconMoon } from '@tabler/icons-react';
import LanguageSelector from './LanguageSelector';
import { useTranslations } from '@/lib/TranslationContext';

export default function Navbar() {
  const { t } = useTranslations();
  const pathname = usePathname();
  const currentLocale = pathname.split('/')[1] || 'en';

  const links = [
    { label: t('navbar.services'), href: '#services' },
    { label: t('navbar.about'), href: '#about' },
    { label: t('navbar.process'), href: '#process' },
    { label: t('navbar.results'), href: '#results' },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Load theme preference
    const saved = localStorage.getItem("theme");
    const isDarkMode = saved ? saved === "dark" : true;
    setIsDark(isDarkMode);
    applyTheme(isDarkMode);
  }, []);

  const applyTheme = (dark: boolean) => {
    if (dark) {
      document.documentElement.classList.remove("light-theme");
    } else {
      document.documentElement.classList.add("light-theme");
    }
    localStorage.setItem("theme", dark ? "dark" : "light");
  };

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    applyTheme(newIsDark);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#030712]/90 backdrop-blur-xl border-b border-white/5 shadow-xl shadow-black/30"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <Image
              src="https://yt3.googleusercontent.com/ytc/AIdro_mxyql2O8uS7rneazvX4bOUtdGK1Uxwr2TfNElQhK4SaA=s160-c-k-c0x00ffffff-no-rj"
              alt="Full Price"
              width={130}
              height={36}
              className="h-8 w-auto object-contain rounded-full"
              unoptimized
            />
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 text-sm text-[#8b949e] hover:text-[#f0f6fc] transition-colors duration-200 rounded-lg hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA & Theme Toggle & Language */}
          <div className="hidden md:flex items-center gap-3">
            <LanguageSelector currentLocale={currentLocale} />
            <button
              onClick={toggleTheme}
              className="p-2 text-[#8b949e] hover:text-[#03A4EF] transition-colors rounded-lg hover:bg-white/5"
              aria-label="Toggle theme"
            >
              {isDark ? <IconSun size={20} /> : <IconMoon size={20} />}
            </button>
            <a
              href="#contact"
              className="px-5 py-2 text-sm font-semibold text-[#030712] bg-[#03A4EF] rounded-full hover:bg-[#38bdf8] transition-all duration-200 hover:shadow-[0_0_20px_rgba(3,164,239,0.4)]"
            >
              {t('navbar.getStarted')}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
              className="block w-5 h-0.5 bg-[#f0f6fc] origin-center transition-all"
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1 }}
              className="block w-5 h-0.5 bg-[#f0f6fc]"
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
              className="block w-5 h-0.5 bg-[#f0f6fc] origin-center transition-all"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#0d1117]/95 backdrop-blur-xl border-b border-white/7 md:hidden"
          >
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-2">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-sm text-[#8b949e] hover:text-[#f0f6fc] transition-colors rounded-lg hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-5 py-3 text-sm font-semibold text-center text-[#030712] bg-[#03A4EF] rounded-full hover:bg-[#38bdf8] transition-all"
              >
                {t('navbar.getStarted')}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
