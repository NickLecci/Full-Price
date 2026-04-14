export const defaultLocale = 'en';
export const locales = ['en', 'it', 'de', 'es', 'ja', 'pt', 'ar'] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  it: 'Italiano',
  de: 'Deutsch',
  es: 'Español',
  ja: '日本語',
  pt: 'Português',
  ar: 'العربية',
};
