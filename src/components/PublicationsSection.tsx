import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useState } from 'react';
import { publications, researchAreas, type Publication } from '@/data/publications';

const OWN_LAST_NAME = 'Linhardt';
const OWN_FULL_NAME = 'Lorenz Linhardt';
// Shown when no publication is marked as selected in the CSV
const FALLBACK_COUNT = 5;

const selectedPublications = publications.some((p) => p.selected)
  ? publications.filter((p) => p.selected)
  : publications.slice(0, FALLBACK_COUNT);

// "Last, First" -> "First Last"
const displayName = (author: string) => {
  const [last, first] = author.split(',').map((s) => s.trim());
  return first ? `${first} ${last}` : last;
};

const isOwnName = (author: string) => author.split(',')[0].trim() === OWN_LAST_NAME;

const toBibTeX = (pub: Publication) => {
  const ascii = (s: string) => s.normalize('NFD').replace(/[^\w]/g, '');
  const firstAuthor = ascii(pub.authors[0]?.split(',')[0] || 'anon').toLowerCase();
  const firstWord = ascii(pub.title.split(/\s+/)[0] || '').toLowerCase();
  const isProceedings = /conference|proceedings|workshop|symposium|advances in/i.test(pub.venue) && !pub.volume;
  const doi = pub.link?.match(/doi\.org\/(.+)$/)?.[1];

  const fields: [string, string | undefined][] = [
    ['title', `{${pub.title}}`],
    ['author', pub.authors.join(' and ')],
    [isProceedings ? 'booktitle' : 'journal', pub.venue],
    ['volume', pub.volume],
    ['number', pub.number],
    ['pages', pub.pages?.replace('-', '--')],
    ['year', String(pub.year)],
    ['publisher', pub.publisher],
    ['doi', doi],
    ['url', doi ? undefined : pub.link],
  ];
  const body = fields
    .filter(([, value]) => value)
    .map(([key, value]) => `  ${key} = {${value}}`)
    .join(',\n');
  return `@${isProceedings ? 'inproceedings' : 'article'}{${firstAuthor}${pub.year}${firstWord},\n${body}\n}`;
};

const Authors = ({ authors }: { authors: string[] }) => {
  // Scholar exports truncate long author lists; make sure the own name still appears
  const includesOwn = authors.some(isOwnName);
  return (
    <>
      {authors.map((author, i) => (
        <span key={i}>
          {i > 0 && ', '}
          {isOwnName(author) ? (
            <strong className="font-semibold text-warmBrown-900">{displayName(author)}</strong>
          ) : (
            displayName(author)
          )}
        </span>
      ))}
      {!includesOwn && (
        <>
          , …, <strong className="font-semibold text-warmBrown-900">{OWN_FULL_NAME}</strong>, …
        </>
      )}
    </>
  );
};

// Rendered as [pdf] [code] [bibtex]
const actionClass =
  "text-xs no-underline text-warmBrown hover:text-warmBrown-900 before:content-['['] after:content-[']'] before:text-warmBrown/60 after:text-warmBrown/60 [&>span]:hover:underline [&>span]:underline-offset-2";

const VenueTag = ({ pub }: { pub: Publication }) => {
  if (!pub.short) return null;
  const label = pub.type === 'Workshop' && !/workshop/i.test(pub.short) ? `${pub.short} Workshop` : pub.short;
  // Peer-reviewed main venues are filled, workshops and preprints outlined
  const style =
    pub.type === 'Conference' || pub.type === 'Journal'
      ? 'bg-warmBrown text-warmPaper border-warmBrown'
      : 'text-warmBrown border-warmBrown/50';
  return (
    <span
      title={pub.type}
      className={`inline-block mr-2 px-1.5 py-px text-[11px] leading-4 font-semibold border rounded-sm align-[1px] whitespace-nowrap ${style}`}
    >
      {label}
    </span>
  );
};

const PublicationItem = ({ pub, showYear }: { pub: Publication; showYear: boolean }) => {
  const [copied, setCopied] = useState(false);

  const copyBibTeX = async () => {
    try {
      await navigator.clipboard.writeText(toBibTeX(pub));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy BibTeX:', toBibTeX(pub));
    }
  };

  return (
    <div className="border-l-4 border-warmBrown/20 pl-4">
      <h3 className="font-semibold text-warmBrown text-lg mb-2">
        {pub.link ? (
          <a href={pub.link} target="_blank" rel="noopener noreferrer">{pub.title}</a>
        ) : (
          pub.title
        )}
      </h3>
      <p className="text-warmBrown-700/90 text-sm mb-1">
        <Authors authors={pub.authors} />
      </p>
      <p className="text-warmBrown/90 text-sm mb-2">
        <VenueTag pub={pub} />
        {pub.venue}
        {showYear && ` • ${pub.year}`}
      </p>
      <div className="flex flex-wrap gap-3">
        {pub.pdf && (
          <a href={pub.pdf} target="_blank" rel="noopener noreferrer" className={actionClass}><span>pdf</span></a>
        )}
        {pub.code && (
          <a href={pub.code} target="_blank" rel="noopener noreferrer" className={actionClass}><span>code</span></a>
        )}
        <button type="button" onClick={copyBibTeX} className={actionClass}>
          <span>{copied ? 'copied!' : 'bibtex'}</span>
        </button>
      </div>
    </div>
  );
};

const GroupedByYear = ({ items }: { items: Publication[] }) => {
  const years = [...new Set(items.map((p) => p.year))];
  return (
    <>
      {years.map((year) => (
        <section key={year} aria-label={String(year)}>
          <h3 className="text-sm font-semibold text-warmBrown/90 border-b border-warmBrown/20 pb-1 mb-4">{year}</h3>
          <div className="space-y-6">
            {items
              .filter((p) => p.year === year)
              .map((pub) => (
                <PublicationItem key={pub.title} pub={pub} showYear={false} />
              ))}
          </div>
        </section>
      ))}
    </>
  );
};

interface PublicationsSectionProps {
  topic: string | null;
  onTopicChange: (topic: string | null) => void;
}

const PublicationsSection = ({ topic, onTopicChange }: PublicationsSectionProps) => {
  const [showAllState, setShowAll] = useState(false);
  // Choosing a research area always shows the full (filtered) list
  const showAll = showAllState || topic !== null;
  const hasMore = publications.length > selectedPublications.length;
  const filtered = topic ? publications.filter((p) => p.topics.includes(topic)) : publications;

  const showSelected = () => {
    setShowAll(false);
    onTopicChange(null);
  };

  const tabClass = (active: boolean) =>
    `px-1 py-0.5 border-b-2 transition-colors ${
      active ? 'border-warmBrown text-warmBrown-900 font-semibold' : 'border-transparent text-warmBrown hover:border-warmBrown/40'
    }`;

  const chipClass = (active: boolean) =>
    `px-2 py-0.5 text-xs border rounded-sm transition-colors ${
      active
        ? 'bg-warmBrown text-warmPaper border-warmBrown'
        : 'text-warmBrown border-warmBrown/30 hover:border-warmBrown'
    }`;

  return (
    <Card id="publications" className="bg-warmSurface/80 border-warmBrown/20 scroll-mt-4">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
        <CardTitle className="text-2xl text-warmBrown font-mono">Publications</CardTitle>
        {hasMore && (
          <div className="flex gap-4 text-sm" role="group" aria-label="Publication view">
            <button type="button" className={tabClass(!showAll)} aria-pressed={!showAll} onClick={showSelected}>
              Selected
            </button>
            <button type="button" className={tabClass(showAll)} aria-pressed={showAll} onClick={() => setShowAll(true)}>
              All ({publications.length})
            </button>
          </div>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {showAll && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by research area">
              <button type="button" className={chipClass(topic === null)} aria-pressed={topic === null} onClick={() => onTopicChange(null)}>
                All areas
              </button>
              {researchAreas.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  className={chipClass(topic === area.id)}
                  aria-pressed={topic === area.id}
                  onClick={() => onTopicChange(topic === area.id ? null : area.id)}
                >
                  {area.title}
                </button>
              ))}
            </div>
          )}
          {showAll ? (
            <GroupedByYear items={filtered} />
          ) : (
            selectedPublications.map((pub) => <PublicationItem key={pub.title} pub={pub} showYear />)
          )}
          {hasMore && (
            <button
              type="button"
              onClick={() => (showAll ? showSelected() : setShowAll(true))}
              aria-expanded={showAll}
              className="w-full py-2 text-sm text-left text-warmBrown hover:text-warmBrown-900 border-t-2 border-warmBrown/20 hover:border-warmBrown/60 transition-colors"
            >
              {showAll ? '↑ show selected only' : `↓ show all ${publications.length} publications`}
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default PublicationsSection;
