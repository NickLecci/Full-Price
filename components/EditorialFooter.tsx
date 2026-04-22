'use client';

import { useTranslations } from '@/lib/TranslationContext';

export default function EditorialFooter() {
  const { t } = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="relative py-16 px-6 border-t ed-divider" style={{ background: 'var(--ed-bg-alt)' }}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5">
          <p className="ed-display text-2xl md:text-3xl leading-tight">
            Full Price<span style={{ color: 'var(--ed-accent)' }}>.</span>
          </p>
          <p className="mt-3 text-sm ed-muted max-w-xs leading-relaxed">
            {t('editorial.footer.tagline')}
          </p>
        </div>

        <div className="md:col-span-4 text-sm ed-muted leading-relaxed">
          <p>{t('editorial.footer.address1')}</p>
          <p>{t('editorial.footer.address2')}</p>
          <p className="mt-3">
            <a href="mailto:hello@fullprice.com" className="hover:text-[var(--ed-text)] transition-colors">
              hello@fullprice.com
            </a>
          </p>
        </div>

        <div className="md:col-span-3 flex md:justify-end">
          <p className="text-xs ed-muted tracking-wider">
            © {year} Full Price · {t('editorial.footer.since')}
          </p>
        </div>
      </div>
    </footer>
  );
}
