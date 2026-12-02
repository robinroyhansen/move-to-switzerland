import NextLink from 'next/link';
import type { LinkedSegment } from '@/lib/internal-links';

const linkClass = 'text-navy underline decoration-gold/60 underline-offset-4 hover:decoration-navy';

/** Text with contextual internal links, as produced by linkArticleTexts. */
export function LinkedText({ segments }: { segments: LinkedSegment[] }) {
  return <>{segments.map((segment, i) => typeof segment === 'string'
    ? segment
    : <NextLink key={i} href={segment.href} className={linkClass}>{segment.text}</NextLink>)}</>;
}
