import { setRequestLocale } from 'next-intl/server';
import { LocalKnowledge, localKnowledgeSlugs } from '@/components/LocalKnowledge';
import { withPageSeo } from '@/lib/seo';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { ConsultationCta } from '@/components/ConsultationCta';
import { ScrollReveal } from '@/components/ScrollReveal';
import { insightSlugs, insights, type InsightSlug } from '@/content/insights';
import { locales } from '@/i18n/config';
import { serviceSlugToKey } from '@/lib/services';
import { getAdvisoryCopy, getInsightSources, getInsightRevisionDate, officialSources, type AdvisoryCopy } from '@/lib/advisory';
import { SourceNotes } from '@/components/SourceNotes';
import { PlanningLinks } from '@/components/PlanningLinks';
import { getGrowthCopy, type GrowthCopy } from '@/lib/growth-copy';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];
  for (const locale of locales) {
    for (const slug of insightSlugs) {
      params.push({ locale, slug });
    }
  }
  return params;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!insightSlugs.includes(slug as InsightSlug)) return {};

  const t = await getTranslations({ locale, namespace: 'insights' });
  const title = t(`articles.${slug}.title`);
  const description = t(`articles.${slug}.metaDescription`);

  const meta = insights[slug as InsightSlug];
  return withPageSeo({
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      locale,
      publishedTime: meta?.date,
      modifiedTime: getInsightRevisionDate(locale),
      authors: [t('author')],
      images: meta ? [{ url: meta.image, width: 1200, height: 675 }] : undefined,
    },
  }, locale, `/insights/${slug}`);
}

export default function InsightArticlePage({
  params: paramsPromise,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  return <ArticleContent paramsPromise={paramsPromise} />;
}

async function ArticleContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await paramsPromise;
  setRequestLocale(locale);
  if (!insightSlugs.includes(slug as InsightSlug)) notFound();

  const copy = await getAdvisoryCopy(locale);
  const growth = await getGrowthCopy(locale);
  return <ArticleInner locale={locale} slug={slug as InsightSlug} copy={copy} growth={growth} />;
}

function ArticleInner({ locale, slug, copy, growth }: { locale: string; slug: InsightSlug; copy: AdvisoryCopy; growth: GrowthCopy }) {
  const t = useTranslations('insights');
  const servicesT = useTranslations('services');
  const meta = insights[slug];
  const sources = getInsightSources(slug);
  const currentIndex = insightSlugs.indexOf(slug);
  const prevSlug = currentIndex > 0 ? insightSlugs[currentIndex - 1] : null;
  const nextSlug = currentIndex < insightSlugs.length - 1 ? insightSlugs[currentIndex + 1] : null;

  // Get sections from translations using raw access to avoid missing key errors
  const articleData = t.raw(`articles.${slug}`) as Record<string, unknown>;
  const sectionCount = parseInt(String(articleData.sectionCount), 10);
  const rawSections = articleData.sections as Record<string, Record<string, string>>;
  const sections: Array<{ heading?: string; level?: number; content: string }> = [];
  for (let i = 0; i < sectionCount; i++) {
    const rawSection = rawSections[String(i)];
    const section: { heading?: string; level?: number; content: string } = {
      content: rawSection?.content || '',
    };
    if (rawSection?.heading) {
      section.heading = rawSection.heading;
      section.level = parseInt(rawSection.level || '2', 10);
    }
    sections.push(section);
  }

  // Related services
  const relatedServices = meta.relatedServices;

  return (
    <>
      {/* Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: t(`articles.${slug}.title`),
            description: t(`articles.${slug}.metaDescription`),
            image: `https://move-to-switzerland.com${meta.image}`,
            datePublished: meta.date,
            dateModified: getInsightRevisionDate(locale),
            inLanguage: locale,
            citation: sources?.map((key) => officialSources[key].url),
            author: {
              '@type': 'Organization',
              name: t('author'),
              url: `https://move-to-switzerland.com/${locale}/about`,
            },
            publisher: {
              '@type': 'Organization',
              name: 'Move to Switzerland',
              url: 'https://move-to-switzerland.com',
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `https://move-to-switzerland.com/${locale}/insights/${slug}`,
            },
          }),
        }}
      />

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: t('breadcrumb.home'),
                item: `https://move-to-switzerland.com/${locale}`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: t('breadcrumb.insights'),
                item: `https://move-to-switzerland.com/${locale}/insights`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: t(`articles.${slug}.title`),
              },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="pt-36 pb-16 bg-navy">
        <div className="max-w-3xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="mb-4 flex items-center gap-2 text-xs text-text-light/30">
            <Link href="/" className="inline-flex min-h-11 shrink-0 items-center transition-colors hover:text-gold">
              {t('breadcrumb.home')}
            </Link>
            <svg className="h-3 w-3 shrink-0 rtl:rotate-180" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link href="/insights" className="inline-flex min-h-11 shrink-0 items-center transition-colors hover:text-gold">
              {t('breadcrumb.insights')}
            </Link>
            <svg className="h-3 w-3 shrink-0 rtl:rotate-180" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-text-light/50 truncate">{t(`articles.${slug}.title`)}</span>
          </nav>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-xs text-text-light/30">{t(`articles.${slug}.date`)}</span>
            <span className="w-1 h-1 rounded-full bg-gold/30" />
            <span className="text-xs text-text-light/30">{t(`articles.${slug}.readTime`)}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold leading-tight luxury-heading">
            {t(`articles.${slug}.title`)}
          </h1>

          <div className="mt-6 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10">
              <span className="text-gold font-serif text-sm font-bold">M</span>
            </div>
            <div>
              <Link href="/about" className="inline-flex min-h-11 items-center text-sm text-text-light/80 underline underline-offset-4">{t('author')}</Link>
              <p className="max-w-xl text-sm leading-relaxed text-text-light/80">{growth.experience}</p>
              <Link href="/about" className="inline-flex min-h-11 items-center text-sm text-gold underline underline-offset-4">{growth.editorialLabel}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <div className="bg-cream pt-10 pb-0">
        <div className="max-w-3xl mx-auto px-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg shadow-md">
            <Image
              src={meta.image}
              alt={t(`articles.${slug}.imageAlt`)}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>

      {/* Article Content */}
      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-white rounded-lg p-8 sm:p-12 shadow-sm border border-navy/[0.04]">
            {sections.map((section, i) => (
              <ScrollReveal key={i} delay={i * 40}>
                <div className={i > 0 ? 'mt-10' : ''}>
                  {section.heading && section.level === 2 && (
                    <h2 className="font-serif text-2xl sm:text-3xl text-navy font-semibold mb-4 leading-snug">
                      {section.heading}
                    </h2>
                  )}
                  {section.heading && section.level === 3 && (
                    <h3 className="font-serif text-xl sm:text-2xl text-navy font-semibold mb-3 leading-snug">
                      {section.heading}
                    </h3>
                  )}
                  <p className="max-w-[72ch] text-charcoal/75 leading-relaxed text-base whitespace-pre-line">
                    {section.content}
                  </p>
                </div>
              </ScrollReveal>
            ))}
            {locale === 'en' && localKnowledgeSlugs.has(slug) && <LocalKnowledge topic={slug} />}
            {sources && <SourceNotes copy={copy} sources={sources} locale={locale} updated updatedDate={getInsightRevisionDate(locale)} />}

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="mt-16 pt-10 border-t border-navy/[0.06]">
                <h3 className="font-serif text-lg text-navy font-semibold mb-4">
                  {t('relatedServices')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {relatedServices.map((serviceSlug) => (
                    <Link
                      key={serviceSlug}
                      href={`/services/${serviceSlug}` as `/services/${string}`}
                      className="inline-flex min-h-11 items-center rounded-full border border-gold/40 px-4 py-2 text-xs leading-snug text-gold transition-colors duration-300 hover:bg-gold/5"
                    >
                      {serviceSlugToKey[serviceSlug]
                        ? servicesT(`items.${serviceSlugToKey[serviceSlug]}.title`)
                        : serviceSlug}
                    </Link>
                  ))}
                </div>
              </div>
            )}
            <PlanningLinks locale={locale} destinations guides={slug === 'swiss-lump-sum-taxation-guide'
              ? ['swiss-residency-permits-guide']
              : slug === 'swiss-residency-permits-guide'
                ? ['swiss-lump-sum-taxation-guide', 'lex-koller-swiss-real-estate']
                : []} />
          </div>

          {/* Article Navigation */}
          <div className="mt-10 flex flex-col border-t border-navy/10 sm:flex-row sm:items-start sm:justify-between sm:gap-8 sm:border-0">
            {prevSlug ? (
              <Link
                href={`/insights/${prevSlug}` as `/insights/${string}`}
                className="flex min-h-12 items-center gap-2 border-b border-navy/10 py-3 text-sm leading-snug text-charcoal/40 transition-colors duration-300 hover:text-gold sm:max-w-[45%] sm:border-0"
              >
                <svg className="h-4 w-4 flex-shrink-0 rtl:rotate-180" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
                <span>{t(`articles.${prevSlug}.title`)}</span>
              </Link>
            ) : (
              <div />
            )}
            {nextSlug ? (
              <Link
                href={`/insights/${nextSlug}` as `/insights/${string}`}
                className="flex min-h-12 items-center justify-end gap-2 border-b border-navy/10 py-3 text-end text-sm leading-snug text-charcoal/40 transition-colors duration-300 hover:text-gold sm:max-w-[45%] sm:border-0"
              >
                <span>{t(`articles.${nextSlug}.title`)}</span>
                <svg className="h-4 w-4 flex-shrink-0 rtl:rotate-180" aria-hidden="true" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <ConsultationCta />
    </>
  );
}
