import type { Metadata } from 'next';
import Image from 'next/image';
import NextLink from 'next/link';
import { notFound } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { ConsultationCta } from '@/components/ConsultationCta';
import { PlanningLinks } from '@/components/PlanningLinks';
import { ScrollReveal } from '@/components/ScrollReveal';
import { topCountriesInsight as article } from '@/content/insights/english-only';
import { insightSlugs } from '@/content/insights';
import { getGrowthCopy } from '@/lib/growth-copy';
import { siteUrl, withPageSeo } from '@/lib/seo';
import { serviceSlugToKey } from '@/lib/services';

const url = `${siteUrl}/en${article.path}`;
const title = 'Top 20 Countries Looking to Move to Switzerland (2026)';
const description = 'Israel, the United States and Norway lead. See the top 20 countries looking to move to Switzerland, by share of Google searches, June to November 2026.';
const image = { url: article.image, width: 1392, height: 752, alt: article.imageAlt };
const relatedServices = ['residency-immigration', 'real-estate-advisory', 'lifestyle-coordination'];

const countries = [
  ['Israel', '10.8%', '🇮🇱'],
  ['United States', '8.7%', '🇺🇸'],
  ['Norway', '5.6%', '🇳🇴'],
  ['Germany', '5.1%', '🇩🇪'],
  ['Denmark', '4.7%', '🇩🇰'],
  ['Romania', '4.4%', '🇷🇴'],
  ['Netherlands', '4.2%', '🇳🇱'],
  ['Spain', '4.0%', '🇪🇸'],
  ['United Kingdom', '3.7%', '🇬🇧'],
  ['India', '3.7%', '🇮🇳'],
  ['Italy', '3.4%', '🇮🇹'],
  ['Turkey', '3.1%', '🇹🇷'],
  ['France', '2.1%', '🇫🇷'],
  ['Brazil', '2.0%', '🇧🇷'],
  ['Saudi Arabia', '1.4%', '🇸🇦'],
  ['Russia', '1.4%', '🇷🇺'],
  ['Belgium', '1.3%', '🇧🇪'],
  ['Hong Kong', '1.3%', '🇭🇰'],
  ['Canada', '1.2%', '🇨🇦'],
  ['South Korea', '1.2%', '🇰🇷'],
] as const;

const paragraphClass = 'max-w-[72ch] text-base leading-relaxed text-charcoal/80';
const listClass = 'max-w-[72ch] list-disc space-y-3 pl-5 text-base leading-relaxed text-charcoal/80';
const linkClass = 'text-navy underline decoration-gold/70 underline-offset-4 hover:decoration-navy';

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: 'en' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en') return { robots: { index: false, follow: false } };
  return withPageSeo({
    title,
    description,
    alternates: { languages: { en: url } },
    openGraph: { title, description, type: 'article', locale: 'en', publishedTime: article.date, modifiedTime: article.date, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [article.image] },
  }, 'en', article.path);
}

export default async function TopCountriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale !== 'en') notFound();
  const growth = await getGrowthCopy('en');
  return <Article experience={growth.experience} editorialLabel={growth.editorialLabel} />;
}

function ArticleSection({ title: heading, children }: { title: string; children: React.ReactNode }) {
  return (
    <ScrollReveal>
      <section className="mt-10 space-y-4">
        <h2 className="font-serif text-2xl font-semibold leading-snug text-navy sm:text-3xl">{heading}</h2>
        {children}
      </section>
    </ScrollReveal>
  );
}

function CountryTable({ caption }: { caption: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm leading-7">
        <caption className="pb-3 text-left text-sm font-semibold text-navy">{caption}</caption>
        <thead className="border-y border-navy/20 bg-navy/[0.04] text-navy">
          <tr>
            <th scope="col" className="w-12 px-3 py-3 font-semibold sm:px-4">#</th>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">Country</th>
            <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-4">Share of searches</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-navy/15 border-b border-navy/15">
          {countries.map(([country, share, flag], index) => (
            <tr key={country}>
              <td className="px-3 py-3 tabular-nums text-charcoal/65 sm:px-4">{index + 1}</td>
              <th scope="row" className="px-3 py-3 font-semibold text-navy sm:px-4">{country}&nbsp;<span aria-hidden="true">{flag}</span></th>
              <td className="px-3 py-3 text-right tabular-nums text-charcoal/80 sm:px-4">{share}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Article({ experience, editorialLabel }: { experience: string; editorialLabel: string }) {
  const t = useTranslations('insights');
  const servicesT = useTranslations('services');
  const nextSlug = insightSlugs[0];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: article.title,
            description,
            image: `${siteUrl}${article.image}`,
            datePublished: article.date,
            dateModified: article.date,
            inLanguage: 'en',
            author: { '@type': 'Organization', name: t('author'), url: `${siteUrl}/en/about` },
            publisher: { '@type': 'Organization', name: 'Move to Switzerland', url: siteUrl },
            mainEntityOfPage: { '@type': 'WebPage', '@id': url },
          }),
        }}
      />

      <section className="bg-navy pb-16 pt-36">
        <div className="mx-auto max-w-3xl px-4">
          <nav className="mb-4 flex items-center gap-2 text-xs text-text-light/65">
            <NextLink href="/en" className="inline-flex min-h-11 shrink-0 items-center transition-colors hover:text-gold">{t('breadcrumb.home')}</NextLink>
            <Chevron />
            <NextLink href="/en/insights" className="inline-flex min-h-11 shrink-0 items-center transition-colors hover:text-gold">{t('breadcrumb.insights')}</NextLink>
            <Chevron />
            <span className="truncate text-text-light/65">{article.title}</span>
          </nav>
          <div className="mb-6 flex items-center gap-3">
            <time dateTime={article.date} className="text-xs text-text-light/65">{article.dateLabel}</time>
            <span className="h-1 w-1 rounded-full bg-gold/30" />
            <span className="text-xs text-text-light/65">{article.readTime}</span>
          </div>
          <h1 className="luxury-heading font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">{article.title}</h1>
          <div className="mt-6 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10">
              <span className="font-serif text-sm font-bold text-gold">M</span>
            </div>
            <div>
              <NextLink href="/en/about" className="inline-flex min-h-11 items-center text-sm text-text-light/80 underline underline-offset-4">{t('author')}</NextLink>
              <p className="max-w-xl text-sm leading-relaxed text-text-light/80">{experience}</p>
              <NextLink href="/en/about" className="inline-flex min-h-11 items-center text-sm text-gold underline underline-offset-4">{editorialLabel}</NextLink>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-cream pb-0 pt-10">
        <div className="mx-auto max-w-3xl px-4">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg shadow-sm">
            <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
          </div>
        </div>
      </div>

      <section className="bg-cream py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="space-y-4 rounded-lg border border-navy/10 bg-white p-5 shadow-sm sm:p-12">
            <p className={paragraphClass}>Israel, the United States and Norway lead the countries looking into a move to Switzerland right now. Over the last six months, the top 20 countries made up 73% of all Google searches from outside Switzerland that showed our relocation guides.</p>
            <p className={paragraphClass}>Interest in moving to Switzerland is far higher than it used to be. Worldwide, Google searches for &quot;move to switzerland&quot; over the past five years are 300% above the five years before, according to Google Trends. We feel it ourselves too: the number of inquiries we receive goes up significantly every month, and our website has visitors from 70 to 90 countries each month. Below is where that interest comes from today.</p>
            <ArticleSection title="The top 20 countries">
              <CountryTable caption="Share of all Google searches from outside Switzerland, 1 June to 30 November 2026." />
              <p className={paragraphClass}>The other 154 countries share the remaining 26.7%. Iran (1.2%), Singapore (1.1%) and the United Arab Emirates (1.0%) just miss the list.</p>
              <p className={paragraphClass}>We also hear from many people who live in the United Arab Emirates, especially Dubai. Many of them contact us while they are outside the UAE, so they are underrepresented in the table above.</p>
            </ArticleSection>
            <ArticleSection title="What stands out">
              <p className={paragraphClass}><strong className="font-semibold text-navy">Israel is clearly first.</strong> More than one in ten searches from abroad came from Israel, ahead of the much larger United States. Israelis have no free movement to Switzerland, so most moves start with a Swiss employer, a company of their own or a family tie.</p>
              <p className={paragraphClass}><strong className="font-semibold text-navy">About a third comes from countries with free movement.</strong> Norway and the eight EU countries in the top 20 add up to 34.8% of all searches. Their citizens can move to Switzerland with a job contract under the free movement agreement with the EU and EFTA. Norway (5.6%) and Denmark (4.7%) both rank above much larger countries such as France and Italy. Romania (4.4%) is the highest-ranked country from Eastern Europe.</p>
              <p className={paragraphClass}><strong className="font-semibold text-navy">The other 38.5% comes from outside the EU and EFTA.</strong> The United States, Israel, the United Kingdom, India, Turkey, Brazil, Saudi Arabia, Russia, Hong Kong, Canada and South Korea make up the rest of the list. For these countries Switzerland admits mainly qualified workers whose employer shows that no suitable candidate was found in Switzerland or the EU. Since Brexit, that includes the United Kingdom.</p>
              <p className={paragraphClass}><strong className="font-semibold text-navy">The Gulf and Asia are rising names.</strong> Saudi Arabia, Hong Kong and South Korea all make the top 20, and Singapore and the United Arab Emirates follow right behind. Our guide to <NextLink href="/en/insights/lex-koller-swiss-real-estate" className={linkClass}>buying property in Switzerland as a foreigner</NextLink> is, in its Arabic version, one of the site&apos;s most-seen pages.</p>
            </ArticleSection>
            <ArticleSection title="It is not only about tax">
              <p className={paragraphClass}>Lower taxes are only part of the story. Some of the people who contact us came to Switzerland for the first time as visitors and decided to stay. Others are looking above all for safety and stability for themselves and their families.</p>
            </ArticleSection>
            <ArticleSection title="Interest peaked in 2025 and 2026">
              <p className={paragraphClass}>Worldwide searches for &quot;move to switzerland&quot; rose steadily from 2022 and reached their highest level in summer 2025, according to Google Trends. They stayed close to that peak until mid-2026, with a second high point around June 2026. Over the past five years they were 300% higher than in the five years before.</p>
              <p className={paragraphClass}>Inside Switzerland the same search grew even faster: 800% above the previous five years, with its peak around the turn of 2026. Many of these searches likely come from people already in Switzerland on a short stay, or helping family and colleagues plan their move.</p>
              <p className={paragraphClass}>The most recent weeks are much quieter in both charts. Google Trends&apos; latest weeks are often incomplete, so it is too early to call this a turning point.</p>
            </ArticleSection>
            <ArticleSection title="Where in Switzerland the searches come from">
              <p className={paragraphClass}>Within Switzerland, interest is highest in the Canton of Zug, followed by Zurich, Geneva, Basel-Stadt and the Canton of Schwyz. All five are home to many international companies, and Zug and Schwyz have some of the lowest taxes in the country. They are popular with newcomers looking for jobs, homes and <NextLink href="/en/insights/best-international-schools-zurich-zug-schwyz" className={linkClass}>international schools</NextLink>.</p>
            </ArticleSection>
            <ArticleSection title="If you are thinking about the move">
              <p className={paragraphClass}>Your first question is which permit you can get, and that depends on your passport. Citizens of EU and EFTA countries, such as Germany, Denmark, Romania or Norway, can move with a job contract or proof of their own means. Everyone else, from the United States to Israel and India, usually needs a Swiss employer to apply for them.</p>
              <ul className={listClass}>
                <li><NextLink href="/en/guides/how-to-move-to-switzerland" className={linkClass}>How to move to Switzerland, step by step</NextLink></li>
                <li><NextLink href="/en/insights/swiss-residency-permits-guide" className={linkClass}>Swiss residency permits explained</NextLink></li>
                <li>Country guides: <NextLink href="/en/relocation/from-usa" className={linkClass}>from the USA</NextLink>, <NextLink href="/en/relocation/from-uk" className={linkClass}>from the UK</NextLink>, <NextLink href="/en/relocation/from-germany" className={linkClass}>from Germany</NextLink>, <NextLink href="/en/relocation/from-norway" className={linkClass}>from Norway</NextLink>, <NextLink href="/en/relocation/from-denmark" className={linkClass}>from Denmark</NextLink></li>
              </ul>
            </ArticleSection>
            <ArticleSection title="About the numbers">
              <ul className={listClass}>
                <li><strong className="font-semibold text-navy">Source:</strong> Google Search Console for move-to-switzerland.com, 1 June to 30 November 2026. Each share is a country&apos;s search appearances (impressions) divided by all appearances from 174 countries outside Switzerland. Searches from Switzerland are left out.</li>
                <li><strong className="font-semibold text-navy">Country, not nationality:</strong> Google records where the searcher is, not their passport. A Briton living in Spain counts as Spain.</li>
                <li><strong className="font-semibold text-navy">Languages:</strong> the site is published in many languages, including Hebrew, Romanian, Norwegian, Arabic and Turkish. That makes it more visible in those countries, which lifts their shares.</li>
                <li><strong className="font-semibold text-navy">Trends:</strong> Google Trends, search term &quot;move to switzerland&quot;, past five years, worldwide and Switzerland, as seen on 2 December 2026. Trends shows relative interest (0 to 100), not search volumes.</li>
              </ul>
            </ArticleSection>

            <div className="mt-16 border-t border-navy/10 pt-10">
              <h3 className="mb-4 font-serif text-lg font-semibold text-navy">{t('relatedServices')}</h3>
              <div className="flex flex-wrap gap-2">
                {relatedServices.map((slug) => (
                  <NextLink key={slug} href={`/en/services/${slug}`} className="inline-flex min-h-11 items-center rounded-full border border-gold/40 px-4 py-2 text-xs leading-snug text-gold transition-colors duration-200 hover:bg-gold/5">
                    {servicesT(`items.${serviceSlugToKey[slug]}.title`)}
                  </NextLink>
                ))}
              </div>
            </div>
            <PlanningLinks locale="en" destinations />
          </div>

          <div className="mt-10 flex justify-end">
            <NextLink href={`/en/insights/${nextSlug}`} className="flex min-h-12 items-center gap-2 py-3 text-end text-sm leading-snug text-charcoal/65 transition-colors duration-200 hover:text-gold sm:max-w-[75%]">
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
    <svg className="h-3 w-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}
