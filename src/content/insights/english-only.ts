// Insight articles published in English only. Each has its own route, so the
// translated article messages do not need a copy in every language.
export const topCountriesInsight = {
  path: '/insights/top-20-countries-moving-to-switzerland',
  title: 'Who wants to move to Switzerland right now? The top 20 countries',
  excerpt: 'Israel, the United States and Norway lead the countries looking into a move to Switzerland right now. See the top 20 by share of Google searches.',
  date: '2026-12-02',
  dateLabel: 'December 2, 2026',
  readTime: '3 min read',
  category: 'relocation',
  categoryLabel: 'Relocation',
  image: '/images/zurich-cityscape.jpg',
  imageAlt: 'Zurich old town and the Limmat river at dusk',
} as const;

export const englishOnlyInsights = [topCountriesInsight] as const;
