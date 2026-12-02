import type { Locale } from '@/i18n/config';
import en from './en.json';
import de from './de.json';
import fr from './fr.json';
import es from './es.json';
import nl from './nl.json';
import ar from './ar.json';
import fa from './fa.json';
import tr from './tr.json';
import ru from './ru.json';
import hi from './hi.json';
import da from './da.json';
import it from './it.json';
import zh from './zh.json';
import pt from './pt.json';
import he from './he.json';
import ko from './ko.json';
import no from './no.json';
import ro from './ro.json';

export type TopCountriesContent = typeof en;

/** The top-20 countries article, published in every site language. */
export const topCountriesInsight = {
  slug: 'top-20-countries-moving-to-switzerland',
  path: '/insights/top-20-countries-moving-to-switzerland',
  date: '2026-12-02',
  /** Shown as "Last updated" and used as dateModified. */
  updated: '2026-12-02',
  category: 'relocation',
  image: '/images/zurich-cityscape.jpg',
  imageSize: { width: 1392, height: 752 },
} as const;

/** Share of searches from outside Switzerland, 1 June to 30 November 2026 (percent). */
export const topCountries = [
  ['IL', 10.8], ['US', 8.7], ['NO', 5.6], ['DE', 5.1], ['DK', 4.7],
  ['RO', 4.4], ['NL', 4.2], ['ES', 4.0], ['GB', 3.7], ['IN', 3.7],
  ['IT', 3.4], ['TR', 3.1], ['FR', 2.1], ['BR', 2.0], ['SA', 1.4],
  ['RU', 1.4], ['BE', 1.3], ['HK', 1.3], ['CA', 1.2], ['KR', 1.2],
] as const;

export type TopCountryCode = (typeof topCountries)[number][0];

/** Country guides (relocation paths) that exist for countries in the table. */
export const topCountryGuides: Partial<Record<TopCountryCode, string>> = {
  US: 'from-usa', NO: 'from-norway', DE: 'from-germany', DK: 'from-denmark',
  GB: 'from-uk', SA: 'from-saudi-arabia', HK: 'from-hong-kong',
};

const content: Record<Locale, TopCountriesContent> = { en, de, fr, es, nl, ar, fa, tr, ru, hi, da, it, zh, pt, he, ko, no, ro };

export function getTopCountriesContent(locale: string): TopCountriesContent {
  return content[locale as Locale] ?? content.en;
}
