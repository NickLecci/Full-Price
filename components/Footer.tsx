'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslations } from '@/lib/TranslationContext';

export default function Footer() {
  const { t } = useTranslations();

  const services = [
    { label: t('services.revenuePlan.title'), href: '#services' },
    { label: t('services.revenueCoaching.title'), href: '#services' },
    { label: t('services.fullVision.title'), href: '#services' },
    { label: t('services.fullScaling.title'), href: '#services' },
  ];

  const company = [
    { label: t('about.label'), href: '#about' },
    { label: t('process.label'), href: '#process' },
    { label: 'Results', href: '#results' },
    { label: 'Contact', href: '#contact' },
  ];
  return (
    <footer className="relative border-t border-white/5 bg-[#0d1117]/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Image
              src="https://yt3.googleusercontent.com/ytc/AIdro_mxyql2O8uS7rneazvX4bOUtdGK1Uxwr2TfNElQhK4SaA=s160-c-k-c0x00ffffff-no-rj"
              alt="Full Price"
              width={130}
              height={36}
              className="h-8 w-auto mb-4 rounded-full"
              unoptimized
            />
            <p className="text-sm text-[#8b949e] leading-relaxed max-w-xs mb-6">
              {t('footer.description')}
            </p>
            <div className="flex items-center gap-3">
              {["f", "in", "ig"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-xs text-[#8b949e] hover:border-[#03A4EF]/50 hover:text-[#03A4EF] transition-all"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="text-xs font-semibold tracking-widest uppercase text-[#f0f6fc] mb-4">
              {t('footer.links')}
            </div>
            <div className="flex flex-col gap-2">
              {services.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-sm text-[#8b949e] hover:text-[#03A4EF] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <div className="text-xs font-semibold tracking-widest uppercase text-[#f0f6fc] mb-4">
              {t('footer.contact')}
            </div>
            <div className="flex flex-col gap-2">
              {company.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="text-sm text-[#8b949e] hover:text-[#03A4EF] transition-colors"
                >
                  {c.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-xs text-[#8b949e]">
            © {new Date().getFullYear()} Full Price S.r.l. — P.IVA 07224590484
          </p>
          <p className="text-xs text-[#8b949e]">
            Via Maria Malibran 67, 50127 Florence, Italy
          </p>
        </div>
      </div>
    </footer>
  );
}
