import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { ScrollReveal } from '@/components/ScrollReveal';
import { AnimatedStat } from '@/components/AnimatedStat';

interface SectionProps {
  sectionKey: string;
  bg: 'navy' | 'cream';
  t: ReturnType<typeof useTranslations>;
}

function EditorialSection({ sectionKey, bg, t }: SectionProps) {
  const isNavy = bg === 'navy';

  return (
    <section className={`py-24 sm:py-32 ${isNavy ? 'bg-navy' : 'bg-cream'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title block */}
        <ScrollReveal>
          <div className="mb-10 text-center sm:mb-20">
            <div className="gold-line-center" />
            <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 luxury-heading ${isNavy ? 'text-white' : 'text-navy'}`}>
              {t(`whySwitzerlandPage.${sectionKey}.title`)}
            </h2>
            <p className={`max-w-xl mx-auto text-lg font-light ${isNavy ? 'text-text-light/50' : 'text-charcoal/50'}`}>
              {t(`whySwitzerlandPage.${sectionKey}.subtitle`)}
            </p>
          </div>
        </ScrollReveal>

        {/* Stats row */}
        <div className={`mx-auto mb-10 grid max-w-3xl grid-cols-1 border-b sm:mb-20 sm:max-w-none sm:grid-cols-3 sm:gap-16 sm:border-0 ${isNavy ? 'border-text-light/15' : 'border-navy/10'}`}>
          {[1, 2, 3].map((n) => (
            <ScrollReveal key={n} delay={n * 120}>
              <div className={`grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-baseline gap-x-5 border-t py-4 text-start sm:block sm:border-0 sm:py-0 sm:text-center ${isNavy ? 'border-text-light/15' : 'border-navy/10'}`}>
                <div className="font-serif text-2xl font-bold leading-tight text-gold luxury-heading sm:mb-1 sm:text-4xl sm:tracking-wide md:text-5xl">
                  {t(`whySwitzerlandPage.${sectionKey}.stat${n}`)}
                </div>
                <div className="stat-underline visible hidden sm:block" />
                <p className={`text-sm leading-relaxed sm:mx-auto sm:mt-3 sm:max-w-[220px] ${isNavy ? 'text-text-light/40' : 'text-charcoal/50'}`}>
                  {t(`whySwitzerlandPage.${sectionKey}.stat${n}Label`)}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Editorial paragraphs */}
        <ScrollReveal>
          <div className="max-w-3xl mx-auto space-y-6">
            <p className={`text-base sm:text-lg leading-relaxed ${isNavy ? 'text-text-light/60' : 'text-charcoal/60'}`}>
              {t(`whySwitzerlandPage.${sectionKey}.p1`)}
            </p>
            <p className={`text-base sm:text-lg leading-relaxed ${isNavy ? 'text-text-light/60' : 'text-charcoal/60'}`}>
              {t(`whySwitzerlandPage.${sectionKey}.p2`)}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export function WhySwitzerlandContent() {
  const t = useTranslations();

  const sections: { key: string; bg: 'navy' | 'cream' }[] = [
    { key: 'neutrality', bg: 'cream' },
    { key: 'banking', bg: 'navy' },
    { key: 'education', bg: 'cream' },
    { key: 'healthcare', bg: 'navy' },
    { key: 'tax', bg: 'cream' },
    { key: 'qualityOfLife', bg: 'navy' },
    { key: 'business', bg: 'cream' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[34rem] items-center justify-center overflow-hidden bg-navy sm:min-h-[70vh]">
        <Image
          src="/images/hero-swiss-alps.jpg"
          alt="Swiss Alps"
          fill
          sizes="100vw"
          className="object-cover"
          priority
          quality={65}
        />
        <div className="hero-scrim-even absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 pb-12 pt-28 text-center">
          <ScrollReveal>
            <div className="mb-7 inline-block rounded-full border border-gold/40 px-5 py-2">
              <span className="text-gold text-xs font-medium leading-snug sm:tracking-[0.16em] sm:uppercase">
                {t('whySwitzerlandPage.hero.badge')}
              </span>
            </div>
            <h1 className="font-serif text-[2.75rem] sm:text-5xl md:text-6xl lg:text-7xl text-white font-semibold leading-[1.08] mb-6 luxury-heading">
              {t('whySwitzerlandPage.hero.title')}
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-text-light/90 sm:text-xl">
              {t('whySwitzerlandPage.hero.subtitle')}
            </p>
          </ScrollReveal>
        </div>

      </section>

      {/* Trust strip */}
      <section className="bg-navy-dark py-5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs font-medium leading-relaxed text-text-light/75 sm:tracking-[0.16em] sm:uppercase">
            {(t.raw('whySwitzerlandPage.trustStrip') as string[]).map((item, index) => (
              <span key={item}>
                {index > 0 && <span className="mx-3 inline-block h-1 w-1 rounded-full bg-gold/50 align-middle sm:mx-4" />}
                {item}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* Content sections — alternating navy/cream */}
      {sections.map((section) => (
        <div key={section.key}>
          <div className="gold-divider" />
          <EditorialSection sectionKey={section.key} bg={section.bg} t={t} />
        </div>
      ))}

    </>
  );
}
