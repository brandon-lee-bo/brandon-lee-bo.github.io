import Link from 'next/link';

interface FooterProps {
  authorName?: string;
  lastUpdated?: string;
}

export default function Footer({ authorName = 'Bohan Li', lastUpdated }: FooterProps) {
  return (
    <footer className="border-t border-neutral-200 bg-white mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-neutral-500">
          <p>
            &copy; {new Date().getFullYear()} {authorName}
            {lastUpdated ? ` · Last updated ${lastUpdated}` : ''}
          </p>
          <div className="flex items-center gap-3 text-neutral-400">
            <Link href="/skills" className="hover:text-neutral-600 transition-colors">
              Skills
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/prompts" className="hover:text-neutral-600 transition-colors">
              Prompts
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/blog" className="hover:text-neutral-600 transition-colors">
              Notes
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
