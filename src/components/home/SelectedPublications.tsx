'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Publication } from '@/types/publication';
import { cn } from '@/lib/utils';

interface PublicationItemProps {
  pub: Publication;
}

export function PublicationEntry({ pub }: PublicationItemProps) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  const venueParts = [
    pub.journal || pub.conference,
    pub.volume ? `Vol. ${pub.volume}` : null,
    pub.issue ? `No. ${pub.issue}` : null,
    pub.pages ? `pp. ${pub.pages}` : null,
    pub.year ? `${pub.year}` : null,
  ].filter(Boolean);

  const handleCopyBibtex = () => {
    if (!pub.bibtex) return;
    navigator.clipboard.writeText(pub.bibtex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article className="py-4 first:pt-1 border-b border-neutral-200 last:border-b-0">
      <div
        className={cn(
          'grid gap-6 items-start',
          pub.preview ? 'lg:grid-cols-[minmax(0,3fr)_minmax(280px,2fr)]' : ''
        )}
      >
        <div className="min-w-0">
          <h3 className="text-[16px] font-semibold text-primary leading-snug mb-1.5">
            {pub.url ? (
              <a
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent hover:underline"
              >
                {pub.title}
              </a>
            ) : (
              pub.title
            )}
          </h3>

          <p className="text-sm text-neutral-700 leading-relaxed mb-1">
            {pub.authors.map((author, idx) => (
              <span key={idx}>
                <span
                  className={
                    author.isHighlighted
                      ? 'font-semibold text-primary underline decoration-clay/60 underline-offset-4'
                      : ''
                  }
                >
                  {author.name}
                </span>
                {author.isCoAuthor && <sup className="text-neutral-500">†</sup>}
                {author.isCorresponding && <sup className="text-neutral-500">*</sup>}
                {idx < pub.authors.length - 1 && ', '}
              </span>
            ))}
          </p>

          <p className="text-sm italic text-sage mb-2.5">
            {venueParts.join(', ')}
          </p>

          {pub.description && (
            <p className="text-sm text-neutral-600 leading-relaxed mb-3">
              {pub.description}
            </p>
          )}

          {/* Quiet inline academic links: PDF before Abstract and BibTeX */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {pub.pdfUrl && (
              <a
                href={pub.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-dark hover:underline"
              >
                [PDF]
              </a>
            )}
            {pub.abstract && (
              <button
                type="button"
                onClick={() => setShowAbstract((prev) => !prev)}
                className={cn(
                  'hover:underline cursor-pointer',
                  showAbstract ? 'text-primary font-medium underline' : 'text-accent hover:text-accent-dark'
                )}
              >
                [Abstract]
              </button>
            )}
            {pub.bibtex && (
              <button
                type="button"
                onClick={() => setShowBibtex((prev) => !prev)}
                className={cn(
                  'hover:underline cursor-pointer',
                  showBibtex ? 'text-primary font-medium underline' : 'text-accent hover:text-accent-dark'
                )}
              >
                [BibTeX]
              </button>
            )}
            {pub.code && (
              <a
                href={pub.code}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-dark hover:underline"
              >
                [Code]
              </a>
            )}
            {pub.doi && (
              <a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-accent-dark hover:underline"
              >
                [DOI]
              </a>
            )}
          </div>

          {showAbstract && pub.abstract && (
            <div className="mt-3 p-3.5 border-l-2 border-clay bg-sand text-sm text-neutral-700 leading-relaxed">
              {pub.abstract}
            </div>
          )}

          {showBibtex && pub.bibtex && (
            <div className="relative mt-3 p-3.5 border border-neutral-200 bg-sand">
              <pre className="text-xs text-neutral-700 overflow-x-auto whitespace-pre-wrap font-mono pr-14">
                {pub.bibtex}
              </pre>
              <button
                type="button"
                onClick={handleCopyBibtex}
                className="absolute top-2.5 right-2.5 text-xs text-accent hover:text-accent-dark hover:underline cursor-pointer"
                aria-label="Copy BibTeX"
              >
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          )}
        </div>

        {pub.preview && (
          <div className="lg:order-last">
            <div className="relative aspect-[4/3] overflow-hidden border border-neutral-200 bg-white">
              <Image
                src={`/papers/${pub.preview}`}
                alt={pub.title}
                fill
                className="object-contain p-1.5"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

interface SelectedPublicationsProps {
  id?: string;
  publications: Publication[];
  title?: string;
}

export default function SelectedPublications({
  id,
  publications,
  title = 'Publications',
}: SelectedPublicationsProps) {
  const hasMarkers = publications.some((pub) =>
    pub.authors.some((a) => a.isCoAuthor || a.isCorresponding)
  );

  return (
    <section id={id} className="scroll-mt-20">
      <div className="section-heading flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-xl font-semibold tracking-tight text-primary">{title}</h2>
        {hasMarkers && (
          <span className="text-xs text-neutral-500">
            † Equal contribution · * Corresponding author
          </span>
        )}
      </div>

      <div>
        {publications.map((pub) => (
          <PublicationEntry key={pub.id} pub={pub} />
        ))}
      </div>
    </section>
  );
}
