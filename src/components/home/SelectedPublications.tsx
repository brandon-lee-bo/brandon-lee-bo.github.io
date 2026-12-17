'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';
import { Publication } from '@/types/publication';
import { cn } from '@/lib/utils';

interface PublicationItemProps {
  pub: Publication;
}

export function PublicationEntry({ pub }: PublicationItemProps) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);

  useEffect(() => {
    if (!showLightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowLightbox(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showLightbox]);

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
    <article className="py-5 first:pt-2 border-b border-neutral-200 last:border-b-0">
      <div
        className={cn(
          'grid gap-6 items-start',
          pub.preview ? 'md:grid-cols-[minmax(230px,2fr)_minmax(0,3fr)]' : ''
        )}
      >
        {pub.preview && (
          <div className="relative pl-1.5">
            <button
              type="button"
              onClick={() => setShowLightbox(true)}
              className="group relative block w-full text-left cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={`Enlarge figure for ${pub.title}`}
            >
              {pub.badge && (
                <span className="absolute top-2.5 -left-1.5 z-10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white bg-accent-dark shadow-sm rounded-[2px] pointer-events-none">
                  {pub.badge}
                </span>
              )}
              <div className="relative aspect-[4/3] overflow-hidden border border-neutral-200 bg-white shadow-[2px_3px_10px_rgba(38,40,42,0.08)] transition-all duration-300 group-hover:shadow-[4px_8px_18px_rgba(38,40,42,0.16)] group-hover:border-accent/60">
                <Image
                  src={`/papers/${pub.preview}`}
                  alt={pub.title}
                  fill
                  className="object-contain p-1.5 transition-transform duration-300 ease-out group-hover:scale-[1.06]"
                  sizes="(max-width: 768px) 100vw, 40vw"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 right-2 flex items-center justify-center w-7 h-7 rounded-full bg-primary/75 text-white opacity-0 scale-90 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          </div>
        )}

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
      </div>

      {showLightbox && pub.preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pub.title}
          onClick={() => setShowLightbox(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-[2px] p-4 sm:p-8 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-white rounded-sm shadow-2xl p-3 sm:p-5 cursor-default"
          >
            <button
              type="button"
              onClick={() => setShowLightbox(false)}
              aria-label="Close enlarged figure"
              className="absolute -top-3.5 -right-3.5 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white shadow-md hover:bg-accent-dark cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center justify-center max-h-[80vh] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/papers/${pub.preview}`}
                alt={pub.title}
                className="max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>
            <p className="mt-3 text-center text-xs sm:text-sm text-neutral-600">
              {pub.badge ? `[${pub.badge}] ` : ''}
              {pub.title}
            </p>
          </div>
        </div>
      )}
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
