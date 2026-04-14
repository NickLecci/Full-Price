'use client';

import { useRouter, usePathname } from 'next/navigation';
import { locales, localeNames, type Locale } from '@/i18n.config';
import { useState } from 'react';

export default function LanguageSelector({ currentLocale }: { currentLocale: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (locale: Locale) => {
    const newPathname = pathname.replace(`/${currentLocale}`, `/${locale}`);
    router.push(newPathname);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-2 text-sm font-medium text-[#8b949e] hover:text-[#f0f6fc] transition-colors flex items-center gap-1"
      >
        {localeNames[currentLocale as Locale]}
        <span className="text-xs">▼</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-[#0d1117] border border-[#03A4EF]/30 rounded-lg overflow-hidden shadow-lg z-50">
          {locales.map((locale) => (
            <button
              key={locale}
              onClick={() => handleLanguageChange(locale)}
              className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                currentLocale === locale
                  ? 'bg-[#03A4EF]/20 text-[#03A4EF]'
                  : 'text-[#8b949e] hover:bg-[#03A4EF]/10 hover:text-[#f0f6fc]'
              }`}
            >
              {localeNames[locale]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
