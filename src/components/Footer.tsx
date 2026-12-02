'use client';

import { isEnglishResource } from '@/lib/english-resources';
import NextLink from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { locales, localeNames, swissArrivalLocales, type Locale } from '@/i18n/config';
import { CookieSettingsButton } from './CookieSettingsButton';
import { useIsSwissArrival } from '@/lib/site';

export function Footer() {
  const t = useTranslations();
  const swissNavT = useTranslations('swissArrivalNav');
  const swissFooterT = useTranslations('swissArrivalFooter');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const isSwissArrival = useIsSwissArrival();
  const brandName = isSwissArrival ? 'Swiss Arrival' : 'Move to Switzerland';
  const brandInitial = isSwissArrival ? 'S' : 'M';
  const languageOptions = isSwissArrival ? swissArrivalLocales : locales;
  const languageSet = new Set<Locale>(languageOptions as readonly Locale[]);
  const languageGroups = [
    { key: 'core', codes: ['en', 'de', 'fr'] as Locale[] },
    { key: 'europe', codes: ['da', 'it', 'pt', 'no', 'ro', 'es', 'nl'] as Locale[] },
    { key: 'global', codes: ['ar', 'fa', 'tr', 'ru', 'hi', 'zh', 'he', 'ko'] as Locale[] },
  ]
    .map((group) => ({
      ...group,
      codes: group.codes.filter((code) => languageSet.has(code)),
    }))
    .filter((group) => group.codes.length > 0);
  const navigationItems = isSwissArrival
    ? [
        { href: '/swiss-arrival' as const, label: swissNavT('guide') },
        { href: '/contact' as const, label: swissNavT('contact') },
      ]
    : [
        { href: '/' as const, label: t('nav.home') },
        { href: '/services' as const, label: t('nav.services') },
        { href: '/why-switzerland' as const, label: t('nav.whySwitzerland') },
        { href: '/cantons' as const, label: t('nav.cantons') },
        { href: '/case-studies' as const, label: t('nav.caseStudies') },
        { href: '/insights' as const, label: t('nav.insights') },
        { href: '/about' as const, label: t('nav.about') },
        { href: '/contact' as const, label: t('nav.contact') },
      ];

  return (
    <footer className="bg-navy-dark text-text-light/65">
      {/* Gold divider */}
      <div className="gold-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-7 h-7 rounded-full border border-gold/40 flex items-center justify-center">
                <span className="text-gold font-serif text-xs font-bold">{brandInitial}</span>
              </div>
              <h3 className="text-gold font-serif text-xl font-semibold tracking-wide">
                {brandName}
              </h3>
            </div>
            <p className="text-sm leading-relaxed text-text-light/80">
              {isSwissArrival ? swissFooterT('tagline') : t('footer.tagline')}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-3 text-xs font-medium uppercase tracking-label text-text-light/65 sm:mb-4">
              {t('footer.navigation')}
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-1 lg:gap-y-1">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-text-light/80 transition-colors duration-200 hover:text-gold lg:min-h-0 lg:py-1.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-3 text-xs font-medium uppercase tracking-label text-text-light/65 sm:mb-4">
              {t('footer.legal')}
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-1 lg:gap-y-1">
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-11 items-center text-sm text-text-light/80 transition-colors duration-200 hover:text-gold lg:min-h-0 lg:py-1.5"
                >
                  {t('nav.privacy')}
                </Link>
              </li>
              <li>
                <Link
                  href="/imprint"
                  className="inline-flex min-h-11 items-center text-sm text-text-light/80 transition-colors duration-200 hover:text-gold lg:min-h-0 lg:py-1.5"
                >
                  {t('nav.imprint')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h4 className="mb-3 text-xs font-medium uppercase tracking-label text-text-light/65 sm:mb-4">
              {t('footer.languages')}
            </h4>
            <div className="space-y-4">
              {languageGroups.map((group) => (
                <div key={group.key}>
                  <p className="mb-2 text-xs font-medium leading-snug text-text-light/65">
                    {t(`footer.languageGroups.${group.key}`)}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.codes.map((code) => (
                      <Link
                        key={code}
                        href={isEnglishResource(pathname) && code !== 'en' ? '/' : pathname}
                        locale={code}
                        className={`inline-flex min-h-11 max-w-full items-center rounded-full border px-3 py-1.5 text-xs leading-snug transition-all duration-200 ${
                          locale === code
                            ? 'border-gold text-gold bg-gold/5'
                            : 'border-text-light/20 text-text-light/80 hover:border-gold/40 hover:text-gold'
                        }`}
                      >
                        <span className="min-w-0 truncate">{localeNames[code]}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {!isSwissArrival && (
          <>
            {/* Trust strip */}
            <div className="mt-12 mb-8 text-center sm:mt-16 sm:mb-12">
              <p className="text-xs leading-loose text-text-light/80 tracking-label uppercase">
                {t('footer.trustSwissEntity')}
                <span className="inline-block mx-3 w-1 h-1 rounded-full bg-gold/40 align-middle" />
                {t('about.offices.zurich')}
                <span className="inline-block mx-3 w-1 h-1 rounded-full bg-gold/40 align-middle" />
                {t('about.offices.zug')}
                <span className="inline-block mx-3 w-1 h-1 rounded-full bg-gold/40 align-middle" />
                {t('about.offices.schwyz')}
              </p>
            </div>

            {/* Regulatory disclaimer */}
            <div className="border-t border-text-light/10 pt-8 mb-8">
              <p className="text-xs leading-relaxed text-text-light/80 max-w-4xl mx-auto text-center">
                {t('footer.disclaimer')}
              </p>
            </div>
          </>
        )}

        {/* Bottom bar */}
        {!isSwissArrival && <div className="mb-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          <NextLink href="/en/relocation-checklist" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{t('growth.checklist')}</NextLink>
          <CookieSettingsButton label={t('growth.cookieSettings')} />
        </div>}
        <div className="border-t border-text-light/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:gap-4">
          <p className="text-xs text-text-light/65">
            &copy; {new Date().getFullYear()} {brandName}. {isSwissArrival ? swissFooterT('rights') : t('footer.rights')}
          </p>
          <p className="text-xs text-text-light/65">{isSwissArrival ? swissFooterT('company') : t('footer.company')}</p>
        </div>
      </div>
    </footer>
  );
}
