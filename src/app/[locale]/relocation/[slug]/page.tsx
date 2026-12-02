import { setRequestLocale } from 'next-intl/server';
import { CountryPreparation, hasCountryPreparation } from '@/components/CountryPreparation';
import { withPageSeo } from '@/lib/seo';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { ConversionLink } from '@/components/ConversionLink';
import { ConsultationCta } from '@/components/ConsultationCta';
import { FAQSchema, ServiceSchema, getAreaCountries } from '@/components/StructuredData';
import { locales } from '@/i18n/config';
import { PlanningLinks } from '@/components/PlanningLinks';
import { AuthorByline, ArticleFooter } from '@/components/ArticleAuthor';
import { LinkedText } from '@/components/LinkedText';
import { RelatedArticles } from '@/components/RelatedArticles';
import { linkArticleTexts } from '@/lib/internal-links';
import { authorSchema } from '@/lib/author';
import {
  getConversionCopy,
  getRelocationPath,
  relocationPathSlugs,
  getRelocationPaths,
} from '@/lib/conversion-copy';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    for (const slug of relocationPathSlugs) {
      params.push({ locale, slug });
    }
  }

  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const path = getRelocationPath(locale, slug);

  if (!path) return {};

  return withPageSeo({
    title: path.title,
    description: path.metaDescription,
    alternates: {
      canonical: `https://move-to-switzerland.com/${locale}/relocation/${path.slug}`,
    },
    openGraph: {
      title: path.title,
      description: path.metaDescription,
      type: 'website',
      ...(locale === 'en' && hasCountryPreparation(slug) ? { modifiedTime: '2026-09-10' } : {}),
      locale,
    },
  }, locale, `/relocation/${slug}`);
}

export default async function RelocationPathPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const path = getRelocationPath(locale, slug);

  if (!path) notFound();

  const copy = getConversionCopy(locale);
  const areaCountries = getAreaCountries(locale);
  const related = getRelocationPaths(locale).filter((item) => item.slug !== path.slug).slice(0, 3);
  const faqItems = (path.faqs ?? [
    {
      question: path.urgentQuestions[0],
      answer: [copy.relocationPage.coordinateTitle, ...path.workstreams.slice(0, 2)].join(' '),
    },
    {
      question: copy.relocationPage.likelyCantons + ': ' + path.likelyCantons.join(', '),
      answer: [copy.relocationPage.startingPoint + ': ' + path.startingPoint, path.proofPoints[0]].join(' '),
    },
    {
      question: path.urgentQuestions[1] ?? copy.relocationPage.askSituation,
      answer: path.proofPoints.slice(1).join(' ') || path.description,
    },
  ]).filter((item) => item.question && item.answer);
  const linked = linkArticleTexts([...path.workstreams, ...faqItems.map((item) => item.answer)], locale, `/relocation/${path.slug}`);
  const linkedWorkstreams = linked.slice(0, path.workstreams.length);
  const linkedAnswers = linked.slice(path.workstreams.length);

  return (
    <>
      <FAQSchema faqs={faqItems} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `https://move-to-switzerland.com/${locale}/relocation/${path.slug}`,
            url: `https://move-to-switzerland.com/${locale}/relocation/${path.slug}`,
            name: path.title,
            description: path.metaDescription,
            inLanguage: locale,
            author: authorSchema(locale),
            publisher: { '@id': 'https://move-to-switzerland.com/#organization' },
          }),
        }}
      />
      <ServiceSchema
        name={path.title}
        description={path.metaDescription}
        url={'https://move-to-switzerland.com/' + locale + '/relocation/' + path.slug}
        areaServed={[{ name: areaCountries.switzerland, type: 'Country' }, ...path.likelyCantons.map((name) => ({ name }))]}
        audienceType={path.audience}
      />

      <section className="bg-navy pb-20 pt-36">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-10 flex items-center gap-2 text-xs text-text-light/65">
            <Link href="/" className="transition-colors hover:text-gold">
              {copy.relocationPage.home}
            </Link>
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-text-light/65">{path.title}</span>
          </nav>

          <p className="mb-5 text-xs font-medium uppercase tracking-label text-gold">
            {path.audience}
          </p>
          <h1 className="luxury-heading max-w-4xl font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {path.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-text-light/80">
            {path.description}
          </p>
          <div className="mt-6">
            <AuthorByline locale={locale} />
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ConversionLink
              href="/contact"
              eventName="relocation_page_consultation_click"
              eventParams={{ path: path.slug }}
              className="btn btn-primary"
            >
              {copy.cta.privateAssessment}
            </ConversionLink>
            <ConversionLink
              href="/#relocation-fit"
              eventName="relocation_page_quiz_click"
              eventParams={{ path: path.slug }}
              className="btn btn-outline text-text-light"
            >
              {copy.relocationPage.takeQuiz}
            </ConversionLink>
          </div>
        </div>
      </section>

      <section className="bg-navy-dark py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-3 px-4 text-xs uppercase tracking-label text-text-light/65 sm:px-6 lg:px-8">
          <span>{copy.relocationPage.startingPoint}: {path.startingPoint}</span>
          <span className="text-gold">/</span>
          <span>{copy.relocationPage.likelyCantons}: {path.likelyCantons.join(', ')}</span>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <div className="gold-line" />
            <h2 className="luxury-heading font-serif text-3xl font-semibold text-navy sm:text-4xl">
              {copy.relocationPage.questionsTitle}
            </h2>
            <p className="mt-5 text-base font-light leading-relaxed text-charcoal/80">
              {copy.relocationPage.questionsText}
            </p>
          </div>

          <div className="space-y-3">
            {path.urgentQuestions.map((question, index) => (
              <div key={question} className="flex gap-4 rounded-md border border-navy/10 bg-white p-5 shadow-sm">
                <span className="font-serif text-2xl text-gold">{String(index + 1).padStart(2, '0')}</span>
                <p className="text-sm font-light leading-relaxed text-charcoal/80">{question}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-label text-gold">
              {copy.relocationPage.workstreamSequence}
            </p>
            <h2 className="luxury-heading font-serif text-3xl font-semibold text-navy sm:text-4xl">
              {copy.relocationPage.coordinateTitle}
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {path.workstreams.map((workstream, index) => (
              <div key={workstream} className="rounded-lg border border-navy/10 bg-cream/70 p-6">
                <span className="text-xs font-medium uppercase tracking-label text-gold">
                  {copy.relocationPage.workstream} {String(index + 1).padStart(2, '0')}
                </span>
                <p className="mt-4 text-base font-medium leading-relaxed text-charcoal/80"><LinkedText segments={linkedWorkstreams[index]} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {locale === 'en' && <CountryPreparation slug={slug} />}
      <section className="bg-navy py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="mb-4 text-xs font-medium uppercase tracking-label text-gold">
              {copy.relocationPage.whyClientsUseUs}
            </p>
            <h2 className="luxury-heading font-serif text-3xl font-semibold text-white sm:text-4xl">
              {copy.relocationPage.valueTitle}
            </h2>
          </div>
          <div className="grid gap-3">
            {path.proofPoints.map((point) => (
              <div key={point} className="rounded-md border border-text-light/10 bg-text-light/[0.035] p-5">
                <p className="text-sm font-light leading-relaxed text-text-light/80">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <div className="gold-line" />
            <h2 className="luxury-heading font-serif text-3xl font-semibold text-navy sm:text-4xl">
              {copy.relocationPage.questionsTitle}
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-charcoal/80">
              {copy.relocationPage.questionsText}
            </p>
          </div>

          <div className="divide-y divide-navy/10 rounded-lg border border-navy/10 bg-cream/60">
            {faqItems.map((item, index) => (
              <div key={item.question + index} className="grid gap-3 p-6 md:grid-cols-[0.75fr_1.25fr]">
                <h3 className="font-serif text-xl font-semibold leading-snug text-navy">
                  {item.question}
                </h3>
                <p className="text-sm font-light leading-relaxed text-charcoal/80">
                  <LinkedText segments={linkedAnswers[index]} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="gold-line" />
              <h2 className="luxury-heading font-serif text-3xl font-semibold text-navy sm:text-4xl">
                {copy.relocationPage.compareRoute}
              </h2>
            </div>
            <ConversionLink
              href="/contact"
              eventName="relocation_page_bottom_contact_click"
              eventParams={{ path: path.slug }}
              className="btn btn-outline w-fit text-navy"
            >
              {copy.relocationPage.askSituation}
            </ConversionLink>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <ConversionLink
                key={item.slug}
                href={`/relocation/${item.slug}` as `/relocation/${string}`}
                eventName="relocation_related_path_click"
                eventParams={{ from: path.slug, to: item.slug }}
                className="block rounded-lg border border-navy/10 bg-white p-6 shadow-sm transition-colors hover:border-gold/40"
              >
                <p className="text-xs font-medium uppercase tracking-label text-gold">{item.audience}</p>
                <h3 className="mt-3 font-serif text-xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-charcoal/80">{item.description}</p>
              </ConversionLink>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCta />
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <ArticleFooter locale={locale} />
          <RelatedArticles locale={locale} path={`/relocation/${path.slug}`} />
        </div>
        <PlanningLinks locale={locale} guides={['swiss-residency-permits-guide', 'relocating-to-switzerland-timeline']} services={['residency', 'assetStructuring', 'lumpSum']} destinations />
      </section>
    </>
  );
}
