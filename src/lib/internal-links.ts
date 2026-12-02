import data from '@/content/internal-links.json';

export type LinkedSegment = string | { text: string; href: string };

type Target = { id: string; href: string; terms: Record<string, string[] | undefined> };
const targets = data.targets as Target[];

// Scripts without spaces between words: match anywhere. Right-to-left scripts attach
// prefixes (and, the, to), so only the end of the term needs a word boundary there.
const noBoundary = new Set(['zh', 'ko']);
const endBoundaryOnly = new Set(['ar', 'fa', 'he']);
const wordChar = /[\p{L}\p{M}\p{N}]/u;

function findTerm(text: string, term: string, locale: string): number {
  const haystack = text.toLocaleLowerCase(locale);
  const needle = term.toLocaleLowerCase(locale);
  for (let from = 0; ; ) {
    const index = haystack.indexOf(needle, from);
    if (index < 0) return -1;
    const before = text[index - 1] ?? ' ';
    const after = text[index + needle.length] ?? ' ';
    const startOk = noBoundary.has(locale) || endBoundaryOnly.has(locale) || !wordChar.test(before);
    const endOk = noBoundary.has(locale) || !wordChar.test(after);
    if (startOk && endOk) return index;
    from = index + 1;
  }
}

/**
 * Adds contextual links to an article's text blocks: the first mention of each topic
 * that has its own page in this language links to it, at most `max` links per page,
 * never to the page itself.
 */
export function linkArticleTexts(texts: string[], locale: string, currentPath: string, max = 5): LinkedSegment[][] {
  const matches: Array<{ block: number; start: number; end: number; href: string }> = [];
  for (const target of targets) {
    if (target.href === currentPath) continue;
    const terms = target.terms[locale];
    if (!terms) continue;
    let best: { block: number; start: number; end: number } | undefined;
    texts.forEach((text, block) => {
      for (const term of terms) {
        const start = findTerm(text, term, locale);
        if (start < 0) continue;
        if (!best || block < best.block || (block === best.block && start < best.start)) best = { block, start, end: start + term.length };
      }
    });
    if (best) matches.push({ ...best, href: `/${locale}${target.href}` });
  }
  matches.sort((a, b) => a.block - b.block || a.start - b.start);
  const chosen: typeof matches = [];
  for (const match of matches) {
    const previous = chosen[chosen.length - 1];
    if (previous && previous.block === match.block && match.start < previous.end) continue;
    if (chosen.length < max) chosen.push(match);
  }
  return texts.map((text, block) => {
    const segments: LinkedSegment[] = [];
    let cursor = 0;
    for (const match of chosen.filter((item) => item.block === block)) {
      if (match.start > cursor) segments.push(text.slice(cursor, match.start));
      segments.push({ text: text.slice(match.start, match.end), href: match.href });
      cursor = match.end;
    }
    if (cursor < text.length) segments.push(text.slice(cursor));
    return segments;
  });
}
