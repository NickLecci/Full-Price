'use client';

import { useRouter, usePathname } from 'next/navigation';
import { locales, type Locale } from '@/i18n.config';

const flagMap: Record<Locale, string> = {
  en: '🇬🇧',
  it: '🇮🇹',
  de: '🇩🇪',
  es: '🇪🇸',
  ja: '🇯🇵',
  pt: '🇵🇹',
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
          className={`text-xl transition-all duration-200 transform hover:scale-125 ${
            currentLocale === locale ? 'opacity-100 scale-110' : 'opacity-60 hover:opacity-100'
          }`}
        >
          {flagMap[locale]}
        </button>
      ))}
    </div>
  );
}
