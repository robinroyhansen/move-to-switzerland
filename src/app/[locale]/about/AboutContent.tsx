import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ScrollReveal } from '@/components/ScrollReveal';
import { author } from '@/lib/author';

export default function AboutPage() {
  const t = useTranslations();
  const founderImages = {
    adrian: '/images/founders/adrian-burgi.jpg',
    robin: author.image,
  } as const;

  const getFounderBioParagraphs = (founder: 'adrian' | 'robin') => {
    try {
      const raw = t.raw(`founders.${founder}.bioParagraphs`);
      if (Array.isArray(raw) && raw.every((paragraph) => typeof paragraph === 'string')) {
        return raw;
      }
    } catch {
      // Older locale files only have the compact bio field.
    }

    return [t(`founders.${founder}.bio`)];
  };

  return (
    <>
      {/* Header */}
      <section className="pt-36 pb-20 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="gold-line-center" />
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-semibold mb-5 luxury-heading">
            {t('about.pageTitle')}
          </h1>
          <p className="text-text-light/80 text-lg font-light">
            {t('about.pageSubtitle')}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 sm:py-28 bg-cream">
        <div className="max-w-3xl mx-auto px-4">
          <ScrollReveal>
            <div className="gold-line" />
            <h2 className="font-serif text-2xl sm:text-3xl text-navy font-semibold mb-10">
              {t('about.story.title')}
            </h2>
          </ScrollReveal>
          <div className="space-y-6 text-base leading-relaxed text-charcoal/80">
            <p className="font-serif text-2xl leading-snug text-navy sm:text-3xl">{t('growth.experience')}</p>
            <ScrollReveal delay={100}>
              <p>{t('about.story.p1')}</p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p>{t('about.story.p2')}</p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p>{t('about.story.p3')}</p>
            </ScrollReveal>
          </div>
          <div className="mt-10 border-t border-navy/10 pt-6">
            <p className="text-base leading-relaxed text-charcoal/80">{t('growth.consultations')}</p>
            <h3 className="mt-6 text-sm font-semibold text-navy">{t('growth.companyAddress')}</h3>
            <address className="mt-2 text-sm not-italic leading-7 text-charcoal/80">WorkWorkWork AG<br />Fänn West 10<br />6403 Küssnacht am Rigi<br />{t('about.offices.country')}</address>
          </div>
        </div>
      </section>

      {/* Gold divider */}
      <div className="gold-divider" />

      {/* Values */}
      <section className="py-24 sm:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-8 md:mb-16 md:text-center">
              <div className="gold-line md:hidden" />
              <div className="gold-line-center hidden md:block" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-navy font-semibold luxury-heading">
                {t('about.values.title')}
              </h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8">
            {(['independence', 'confidentiality', 'depth'] as const).map((value, i) => (
              <ScrollReveal key={value} delay={i * 120}>
                <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 border-t border-navy/10 py-6 text-start md:block md:border-0 md:p-8 md:text-center lg:p-10">
                  <div className="row-span-2 flex h-12 w-12 items-center justify-center rounded-full bg-navy/[0.04] md:mx-auto md:mb-7 md:h-16 md:w-16">
                    {value === 'independence' && (
                      <svg className="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                      </svg>
                    )}
                    {value === 'confidentiality' && (
                      <svg className="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    )}
                    {value === 'depth' && (
                      <svg className="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="mb-2 font-serif text-xl font-semibold text-navy md:mb-3 md:text-lg">
                    {t(`about.values.${value}.title`)}
                  </h3>
                  <p className="text-sm text-charcoal/80 leading-relaxed">
                    {t(`about.values.${value}.description`)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-24 sm:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-16">
              <div className="gold-line-center" />
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-navy font-semibold luxury-heading">
                {t('founders.title')}
              </h2>
              <p className="mt-5 text-sm font-light leading-relaxed text-charcoal/80 sm:text-base">
                {t('founders.subtitle')}
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
            {(['adrian', 'robin'] as const).map((founder, i) => (
              <ScrollReveal key={founder} delay={i * 150}>
                <div id={founder === 'robin' ? author.anchor : undefined} className="h-full scroll-mt-28 rounded-lg border border-navy/10 bg-white p-6 shadow-sm sm:p-10 lg:p-12">
                  <div className="relative mb-6 h-28 w-28 overflow-hidden rounded-full border border-gold/20 bg-navy/[0.06] shadow-sm sm:mb-7 sm:h-32 sm:w-32">
                    <Image
                      src={founderImages[founder]}
                      alt={t(`founders.${founder}.name`)}
                      fill
                      sizes="128px"
                      className={founder === 'adrian' ? 'object-cover object-top' : 'object-cover object-center'}
                    />
                  </div>
                  <h3 className="font-serif text-xl text-navy font-semibold mb-1">
                    {t(`founders.${founder}.name`)}
                  </h3>
                  <p className="text-xs text-gold uppercase tracking-label mb-5">
                    {t(`founders.${founder}.role`)}
                  </p>
                  <div className="max-w-[65ch] space-y-4 text-[0.9375rem] leading-7 text-charcoal/80">
                    {getFounderBioParagraphs(founder).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-24 sm:py-28 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal>
            <div className="gold-line-center" />
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-semibold mb-8 sm:mb-16 luxury-heading">
              {t('about.offices.title')}
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-8">
            {(['zurich', 'zug', 'schwyz'] as const).map((office, i) => (
              <ScrollReveal key={office} delay={i * 120}>
                <div className="h-full rounded-lg border border-gold/20 px-2 py-5 sm:p-10">
                  <div className="mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-gold/10 sm:mb-5 sm:h-12 sm:w-12">
                    <svg className="h-4 w-4 text-gold sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-lg text-gold font-semibold">
                    {t(`about.offices.${office}`)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-snug text-text-light/65 tracking-label uppercase [overflow-wrap:anywhere]">
                    {t('about.offices.country')}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
