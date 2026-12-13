import Image from 'next/image';
import Link from 'next/link';
import { SiteConfig } from '@/lib/config';
import VisitorMap from '@/components/home/VisitorMap';

interface ProfileProps {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  features?: SiteConfig['features'];
  researchInterests?: string[];
}

export default function Profile({
  author,
  social,
  features,
  researchInterests,
}: ProfileProps) {
  return (
    <aside className="lg:sticky lg:top-20">
      {/* Portrait & Identity */}
      <div className="flex flex-row lg:flex-col items-center lg:items-start gap-5 lg:gap-4">
        <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-44 lg:h-44 flex-shrink-0 rounded-md overflow-hidden border border-neutral-200 bg-neutral-50">
          <Image
            src={author.avatar}
            alt={author.name}
            width={220}
            height={220}
            className="w-full h-full object-cover object-center"
            priority
          />
        </div>

        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-primary leading-snug">
            {author.name}
          </h1>
          <p className="text-sm text-sage font-medium mt-1">{author.title}</p>
          <p className="text-sm text-neutral-600 mt-0.5 leading-snug">{author.institution}</p>
          {author.secondary_affiliation && (
            <p className="text-sm text-neutral-600 mt-0.5 leading-snug">
              {author.secondary_affiliation}
            </p>
          )}
        </div>
      </div>

      {/* Location & Contact — plain typography, no icons */}
      <div className="mt-5 pt-4 border-t border-neutral-200 space-y-2 text-sm text-neutral-700">
        {social.location && (
          <p className="text-neutral-500 text-[13.5px]">{social.location}</p>
        )}

        {social.email && (
          <p>
            <a
              href={`mailto:${social.email}`}
              className="text-accent hover:text-accent-dark hover:underline break-all text-[13px] leading-snug"
            >
              {social.email}
            </a>
          </p>
        )}

        <ul className="pt-1 flex flex-wrap lg:flex-col gap-x-4 gap-y-1.5 text-sm">
          {social.google_scholar && (
            <li>
              <a
                href={social.google_scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-700 hover:text-accent hover:underline"
              >
                Google Scholar
              </a>
            </li>
          )}

          {social.github && (
            <li>
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-700 hover:text-accent hover:underline"
              >
                GitHub
              </a>
            </li>
          )}

          {social.linkedin && (
            <li>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-700 hover:text-accent hover:underline"
              >
                LinkedIn
              </a>
            </li>
          )}

          {social.cv && (
            <li className="inline-flex items-center gap-1.5">
              <Link href={social.cv} className="text-neutral-700 hover:text-accent hover:underline">
                CV
              </Link>
              <span className="text-neutral-300" aria-hidden="true">/</span>
              <a
                href="/Bohan_Li_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-700 hover:text-accent hover:underline"
              >
                PDF
              </a>
            </li>
          )}
        </ul>
      </div>

      {/* Research Interests */}
      {researchInterests && researchInterests.length > 0 && (
        <div className="mt-5 pt-4 border-t border-neutral-200">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-sage mb-2">
            Research Interests
          </h2>
          <ul className="space-y-1 text-sm text-neutral-700">
            {researchInterests.map((interest, index) => (
              <li key={index} className="flex items-baseline gap-2">
                <span className="text-clay text-xs" aria-hidden="true">–</span>
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Compact Visitor Map */}
      <VisitorMap
        scriptSrc={features?.visitor_map_src}
        clustrmapsId={features?.clustrmaps_id}
      />
    </aside>
  );
}
