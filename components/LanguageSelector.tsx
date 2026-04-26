'use client';

import type { JSX } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { locales, type Locale } from '@/i18n.config';

const flagIcons: Record<Locale, JSX.Element> = {
  en: (
    <svg viewBox="0 0 60 40" className="w-5 h-auto">
      {/* Blue background */}
      <rect width="60" height="40" fill="#012169" />

      {/* White diagonal cross (St. Andrew's Cross of Scotland) */}
      <line x1="0" y1="0" x2="60" y2="40" stroke="#FFF" strokeWidth="9" />
      <line x1="60" y1="0" x2="0" y2="40" stroke="#FFF" strokeWidth="9" />

      {/* White border for red upright cross */}
      <line x1="30" y1="0" x2="30" y2="40" stroke="#FFF" strokeWidth="10" />
      <line x1="0" y1="20" x2="60" y2="20" stroke="#FFF" strokeWidth="10" />

      {/* Red upright cross (St. George's Cross of England) on top */}
      <line x1="30" y1="0" x2="30" y2="40" stroke="#C8102E" strokeWidth="4" />
      <line x1="0" y1="20" x2="60" y2="20" stroke="#C8102E" strokeWidth="4" />
    </svg>
  ),
  it: (
    <svg viewBox="0 0 60 40" className="w-5 h-auto">
      <rect width="20" height="40" fill="#009246" />
      <rect x="20" width="20" height="40" fill="#FFF" />
      <rect x="40" width="20" height="40" fill="#CE2B37" />
    </svg>
  ),
  de: (
    <svg viewBox="0 0 60 40" className="w-5 h-auto">
      <rect width="60" height="13.33" fill="#000" />
      <rect y="13.33" width="60" height="13.33" fill="#D00" />
      <rect y="26.67" width="60" height="13.33" fill="#FFCE00" />
    </svg>
  ),
  es: (
    <svg viewBox="0 0 60 40" className="w-5 h-auto">
      <rect width="60" height="10" fill="#C60B1E" />
      <rect y="10" width="60" height="20" fill="#FFC400" />
      <rect y="30" width="60" height="10" fill="#C60B1E" />
    </svg>
  ),
  ja: (
    <svg viewBox="0 0 60 40" className="w-5 h-auto">
      <rect width="60" height="40" fill="#FFF" />
      <circle cx="30" cy="20" r="12" fill="#BC002D" />
    </svg>
  ),
  pt: (
    <svg viewBox="0 0 60 40" className="w-5 h-auto">
      <rect width="24" height="40" fill="#006600" />
      <rect x="24" width="36" height="40" fill="#FF0000" />
      <circle cx="24" cy="20" r="8" fill="#FFD700" />
    </svg>
  ),
};

export default function LanguageSelector({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLanguageChange = (locale: Locale) => {
    const newPathname = pathname.replace(`/${currentLocale}`, `/${locale}`);
    router.push(newPathname);
  };

  return (
    <div className="flex items-center gap-1.5">
      {locales.map((locale) => (
        <button
          key={locale}
          onClick={() => handleLanguageChange(locale)}
          title={locale.toUpperCase()}
          className={`transition-all duration-200 transform hover:scale-125 ${
            currentLocale === locale ? 'opacity-100 scale-110' : 'opacity-60 hover:opacity-100'
          }`}
        >
          {flagIcons[locale]}
        </button>
      ))}
    </div>
  );
}
