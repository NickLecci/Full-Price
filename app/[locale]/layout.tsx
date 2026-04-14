import { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { locales, type Locale } from '@/i18n.config';
import { TranslationProvider } from '@/lib/TranslationContext';

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as any)) {
    notFound();
  }

  let messages;
  try {
    messages = (await import(`@/messages/${locale}.json`)).default;
  } catch (error) {
    notFound();
  }

  return (
    <TranslationProvider locale={locale as Locale} messages={messages}>
      {children}
    </TranslationProvider>
  );
}
