import { setRequestLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { withPageSeo } from '@/lib/seo';
import AboutContent from './AboutContent';
import { authorSchema } from '@/lib/author';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return withPageSeo({ title: t('about.pageTitle'), description: t('pageMeta.about') }, locale, '/about');
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const person = { '@context': 'https://schema.org', ...authorSchema(locale) };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    <AboutContent />
  </>;
}
