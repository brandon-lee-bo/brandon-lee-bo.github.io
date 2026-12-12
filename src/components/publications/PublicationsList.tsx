'use client';

import { useState, useMemo } from 'react';
import { Publication } from '@/types/publication';
import { PublicationPageConfig } from '@/types/page';
import { PublicationEntry } from '@/components/home/SelectedPublications';

interface PublicationsListProps {
  config: PublicationPageConfig;
  publications: Publication[];
  embedded?: boolean;
}

export default function PublicationsList({
  config,
  publications,
  embedded = false,
}: PublicationsListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPublications = useMemo(() => {
    if (!searchQuery.trim()) return publications;
    const q = searchQuery.toLowerCase();
    return publications.filter(
      (pub) =>
        pub.title.toLowerCase().includes(q) ||
        pub.authors.some((author) => author.name.toLowerCase().includes(q)) ||
        pub.journal?.toLowerCase().includes(q) ||
        pub.conference?.toLowerCase().includes(q)
    );
  }, [publications, searchQuery]);

  const hasMarkers = publications.some((pub) =>
    pub.authors.some((a) => a.isCoAuthor || a.isCorresponding)
  );

  return (
    <div>
      <div className="pb-3 mb-4 border-b border-neutral-200">
        <h1 className={`${embedded ? 'text-xl' : 'text-2xl'} font-semibold tracking-tight text-primary`}>
          {config.title}
        </h1>
        {config.description && (
          <p className="text-sm text-neutral-600 mt-1">{config.description}</p>
        )}
        {hasMarkers && (
          <p className="text-xs text-neutral-500 mt-2">
            † Equal contribution · * Corresponding author
          </p>
        )}
      </div>

      {publications.length > 5 && (
        <div className="mb-6">
          <input
            type="text"
            placeholder="Filter publications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-sm px-3 py-1.5 text-sm rounded border border-neutral-300 bg-white focus:outline-none focus:border-accent"
          />
        </div>
      )}

      {filteredPublications.length === 0 ? (
        <p className="text-sm text-neutral-500 py-6">No matching publications found.</p>
      ) : (
        <div>
          {filteredPublications.map((pub) => (
            <PublicationEntry key={pub.id} pub={pub} />
          ))}
        </div>
      )}
    </div>
  );
}
