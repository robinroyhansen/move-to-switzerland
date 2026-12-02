import { setRequestLocale } from 'next-intl/server';
import { withPageSeo } from '@/lib/seo';
import { getTranslations } from 'next-intl/server';
import { FAQSchema } from '@/components/StructuredData';
import { ConsultationCta } from '@/components/ConsultationCta';
import { getConversionCopy, getRelocationPaths } from '@/lib/conversion-copy';
import { HomeContent } from './HomeContent';
import { getAdvisoryCopy } from '@/lib/advisory';
import { SourceNotes } from '@/components/SourceNotes';
import { PlanningLinks } from '@/components/PlanningLinks';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return withPageSeo({ title: t('title'), description: t('description') }, locale);
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const copy = getConversionCopy(locale);
  const relocationPaths = getRelocationPaths(locale);
  const faqItems = t.raw('faq.items') as Array<{ question: string; answer: string }>;
  const advisory = await getAdvisoryCopy(locale);

  return (
    <>
      <FAQSchema faqs={faqItems} />
      <HomeContent
        homeCopy={copy.home}
        ctaCopy={copy.cta}
        quizCopy={copy.quiz}
        relocationPaths={relocationPaths}
      />
      <section className="bg-cream" style={{ paddingBlock: 'clamp(2.5rem, 6vw, 5rem)' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[0.75fr_1.25fr]">
            <h2 className="luxury-heading font-serif text-3xl font-semibold text-navy sm:text-4xl">{advisory.labels[7]}</h2>
            <div>
              {faqItems.map(({ question, answer }) => (
                <details key={question} className="border-b border-navy/10 first:border-t">
                  <summary className="py-4 text-base font-medium leading-relaxed text-navy">{question}</summary>
                  <p className="max-w-[72ch] pb-5 text-base leading-relaxed text-charcoal/80">{answer}</p>
                </details>
              ))}
            </div>
          </div>
          {/* References sit side by side so they inform without lengthening the page. */}
          <div className="grid gap-x-16 lg:grid-cols-[0.75fr_1.25fr]">
            <SourceNotes copy={advisory} locale={locale} sources={['tax', 'tax2026', 'taxComparison', 'eu', 'work', 'property', 'aml']} />
            <PlanningLinks locale={locale} guides={['swiss-lump-sum-taxation-guide', 'swiss-residency-permits-guide']} />
          </div>
        </div>
      </section>
      <ConsultationCta />
    </>
  );
}
