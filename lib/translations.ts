import { Locale } from '@/i18n.config';

type Messages = Record<string, any>;

const messages: Record<Locale, Messages> = {
  en: {},
  it: {},
  de: {},
  es: {},
  ja: {},
  pt: {},
};

// Dynamic imports will be cached by Next.js
let loaded = false;

async function loadMessages() {
  if (loaded) return;

  messages.en = (await import('@/messages/en.json')).default;
  messages.it = (await import('@/messages/it.json')).default;
  messages.de = (await import('@/messages/de.json')).default;
  messages.es = (await import('@/messages/es.json')).default;
  messages.ja = (await import('@/messages/ja.json')).default;
  messages.pt = (await import('@/messages/pt.json')).default;

  loaded = true;
}

function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => current?.[key], obj);
}

export async function getTranslations(locale: Locale) {
  await loadMessages();

  return (key: string): string => {
    const value = getNestedValue(messages[locale], key);
    return value || getNestedValue(messages.en, key) || key;
  };
}

export type { Messages };
