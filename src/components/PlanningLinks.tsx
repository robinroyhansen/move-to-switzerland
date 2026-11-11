import { englishResources } from '@/lib/english-resources';
import NextLink from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getAdvisoryCopy } from '@/lib/advisory';
import { serviceSlugs, type ServiceKey } from '@/lib/services';
import type { InsightSlug } from '@/content/insights';
import { getGrowthCopy } from '@/lib/growth-copy';
import { guideIndex } from '@/lib/relocation-guides';

export async function PlanningLinks({ locale, guides = [], services = [], destinations = false }: {
  locale: string;
  guides?: readonly InsightSlug[];
  services?: readonly ServiceKey[];
  destinations?: boolean;
}) {
  const [t, copy] = await Promise.all([getTranslations({ locale }), getAdvisoryCopy(locale)]);
  const growth = await getGrowthCopy(locale);
  const links = [
    ...guides.map((slug) => ({ href: `/insights/${slug}`, name: t(`insights.articles.${slug}.title`) })),
    ...services.map((key) => ({ href: `/services/${serviceSlugs[key]}`, name: t(`services.items.${key}.title`) })),
    ...(destinations ? [
      { href: '/cantons', name: t('cantonsPage.meta.title') },
      { href: '/relocation', name: t('conversionCopy.home.pathsTitle') },
    ] : []),
  ];

  return (
    <nav aria-label={copy.labels[2]} className="mt-10 border-t border-navy/10 pt-6">
      <h2 className="font-serif text-xl font-semibold text-navy">{copy.labels[2]}</h2>
      <ul className="mt-2 grid gap-x-10 text-sm leading-relaxed sm:mt-3 sm:grid-cols-2 sm:gap-y-1">
        <li><NextLink href="/en/relocation-checklist" className="inline-block py-2.5 sm:py-1 text-navy underline decoration-gold/60 underline-offset-4 hover:decoration-navy">{growth.checklist}</NextLink></li>
        {locale === 'en' && englishResources.filter(resource => resource.path !== '/relocation-checklist').map(resource => <li key={resource.path}><NextLink href={`/en${resource.path}`} className="inline-block py-2.5 sm:py-1 text-navy underline decoration-gold/60 underline-offset-4 hover:decoration-navy">{resource.title}</NextLink></li>)}
        {locale === 'en' && guideIndex.filter(guide => guide.category === 'routes').map(guide => <li key={guide.slug}><NextLink href={`/en/guides/${guide.slug}`} className="inline-block py-2.5 sm:py-1 text-navy underline decoration-gold/60 underline-offset-4 hover:decoration-navy">{guide.title}</NextLink></li>)}
        {links.map(({ href, name }) => (
          <li key={href}>
            <Link href={href} className="inline-block py-2.5 sm:py-1 text-navy underline decoration-gold/60 underline-offset-4 hover:decoration-navy">{name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
