import { getLocale } from 'next-intl/server';
import { ScrollReveal } from './ScrollReveal';
import Image from 'next/image';
import { ConversionLink } from '@/components/ConversionLink';
import { getConversionCopy } from '@/lib/conversion-copy';
import { localeNames, swissArrivalLocales } from '@/i18n/config';

interface ConsultationCtaProps {
  variant?: 'navy' | 'cream';
}

export async function ConsultationCta({ variant = 'navy' }: ConsultationCtaProps) {
  const locale = await getLocale();
  const copy = getConversionCopy(locale);
  const guideLocale = swissArrivalLocales.find((code) => code === locale) ?? 'en';
  const guideLabel = guideLocale === locale ? copy.cta.guide : `${copy.cta.guide} (${localeNames.en})`;

  if (variant === 'cream') {
    return (
      <section className="py-24 sm:py-32 bg-cream">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto px-4 text-center">
            <div className="gold-line-center" />
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy font-semibold mb-6 luxury-heading">
              {copy.cta.creamTitle}
            </h2>
            <p className="mx-auto mb-10 max-w-[52ch] text-base leading-relaxed text-charcoal/75 sm:text-lg">
              {copy.cta.creamText}
            </p>
            <div className="mx-auto flex max-w-sm flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row">
              <ConversionLink
                href="/contact"
                eventName="cta_consultation_click"
                eventParams={{ variant }}
                className="inline-flex min-h-13 w-full items-center justify-center rounded-full bg-gold px-8 py-4 text-center text-sm font-semibold uppercase leading-snug tracking-[0.14em] text-navy transition-colors duration-300 hover:bg-gold-light sm:w-auto"
              >
                {copy.cta.privateAssessment}
              </ConversionLink>
              <ConversionLink
                href="/swiss-arrival"
                locale={guideLocale}
                eventName="cta_guide_click"
                eventParams={{ variant }}
                className="inline-flex min-h-13 w-full items-center justify-center rounded-full border border-navy/25 px-8 py-4 text-center text-sm font-semibold uppercase leading-snug tracking-[0.14em] text-navy transition-colors duration-300 hover:border-gold-dark hover:text-gold sm:w-auto"
              >
                {guideLabel}
              </ConversionLink>
            </div>
          </div>
        </ScrollReveal>
      </section>
    );
  }

  return (
    <section className="py-24 sm:py-32 bg-navy relative overflow-hidden">
      <Image
        src="/images/cta-swiss-landscape.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={65}
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy/80 to-navy/90" />
      <ScrollReveal>
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <div className="gold-line-center" />
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-semibold mb-6 luxury-heading">
            {copy.cta.navyTitle}
          </h2>
          <p className="mx-auto mb-10 max-w-[52ch] text-base leading-relaxed text-text-light/85 sm:text-lg">
            {copy.cta.navyText}
          </p>
          <div className="mx-auto flex max-w-sm flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row">
            <ConversionLink
              href="/contact"
              eventName="cta_consultation_click"
              eventParams={{ variant }}
              className="inline-flex min-h-13 w-full items-center justify-center rounded-full bg-gold px-8 py-4 text-center text-sm font-semibold uppercase leading-snug tracking-[0.14em] text-navy transition-colors duration-300 hover:bg-gold-light sm:w-auto"
            >
              {copy.cta.privateAssessment}
            </ConversionLink>
            <ConversionLink
              href="/swiss-arrival"
              locale={guideLocale}
              eventName="cta_guide_click"
              eventParams={{ variant }}
              className="inline-flex min-h-13 w-full items-center justify-center rounded-full border border-text-light/35 px-8 py-4 text-center text-sm font-semibold uppercase leading-snug tracking-[0.14em] text-text-light transition-colors duration-300 hover:border-gold hover:text-gold sm:w-auto"
            >
              {guideLabel}
            </ConversionLink>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
