import { advisoryUpdated, officialSources, type AdvisoryCopy, type SourceKey } from '@/lib/advisory';

export function SourceNotes({ copy, sources, locale, updated = false, updatedDate = advisoryUpdated }: {
  copy: AdvisoryCopy;
  sources: readonly SourceKey[];
  locale: string;
  updated?: boolean;
  updatedDate?: string;
}) {
  return (
    <aside className="mt-10 border-t border-navy/10 pt-6 text-sm leading-relaxed text-charcoal/80">
      <h2 className="font-serif text-xl font-semibold text-navy">{copy.labels[0]}</h2>
      <ul className="mt-2 grid sm:mt-3 sm:gap-y-1">
        {sources.map((key) => (
          <li key={key}>
            <a href={officialSources[key].url} lang="en" className="inline-block py-2.5 sm:py-1 underline decoration-gold/60 underline-offset-4 hover:text-navy">
              {officialSources[key].title}
            </a>
          </li>
        ))}
      </ul>
      {updated && (
        <p className="mt-4">
          {copy.labels[1]}:{' '}
          <time dateTime={updatedDate}>
            {new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(updatedDate))}
          </time>
        </p>
      )}
    </aside>
  );
}
