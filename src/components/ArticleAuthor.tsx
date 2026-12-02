import Image from 'next/image';
import NextLink from 'next/link';
import { getTranslations } from 'next-intl/server';
import { author, authorPath } from '@/lib/author';
import { getGrowthCopy } from '@/lib/growth-copy';

/** Compact byline under an article title: photo, name (linked to Robin's About section) and role. */
export async function AuthorByline({ locale, tone = 'dark', children }: {
  locale: string;
  tone?: 'dark' | 'light';
  children?: React.ReactNode;
}) {
  const t = await getTranslations({ locale, namespace: 'founders.robin' });
  const dark = tone === 'dark';
  return (
    <div className="flex items-start gap-3">
      <div className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full border ${dark ? 'border-gold/30' : 'border-navy/10'} bg-navy/5`}>
        <Image src={author.image} alt="" fill sizes="44px" className="object-cover object-center" />
      </div>
      <div className="min-w-0">
        <p className={`text-sm leading-snug ${dark ? 'text-text-light/80' : 'text-charcoal/80'}`}>
          <NextLink href={authorPath(locale)} rel="author" className={`inline-flex min-h-11 items-center font-semibold underline underline-offset-4 ${dark ? 'text-white decoration-gold/60 hover:decoration-gold' : 'text-navy decoration-gold/60 hover:decoration-navy'}`}>
            {t('name')}
          </NextLink>
          <span aria-hidden="true">{' · '}</span>
          <span>{t('role')}</span>
        </p>
        {children}
      </div>
    </div>
  );
}

/** The founder card from the home page, for Robin, shown at the end of every article. */
export async function AuthorCard({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  const bio = t.raw('founders.robin.bioParagraphs') as string[];
  return (
    <aside aria-label={t('founders.robin.name')} className="mt-12 border-t border-navy/10 pt-8">
      <div className="grid grid-cols-[80px_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[96px_minmax(0,1fr)] sm:gap-5">
        <div className="relative h-24 overflow-hidden rounded-lg bg-navy/5 sm:h-28">
          <Image src={author.image} alt={t('founders.robin.name')} fill sizes="(min-width: 640px) 96px, 80px" className="object-cover object-center" />
        </div>
        <div className="min-w-0 text-start">
          <p className="font-serif text-2xl font-semibold leading-tight text-navy">{t('founders.robin.name')}</p>
          <p className="mt-1 text-xs font-medium text-charcoal/65">{t('founders.robin.role')}</p>
          <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-charcoal/80">{bio[0]}</p>
          <NextLink href={authorPath(locale)} rel="author" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-navy underline decoration-gold underline-offset-4 hover:decoration-navy">
            {t('about.pageTitle')}
          </NextLink>
        </div>
      </div>
    </aside>
  );
}

/** One line near the end of every article: general information, not legal or tax advice. */
export async function ArticleDisclaimer({ locale }: { locale: string }) {
  const growth = await getGrowthCopy(locale);
  const [before, after = ''] = growth.disclaimer.split('{contact}');
  return (
    <p className="mt-8 max-w-[72ch] text-sm leading-relaxed text-charcoal/80">
      {before}
      <NextLink href={`/${locale}/contact`} className="text-navy underline decoration-gold/60 underline-offset-4 hover:decoration-navy">
        {growth.disclaimerContact}
      </NextLink>
      {after}
    </p>
  );
}

/** Author card and disclaimer, in that order, for the end of an article. */
export async function ArticleFooter({ locale }: { locale: string }) {
  return (
    <>
      <AuthorCard locale={locale} />
      <ArticleDisclaimer locale={locale} />
    </>
  );
}
