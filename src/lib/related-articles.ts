import { topCountriesInsight } from '@/content/insights/top-countries';
import { guides } from '@/lib/relocation-guides';

type Topic = 'permits' | 'tax' | 'property' | 'schools' | 'country' | 'cantons' | 'banking' | 'company' | 'wealth' | 'planning' | 'gulf' | 'europe' | 'asia';
export type ArticleKind = 'insight' | 'top20' | 'relocation' | 'guide' | 'renting';
export type ArticleRef = { path: string; kind: ArticleKind; slug: string; topics: Topic[]; englishOnly?: boolean };

const insight = (slug: string, topics: Topic[]): ArticleRef => ({ path: `/insights/${slug}`, kind: 'insight', slug, topics });
const relocation = (slug: string, topics: Topic[]): ArticleRef => ({ path: `/relocation/${slug}`, kind: 'relocation', slug, topics });
const guideTopics: Record<string, Topic[]> = {
  'how-to-move-to-switzerland': ['permits', 'planning'],
  'switzerland-golden-visa-residence-by-investment': ['permits', 'wealth'],
  'switzerland-vs-singapore-hnw-relocation': ['asia', 'tax', 'wealth'],
  'public-vs-international-schools': ['schools', 'planning'],
  'first-30-days-in-switzerland': ['planning'],
  'relocation-service-costs': ['planning'],
};

/** Every article on the site, tagged by topic. English-only articles are offered on English pages only. */
export const articleIndex: ArticleRef[] = [
  { path: topCountriesInsight.path, kind: 'top20', slug: topCountriesInsight.slug, topics: ['country', 'permits', 'planning', 'europe', 'gulf', 'asia'] },
  insight('swiss-residency-permits-guide', ['permits', 'planning']),
  insight('swiss-lump-sum-taxation-guide', ['tax', 'wealth']),
  insight('lex-koller-swiss-real-estate', ['property', 'permits']),
  insight('best-international-schools-zurich-zug-schwyz', ['schools', 'cantons']),
  insight('relocating-to-switzerland-timeline', ['planning', 'permits', 'schools']),
  insight('opening-swiss-private-bank-account', ['banking', 'wealth']),
  insight('why-wealthy-families-leaving-uae-for-switzerland', ['country', 'gulf', 'tax', 'banking', 'schools']),
  insight('setting-up-family-office-switzerland', ['wealth', 'company', 'banking']),
  relocation('swiss-residence-permit-entrepreneurs', ['permits', 'company']),
  relocation('move-company-to-switzerland', ['company', 'tax']),
  relocation('lump-sum-taxation-switzerland', ['tax', 'wealth']),
  relocation('zug-relocation-advisor', ['cantons', 'planning', 'tax']),
  relocation('from-usa', ['permits', 'country', 'tax']),
  relocation('from-uk', ['permits', 'country', 'europe', 'tax']),
  relocation('from-germany', ['permits', 'country', 'europe']),
  relocation('from-norway', ['permits', 'country', 'europe']),
  relocation('from-denmark', ['permits', 'country', 'europe']),
  relocation('from-uae', ['permits', 'country', 'gulf']),
  relocation('from-saudi-arabia', ['permits', 'country', 'gulf']),
  relocation('from-qatar', ['permits', 'country', 'gulf']),
  relocation('from-kuwait', ['permits', 'country', 'gulf']),
  relocation('from-singapore', ['permits', 'country', 'asia']),
  relocation('from-hong-kong', ['permits', 'country', 'asia']),
  ...guides.map((guide): ArticleRef => ({
    path: `/guides/${guide.slug}`,
    kind: 'guide',
    slug: guide.slug,
    topics: guideTopics[guide.slug] ?? (guide.category === 'planning' ? ['planning'] : ['cantons']),
    englishOnly: true,
  })),
  { path: '/renting-in-switzerland', kind: 'renting', slug: 'renting-in-switzerland', topics: ['property', 'planning'], englishOnly: true },
];

/** Hand-picked leads where topic scores alone would repeat links the page already has. */
const curated: Record<string, string[]> = {
  // The table already links the European and US guides; point readers to the permit basics and the Gulf/Asia guides.
  [topCountriesInsight.path]: ['/insights/swiss-residency-permits-guide', '/insights/relocating-to-switzerland-timeline', '/insights/why-wealthy-families-leaving-uae-for-switzerland', '/relocation/from-singapore', '/relocation/from-uae'],
  '/insights/why-wealthy-families-leaving-uae-for-switzerland': [topCountriesInsight.path, '/relocation/from-uae', '/relocation/from-saudi-arabia', '/relocation/from-qatar', '/relocation/from-kuwait'],
};

/**
 * 3–5 articles in the same language that share the most topics with the current one.
 * Country guides always lead with the top-20 countries article.
 */
export function relatedArticles(currentPath: string, locale: string, count = 4): ArticleRef[] {
  const current = articleIndex.find((article) => article.path === currentPath);
  if (!current) return [];
  const pool = articleIndex.filter((article) => article.path !== currentPath
    && (!article.englishOnly || locale === 'en')
    // Relocation pages already list three other routes of their own.
    && !(current.kind === 'relocation' && article.kind === 'relocation'));
  const score = (article: ArticleRef) => article.topics.filter((topic) => current.topics.includes(topic)).length;
  const ranked = pool
    .map((article, order) => ({ article, order, score: score(article) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .map((item) => item.article);
  const isCountryGuide = current.kind === 'relocation' && current.slug.startsWith('from-');
  const top20 = articleIndex[0];
  const leads = (curated[currentPath] ?? []).map((path) => pool.find((article) => article.path === path)).filter((article): article is ArticleRef => Boolean(article));
  const ordered = [...leads, ...ranked.filter((article) => !leads.includes(article))];
  const picks = isCountryGuide ? [top20, ...ordered.filter((article) => article !== top20)] : ordered;
  return picks.slice(0, count);
}
