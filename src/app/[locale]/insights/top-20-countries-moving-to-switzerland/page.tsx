import type { Metadata } from 'next';
import Image from 'next/image';
import NextLink from 'next/link';
import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { ArticleFooter, AuthorByline } from '@/components/ArticleAuthor';
import { ConsultationCta } from '@/components/ConsultationCta';
import { CountryFlag } from '@/components/CountryFlag';
import { PlanningLinks } from '@/components/PlanningLinks';
import { RelatedArticles } from '@/components/RelatedArticles';
import { ScrollReveal } from '@/components/ScrollReveal';
import { insightSlugs } from '@/content/insights';
import {
  getTopCountriesContent,
  topCountries,
  topCountriesInsight as article,
  topCountryGuides,
  type TopCountriesContent,
} from '@/content/insights/top-countries';
import { locales, type Locale } from '@/i18n/config';
import { author, authorSchema } from '@/lib/author';
import { getGrowthCopy } from '@/lib/growth-copy';
import { siteUrl, withPageSeo } from '@/lib/seo';
import { serviceSlugToKey } from '@/lib/services';

const relatedServices = ['residency-immigration', 'real-estate-advisory', 'lifestyle-coordination'];
const paragraphClass = 'max-w-[72ch] text-base leading-relaxed text-charcoal/80';
const listClass = 'max-w-[72ch] list-disc space-y-3 ps-5 text-base leading-relaxed text-charcoal/80';
const linkClass = 'text-navy underline decoration-gold/70 underline-offset-4 hover:decoration-navy';

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Intl tag with the Gregorian calendar; Latin digits everywhere except Persian, which the article writes in Persian digits. */
function intlTag(locale: string) {
  const tag = locale === 'no' ? 'nb' : locale === 'en' ? 'en-GB' : locale;
  return locale === 'fa' ? `${tag}-u-ca-gregory` : `${tag}-u-ca-gregory-nu-latn`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return {};
  const c = getTopCountriesContent(locale);
  return withPageSeo({
    title: c.seoTitle,
    description: c.description,
    openGraph: {
      title: c.seoTitle,
      description: c.description,
      type: 'article',
      locale,
      publishedTime: article.date,
      modifiedTime: article.updated,
      authors: [author.name],
      images: [{ url: article.image, ...article.imageSize, alt: c.imageAlt }],
    },
    twitter: { card: 'summary_large_image', title: c.seoTitle, description: c.description, images: [article.image] },
  }, locale, article.path);
}

export default async function TopCountriesPage({ params }: Props) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  setRequestLocale(locale);
  const growth = await getGrowthCopy(locale);
  return <Article locale={locale} c={getTopCountriesContent(locale)} experience={growth.experience} />;
}

/** Renders the article's light markup: **bold** and [text](href). */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return <>{parts.map((part, i) => {
    const bold = part.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={i} className="font-semibold text-navy">{bold[1]}</strong>;
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    if (link) {
      return link[2].startsWith('/')
        ? <NextLink key={i} href={link[2]} className={linkClass}>{link[1]}</NextLink>
        : <a key={i} href={link[2]} className={linkClass}>{link[1]}</a>;
    }
    return part;
  })}</>;
}

function Section({ heading, children, id }: { heading: string; children: React.ReactNode; id?: string }) {
  return (
    <ScrollReveal>
      <section id={id} className="mt-10 scroll-mt-28 space-y-4">
        <h2 className="font-serif text-2xl font-semibold leading-snug text-navy sm:text-3xl">{heading}</h2>
        {children}
      </section>
    </ScrollReveal>
  );
}

/** Ranked horizontal bars, percentages only. The table below carries the same figures for screen readers. */
function CountryChart({ c, percent }: { c: TopCountriesContent; percent: Intl.NumberFormat }) {
  const max = topCountries[0][1];
  return (
    <figure role="img" aria-label={c.chartTitle} className="rounded-lg border border-navy/10 bg-cream/60 p-4 sm:p-6">
      <figcaption className="pb-4 text-sm font-semibold text-navy">{c.chartTitle}</figcaption>
      <ol aria-hidden="true" className="space-y-[2px]">
        {topCountries.map(([code, share]) => (
          <li key={code} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
            <span className="py-0.5 text-xs leading-tight text-charcoal/80 sm:text-sm">{c.countries[code]}</span>
            <span className="flex min-w-0 items-center gap-2">
              <span className="h-3.5 rounded-e-[4px] bg-navy" style={{ width: `calc((100% - 3.25rem) * ${share / max})` }} />
              <span className="text-xs tabular-nums text-charcoal/80">{percent.format(share / 100)}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function CountryTable({ c, locale, percent }: { c: TopCountriesContent; locale: string; percent: Intl.NumberFormat }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-start text-sm leading-7">
        <caption className="pb-3 text-start text-sm font-semibold text-navy">{c.tableCaption}</caption>
        <thead className="border-y border-navy/20 bg-navy/[0.04] text-navy">
          <tr>
            <th scope="col" className="w-12 px-3 py-3 text-start font-semibold sm:px-4">#</th>
            <th scope="col" className="px-3 py-3 text-start font-semibold sm:px-4">{c.colCountry}</th>
            <th scope="col" className="px-3 py-3 text-end font-semibold sm:px-4">{c.colShare}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-navy/15 border-b border-navy/15">
          {topCountries.map(([code, share], index) => {
            const name = c.countries[code];
            const guide = topCountryGuides[code];
            return (
              <tr key={code}>
                <td className="px-3 py-3 tabular-nums text-charcoal/65 sm:px-4">{index + 1}</td>
                <th scope="row" className="px-3 py-3 text-start font-semibold text-navy sm:px-4">
                  <span className="inline-flex items-center gap-2">
                    {guide ? <NextLink href={`/${locale}/relocation/${guide}`} className={linkClass}>{name}</NextLink> : name}
                    <CountryFlag code={code} alt={c.flagAlt.replace('{country}', name)} />
                  </span>
                </th>
                <td className="px-3 py-3 text-end tabular-nums text-charcoal/80 sm:px-4">{percent.format(share / 100)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Article({ locale, c, experience }: { locale: string; c: TopCountriesContent; experience: string }) {
  const t = useTranslations('insights');
  const servicesT = useTranslations('services');
  const nextSlug = insightSlugs[0];
  const url = `${siteUrl}/${locale}${article.path}`;
  const percent = new Intl.NumberFormat(intlTag(locale), { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const updated = new Intl.DateTimeFormat(intlTag(locale), { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.updated));
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: c.title,
      description: c.description,
      image: `${siteUrl}${article.image}`,
      datePublished: article.date,
      dateModified: article.updated,
      inLanguage: locale,
      citation: c.sources.map((source) => source.url),
      author: authorSchema(locale),
      publisher: { '@type': 'Organization', name: 'Move to Switzerland', url: siteUrl },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: locale,
      mainEntity: c.faq.map((item) => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })),
    },
  ];

  return (
    <>
      {schemas.map((schema) => (
        <script key={schema['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <section className="bg-navy pb-16 pt-36">
        <div className="mx-auto max-w-3xl px-4">
          <nav className="mb-4 flex items-center gap-2 text-xs text-text-light/65">
            <NextLink href={`/${locale}`} className="inline-flex min-h-11 shrink-0 items-center transition-colors hover:text-gold">{t('breadcrumb.home')}</NextLink>
            <Chevron />
            <NextLink href={`/${locale}/insights`} className="inline-flex min-h-11 shrink-0 items-center transition-colors hover:text-gold">{t('breadcrumb.insights')}</NextLink>
            <Chevron />
            <span className="truncate text-text-light/65">{c.title}</span>
          </nav>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="text-xs text-text-light/65">{c.updatedLabel}: <time dateTime={article.updated}>{updated}</time></span>
            <span className="h-1 w-1 rounded-full bg-gold/30" />
            <span className="text-xs text-text-light/65">{c.readTime}</span>
          </div>
          <h1 className="luxury-heading font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">{c.title}</h1>
          <div className="mt-6">
            <AuthorByline locale={locale}>
              <p className="max-w-xl text-sm leading-relaxed text-text-light/80">{experience}</p>
            </AuthorByline>
          </div>
        </div>
      </section>

      <div className="bg-cream pb-0 pt-10">
        <div className="mx-auto max-w-3xl px-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg shadow-sm">
            <Image src={article.image} alt={c.imageAlt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
          </div>
        </div>
      </div>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="space-y-4 rounded-lg border border-navy/10 bg-white p-5 shadow-sm sm:p-12">
            {c.intro.map((paragraph) => <p key={paragraph} className={paragraphClass}><Rich text={paragraph} /></p>)}
            {c.sections.map((section) => (
              <Section key={section.heading} heading={section.heading} id={'id' in section ? section.id : undefined}>
                {'table' in section && section.table && <>
                  <CountryChart c={c} percent={percent} />
                  <CountryTable c={c} locale={locale} percent={percent} />
                </>}
                {'paragraphs' in section && section.paragraphs?.map((paragraph) => <p key={paragraph} className={paragraphClass}><Rich text={paragraph} /></p>)}
                {'items' in section && section.items && <ul className={listClass}>{section.items.map((item) => <li key={item}><Rich text={item} /></li>)}</ul>}
              </Section>
            ))}
            <Section heading={c.sourcesHeading}>
              <ul className="grid gap-1 text-sm leading-relaxed">
                {c.sources.map((source) => <li key={source.url}><a href={source.url} className={`inline-block py-1.5 ${linkClass}`}>{source.title}</a></li>)}
              </ul>
            </Section>
            <Section heading={c.faqHeading} id="faq">
              <div className="divide-y divide-navy/10 border-y border-navy/10">
                {c.faq.map((item) => (
                  <div key={item.q} className="py-5">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-navy">{item.q}</h3>
                    <p className={`mt-2 ${paragraphClass}`}>{item.a}</p>
                  </div>
                ))}
              </div>
            </Section>
            <ArticleFooter locale={locale} />
            <RelatedArticles locale={locale} path={article.path} />

            <div className="mt-16 border-t border-navy/10 pt-10">
              <h3 className="mb-4 font-serif text-lg font-semibold text-navy">{t('relatedServices')}</h3>
              <div className="flex flex-wrap gap-2">
                {relatedServices.map((slug) => (
                  <NextLink key={slug} href={`/${locale}/services/${slug}`} className="inline-flex min-h-11 items-center rounded-full border border-gold/40 px-4 py-2 text-xs leading-snug text-gold transition-colors duration-200 hover:bg-gold/5">
                    {servicesT(`items.${serviceSlugToKey[slug]}.title`)}
                  </NextLink>
                ))}
              </div>
            </div>
            <PlanningLinks locale={locale} destinations />
          </div>

          <div className="mt-10 flex justify-end">
            <NextLink href={`/${locale}/insights/${nextSlug}`} className="flex min-h-12 items-center gap-2 py-3 text-end text-sm leading-snug text-charcoal/65 transition-colors duration-200 hover:text-gold sm:max-w-[75%]">
              <span>{t(`articles.${nextSlug}.title`)}</span>
              <Chevron />
            </NextLink>
          </div>
        </div>
      </section>

      <ConsultationCta />
    </>
  );
}

function Chevron() {
  return (
    <svg className="h-3 w-3 flex-shrink-0 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}
