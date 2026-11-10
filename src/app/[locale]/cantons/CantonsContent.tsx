'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

const cantonKeys = ['zurich', 'zug', 'schwyz'] as const;
type CantonKey = (typeof cantonKeys)[number];

const cantonAccentColors: Record<CantonKey, string> = {
  zurich: 'border-gold',
  zug: 'border-gold',
  schwyz: 'border-gold',
};

const schoolLinks: Record<CantonKey, string[]> = {
  zurich: [
    'https://www.icsz.ch/',
    'https://www.zis.ch/',
    'https://www.swissinternationalschool.ch/en/our-schools/sis-zuerich-wollishofen/',
    'https://www.lyceum-alpinum.ch/',
  ],
  zug: [
    'https://www.iszl.ch/',
    'https://www.montana-zug.ch/en/',
    'https://www.swissinternationalschool.ch/en/our-schools/sis-rotkreuz-zug/',
  ],
  schwyz: [
    'https://www.iszl.ch/',
    'https://www.montana-zug.ch/en/',
    'https://www.stiftsschule-einsiedeln.ch/',
  ],
};

type SecondaryCanton = {
  name: string;
  tagline: string;
  corporate: string;
  personal: string;
  schoolAccess: string;
  bestFor: string;
};

function SectionHeader({ title, icon }: { title: string; icon: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <svg className="w-5 h-5 text-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
      </svg>
      <h3 className="text-xs font-medium leading-snug text-gold sm:tracking-[0.12em] sm:uppercase">{title}</h3>
      <div className="h-px flex-1 bg-gold/10" />
    </div>
  );
}

export function CantonsContent() {
  const t = useTranslations();
  const [activeFilter, setActiveFilter] = useState<'all' | CantonKey>('all');

  const visibleCantons = activeFilter === 'all' ? cantonKeys : [activeFilter];
  const secondaryCantons = t.raw('cantonsPage.otherTaxEfficient.items') as SecondaryCanton[];
  const comparisonRows = [
    {
      label: t('cantonsPage.metricLabels.corporate'),
      values: cantonKeys.map((canton) => t(`cantonsPage.${canton}.tax.corporate`)),
    },
    {
      label: t('cantonsPage.metricLabels.personalIncome'),
      values: cantonKeys.map((canton) => t(`cantonsPage.${canton}.tax.personal`)),
    },
    {
      label: t('cantonsPage.sections.bestFor'),
      values: cantonKeys.map((canton) => t(`cantonsPage.${canton}.bestFor.profile`)),
    },
    {
      label: t('cantonsPage.sections.schools'),
      values: cantonKeys.map((canton) => (t.raw(`cantonsPage.${canton}.schools.list`) as string[])[0]),
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pb-16 pt-32 sm:pb-20 sm:pt-36">
        <Image
          src="/images/hero-swiss-alps.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={65}
          priority
          className="object-cover"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="relative mx-auto max-w-5xl px-4 text-start sm:px-6 lg:px-8">
          <div className="gold-line" />
          <h1 className="mb-5 font-serif text-4xl font-semibold text-white luxury-heading sm:text-5xl lg:text-6xl">
            {t('cantonsPage.hero.title')}
          </h1>
          <p className="max-w-2xl text-lg font-light leading-relaxed text-text-light/70">
            {t('cantonsPage.hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Filter pills */}
      <section className="sticky top-[72px] z-20 border-b border-navy/5 bg-cream/95 py-4 backdrop-blur sm:top-[88px]">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 sm:flex-wrap sm:justify-center">
          {(['all', ...cantonKeys] as const).map((key) => (
            <button
              key={key}
              onClick={() => setActiveFilter(key)}
              aria-pressed={activeFilter === key}
              className={`min-h-11 shrink-0 rounded-full px-5 py-2.5 text-sm font-medium leading-snug transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                activeFilter === key
                  ? 'bg-gold text-navy shadow-md shadow-gold/20'
                  : 'bg-white text-charcoal/60 border border-navy/8 hover:border-gold/40 hover:text-gold'
              }`}
            >
              {key === 'all' ? t('cantonsPage.filter.all') : t(`cantonsPage.filter.${key}`)}
            </button>
          ))}
        </div>
      </section>

      {/* Decision matrix */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-8 max-w-3xl">
              <div className="gold-line" />
              <h2 className="font-serif text-3xl font-semibold leading-tight text-navy luxury-heading sm:text-4xl">
                {t('cantonsPage.sections.bestFor')}
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-charcoal/65 sm:text-base">
                {t('cantonsPage.hero.subtitle')}
              </p>
            </div>
          </ScrollReveal>

          <div className="overflow-hidden rounded-lg border border-navy/[0.07] bg-cream/55">
            <div className="hidden lg:grid lg:grid-cols-[190px_repeat(3,minmax(0,1fr))]">
              <div className="bg-navy p-5 text-sm font-medium text-text-light/75">{t('cantonsPage.hero.title')}</div>
              {cantonKeys.map((canton) => (
                <div key={canton} className="bg-navy p-5">
                  <h3 className="font-serif text-2xl font-semibold text-gold">{t(`cantonsPage.${canton}.name`)}</h3>
                  <p className="mt-1 text-sm text-text-light/65">{t(`cantonsPage.${canton}.tagline`)}</p>
                </div>
              ))}
              {comparisonRows.map((row) => (
                <div key={row.label} className="contents">
                  <div className="border-t border-navy/8 bg-white p-5 text-sm font-semibold leading-snug text-navy">
                    {row.label}
                  </div>
                  {row.values.map((value, index) => (
                    <div key={cantonKeys[index]} className="border-s border-t border-navy/8 bg-white p-5 text-sm font-light leading-relaxed text-charcoal/68">
                      {value}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="grid gap-px bg-navy/8 lg:hidden">
              {cantonKeys.map((canton) => (
                <article key={canton} className="bg-white p-5">
                  <h3 className="font-serif text-2xl font-semibold text-navy">{t(`cantonsPage.${canton}.name`)}</h3>
                  <p className="mt-1 text-sm text-charcoal/65">{t(`cantonsPage.${canton}.tagline`)}</p>
                  <dl className="mt-5 space-y-3">
                    {comparisonRows.map((row) => (
                      <div key={row.label} className="rounded-md bg-cream/70 p-3">
                        <dt className="text-xs font-medium leading-snug text-gold">{row.label}</dt>
                        <dd className="mt-1 text-sm font-light leading-relaxed text-charcoal/70">
                          {row.values[cantonKeys.indexOf(canton)]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Canton cards */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid gap-8 ${
            visibleCantons.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-3'
          }`}>
            {visibleCantons.map((canton, i) => (
              <ScrollReveal key={canton} delay={i * 100}>
                <div className={`bg-white rounded-lg border-t-[3px] ${cantonAccentColors[canton]} shadow-sm overflow-hidden`}>
                  {/* Canton header */}
                  <div className="p-8 bg-navy text-center">
                    <h2 className="font-serif text-2xl sm:text-3xl text-gold font-semibold mb-1.5 luxury-heading">
                      {t(`cantonsPage.${canton}.name`)}
                    </h2>
                    <p className="text-text-light/40 text-sm font-light">
                      {t(`cantonsPage.${canton}.tagline`)}
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 space-y-8">
                    {/* Tax Rates */}
                    <div>
                      <SectionHeader
                        title={t('cantonsPage.sections.taxRates')}
                        icon="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"
                      />
                      <div className="space-y-3">
                        <div className="bg-cream/60 rounded-md p-3">
                          <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-1">{t('cantonsPage.metricLabels.corporate')}</p>
                          <p className="text-sm text-navy font-medium">{t(`cantonsPage.${canton}.tax.corporate`)}</p>
                        </div>
                        <div className="bg-cream/60 rounded-md p-3">
                          <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-1">{t('cantonsPage.metricLabels.personalIncome')}</p>
                          <p className="text-sm text-navy font-medium">{t(`cantonsPage.${canton}.tax.personal`)}</p>
                        </div>
                        <div className="bg-cream/60 rounded-md p-3">
                          <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-1">{t('cantonsPage.metricLabels.lumpSum')}</p>
                          <p className="text-sm text-navy font-medium">{t(`cantonsPage.${canton}.tax.lumpSum`)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Lifestyle */}
                    <div>
                      <SectionHeader
                        title={t('cantonsPage.sections.lifestyle')}
                        icon="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                      />
                      <div className="space-y-2.5">
                        {(['character', 'international', 'culture', 'transport'] as const).map((key) => (
                          <p key={key} className="text-sm text-charcoal/60 leading-relaxed flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-gold mt-2 flex-shrink-0" />
                            {t(`cantonsPage.${canton}.lifestyle.${key}`)}
                          </p>
                        ))}
                      </div>
                    </div>

                    {/* Schools */}
                    <div>
                      <SectionHeader
                        title={t('cantonsPage.sections.schools')}
                        icon="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                      />
                      <ul className="space-y-2">
                        {(t.raw(`cantonsPage.${canton}.schools.list`) as string[]).filter((_, index) => canton !== 'zurich' || index < 3).map((school: string, index) => (
                          <li key={school} className="text-sm text-charcoal/60 flex items-start gap-2">
                            <span className="w-1 h-1 rounded-full bg-gold mt-2 flex-shrink-0" />
                            <a
                              href={schoolLinks[canton][index]}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group inline-flex min-h-11 items-center gap-1.5 leading-relaxed underline decoration-navy/15 underline-offset-4 transition-colors hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                            >
                              <span>{school}</span>
                              <svg
                                className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-charcoal/30 transition-colors group-hover:text-gold"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.8}
                                aria-hidden="true"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H18m0 0v4.5M18 6l-7.5 7.5M6 6h4.5M6 6v12h12v-4.5" />
                              </svg>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Banking */}
                    <div>
                      <SectionHeader
                        title={t('cantonsPage.sections.banking')}
                        icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                      <p className="text-sm text-charcoal/60 leading-relaxed">
                        {t(`cantonsPage.${canton}.bankingInfo`)}
                      </p>
                    </div>

                    {/* Real Estate */}
                    <div>
                      <SectionHeader
                        title={t('cantonsPage.sections.realEstate')}
                        icon="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                      <div className="space-y-3">
                        <div className="bg-cream/60 rounded-md p-3">
                          <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-1">{t('cantonsPage.metricLabels.priceRange')}</p>
                          <p className="text-sm text-navy font-medium">{t(`cantonsPage.${canton}.realEstate.range`)}</p>
                        </div>
                        <div className="bg-cream/60 rounded-md p-3">
                          <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-1">{t('cantonsPage.metricLabels.lexKoller')}</p>
                          <p className="text-sm text-charcoal/60">{t(`cantonsPage.${canton}.realEstate.lexKoller`)}</p>
                        </div>
                      </div>
                    </div>

                    {/* Best For */}
                    <div className="bg-gold/5 rounded-lg p-5 border border-gold/15">
                      <SectionHeader
                        title={t('cantonsPage.sections.bestFor')}
                        icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                      <p className="text-sm text-navy font-medium mb-2 leading-relaxed">
                        {t(`cantonsPage.${canton}.bestFor.profile`)}
                      </p>
                      <p className="text-xs text-gold font-medium tracking-wider uppercase">
                        {t(`cantonsPage.${canton}.bestFor.ideal`)}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream pb-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="border-t border-navy/8 pt-14 sm:pt-16">
              <div className="max-w-3xl">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
                  {t('cantonsPage.otherTaxEfficient.eyebrow')}
                </p>
                <h2 className="font-serif text-3xl font-semibold text-navy sm:text-4xl luxury-heading">
                  {t('cantonsPage.otherTaxEfficient.title')}
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-charcoal/60 sm:text-base">
                  {t('cantonsPage.otherTaxEfficient.subtitle')}
                </p>
              </div>

              <div className="mt-9 grid gap-5 md:grid-cols-3">
                {secondaryCantons.map((canton) => (
                  <article key={canton.name} className="rounded-lg border border-navy/8 bg-white p-6 shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                      {t('cantonsPage.otherTaxEfficient.taxEfficient')}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-navy">{canton.name}</h3>
                    <p className="mt-2 text-sm font-light leading-relaxed text-charcoal/58">
                      {canton.tagline}
                    </p>

                    <dl className="mt-5 space-y-3">
                      {[
                        [t('cantonsPage.otherTaxEfficient.labels.corporate'), canton.corporate],
                        [t('cantonsPage.otherTaxEfficient.labels.personal'), canton.personal],
                        [t('cantonsPage.otherTaxEfficient.labels.schoolAccess'), canton.schoolAccess],
                      ].map(([label, value]) => (
                        <div key={label} className="rounded-md bg-cream/60 p-3">
                          <dt className="text-[11px] font-medium uppercase tracking-[0.14em] text-charcoal/38">
                            {label}
                          </dt>
                          <dd className="mt-1 text-sm font-medium leading-relaxed text-charcoal/68">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-5 rounded-md border border-gold/14 bg-gold/5 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                        {t('cantonsPage.otherTaxEfficient.labels.bestFor')}
                      </p>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-navy">
                        {canton.bestFor}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </>
  );
}
