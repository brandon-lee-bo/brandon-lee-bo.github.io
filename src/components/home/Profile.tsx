import Image from 'next/image';
import Link from 'next/link';
import { FileText, GraduationCap, Mail, MapPin } from 'lucide-react';
import { SiteConfig } from '@/lib/config';
import VisitorMap from '@/components/home/VisitorMap';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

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

      {/* Location & Contact with crisp icons */}
      <div className="mt-5 pt-4 border-t border-neutral-200 space-y-2 text-sm text-neutral-700">
        {social.location && (
          <p className="flex items-center gap-2 text-neutral-500 text-[13.5px]">
            <MapPin className="w-4 h-4 flex-shrink-0 text-neutral-400" aria-hidden="true" />
            <span>{social.location}</span>
          </p>
        )}

        {social.email && (
          <p className="flex items-start gap-2">
            <Mail className="w-4 h-4 flex-shrink-0 text-accent mt-0.5" aria-hidden="true" />
            <a
              href={`mailto:${social.email}`}
              className="text-accent hover:text-accent-dark hover:underline break-all text-[13px] leading-snug"
            >
              {social.email}
            </a>
          </p>
        )}

        <ul className="pt-1 flex flex-wrap lg:flex-col gap-x-4 gap-y-2 text-sm">
          {social.google_scholar && (
            <li>
              <a
                href={social.google_scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-neutral-700 hover:text-accent hover:underline"
              >
                <GraduationCap
                  className="w-4 h-4 flex-shrink-0 text-accent group-hover:text-accent-dark transition-colors"
                  aria-hidden="true"
                />
                <span>Google Scholar</span>
              </a>
            </li>
          )}

          {social.github && (
            <li>
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-neutral-700 hover:text-accent hover:underline"
              >
                <GitHubIcon className="w-4 h-4 flex-shrink-0 text-accent group-hover:text-accent-dark transition-colors" />
                <span>GitHub</span>
              </a>
            </li>
          )}

          {social.linkedin && (
            <li>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-neutral-700 hover:text-accent hover:underline"
              >
                <LinkedInIcon className="w-4 h-4 flex-shrink-0 text-accent group-hover:text-accent-dark transition-colors" />
                <span>LinkedIn</span>
              </a>
            </li>
          )}

          {social.cv && (
            <li className="inline-flex items-center gap-2">
              <FileText className="w-4 h-4 flex-shrink-0 text-accent" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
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
              </span>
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
