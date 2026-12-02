import { siteUrl } from './seo';

/** The author of every article on the site. */
export const author = {
  /** Latin-script name used in structured data, whatever the page language. */
  name: 'Robin Roy Krigslund-Hansen',
  jobTitle: 'Co-Founder',
  /** Id of Robin's section on the About page, which the article byline links to. */
  anchor: 'robin-roy-krigslund-hansen',
  /**
   * Robin's portrait, used on the About page, the home page and every article.
   * To change the photo, replace this file or point this path at the new one.
   */
  image: '/images/founders/robin-krigslund-hansen.jpg',
} as const;

/** Robin's section on the About page in the given language. */
export function authorPath(locale: string): string {
  return `/${locale}/about#${author.anchor}`;
}

/** schema.org Person for Article and WebPage `author`. */
export function authorSchema(locale: string) {
  return {
    '@type': 'Person',
    '@id': `${siteUrl}/#${author.anchor}`,
    name: author.name,
    url: `${siteUrl}${authorPath(locale)}`,
    image: `${siteUrl}${author.image}`,
    jobTitle: author.jobTitle,
    worksFor: { '@id': `${siteUrl}/#organization` },
  };
}
