import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { insightSlugs, insights } from '@/content/insights';
import { getTopCountriesContent, topCountriesInsight } from '@/content/insights/top-countries';
import { ScrollReveal } from '@/components/ScrollReveal';

const categoryColors: Record<string, string> = {
  taxation: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'real-estate': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  lifestyle: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  relocation: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  banking: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  immigration: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  'wealth-management': 'bg-gold/10 text-gold border-gold/20',
};

export function InsightsContent() {
  const t = useTranslations('insights');
  const locale = useLocale();
  const translated = insightSlugs.map((slug) => ({
    path: `/insights/${slug}`,
    image: insights[slug].image,
    imageAlt: t(`articles.${slug}.imageAlt`),
    category: t(`articles.${slug}.category`),
    categoryLabel: t(`articles.${slug}.categoryLabel`),
    readTime: t(`articles.${slug}.readTime`),
    title: t(`articles.${slug}.title`),
    excerpt: t(`articles.${slug}.excerpt`),
    dateLabel: t(`articles.${slug}.date`),
  }));
  const top = getTopCountriesContent(locale);
  const latest = {
    path: topCountriesInsight.path,
    image: topCountriesInsight.image,
    imageAlt: top.imageAlt,
    category: topCountriesInsight.category,
    categoryLabel: top.categoryLabel,
    readTime: top.readTime,
    title: top.title,
    excerpt: top.excerpt,
    dateLabel: new Intl.DateTimeFormat(`${locale === 'no' ? 'nb' : locale === 'en' ? 'en-US' : locale}-u-ca-gregory-nu-latn`, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(topCountriesInsight.date)),
  };
  const articles = [latest, ...translated];

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="gold-line-center" />
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-semibold mb-5 luxury-heading">
            {t('hero.title')}
          </h1>
          <p className="text-text-light/80 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            {t('hero.subtitle')}
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, i) => (
              <ScrollReveal key={article.path} delay={i * 80}>
                <Link
                  href={article.path as `/insights/${string}`}
                  className="block group bg-white rounded-lg overflow-hidden border border-navy/10 card-lift h-full"
                >
                  {/* Article Card Thumbnail */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-200"
                      loading="lazy"
                    />
                  </div>

                  {/* Article Card Header */}
                  <div className="bg-navy/[0.03] px-8 pt-8 pb-6 border-b border-navy/10">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full border font-medium uppercase tracking-label ${categoryColors[article.category] || 'bg-gold/10 text-gold border-gold/20'}`}>
                        {article.categoryLabel}
                      </span>
                      <span className="text-xs text-charcoal/65">
                        {article.readTime}
                      </span>
                    </div>
                    <h2 className="font-serif text-xl sm:text-2xl text-navy font-semibold group-hover:text-gold transition-colors duration-200 leading-snug">
                      {article.title}
                    </h2>
                  </div>

                  {/* Article Card Body */}
                  <div className="px-8 py-6">
                    <p className="text-sm text-charcoal/80 leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-charcoal/65">
                        {article.dateLabel}
                      </span>
                      <span className="text-xs text-gold font-medium tracking-label uppercase group-hover:translate-x-1 transition-transform duration-200 flex items-center gap-1">
                        {t('readMore')}
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
