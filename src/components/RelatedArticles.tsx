import NextLink from 'next/link';
import { getTranslations } from 'next-intl/server';
import { getTopCountriesContent } from '@/content/insights/top-countries';
import { getGrowthCopy } from '@/lib/growth-copy';
import { getRelocationPath } from '@/lib/conversion-copy';
import { getGuide } from '@/lib/relocation-guides';
import { relatedArticles, type ArticleRef } from '@/lib/related-articles';

const rentingTitle = 'Renting your first home in Switzerland';

/** "Related articles": 3–5 articles in the same language, chosen by topic. */
export async function RelatedArticles({ locale, path, count = 5 }: { locale: string; path: string; count?: number }) {
  const articles = relatedArticles(path, locale, count);
  if (!articles.length) return null;
  const [t, growth] = await Promise.all([getTranslations({ locale, namespace: 'insights' }), getGrowthCopy(locale)]);
  const title = (article: ArticleRef) => {
    switch (article.kind) {
      case 'insight': return t(`articles.${article.slug}.title`);
      case 'top20': return getTopCountriesContent(locale).title;
      case 'relocation': return getRelocationPath(locale, article.slug)?.title ?? article.slug;
      case 'guide': return getGuide(article.slug)?.title ?? article.slug;
      case 'renting': return rentingTitle;
    }
  };
  return (
    <nav aria-labelledby="related-articles-heading" className="mt-12 border-t border-navy/10 pt-8">
      <h2 id="related-articles-heading" className="font-serif text-2xl font-semibold text-navy">{growth.relatedArticles}</h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {articles.map((article) => (
          <li key={article.path}>
            <NextLink
              href={`/${locale}${article.path}`}
              className="flex h-full min-h-14 items-center rounded-md border border-navy/10 bg-white px-4 py-3 text-sm font-semibold leading-snug text-navy transition-colors hover:border-gold/60"
            >
              {title(article)}
            </NextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
