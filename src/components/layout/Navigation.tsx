'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { SiteConfig } from '@/lib/config';

interface NavigationProps {
  items: SiteConfig['navigation'];
  siteTitle: string;
}

export default function Navigation({ items, siteTitle }: NavigationProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-background/95 border-b border-neutral-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          <Link
            href="/"
            className="text-base font-semibold tracking-tight text-primary hover:text-accent transition-colors"
          >
            {siteTitle}
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center space-x-6">
            {items.map((item) => {
              const isSection = item.type === 'section';
              const isHome = pathname === '/';
              const isPageActive =
                item.type === 'page' &&
                (item.href === '/' ? isHome : pathname.startsWith(item.href));

              const linkClass = cn(
                'text-sm transition-colors',
                isPageActive
                  ? 'font-medium text-primary underline decoration-clay decoration-2 underline-offset-4'
                  : 'text-neutral-600 hover:text-accent'
              );

              if (isSection && isHome) {
                return (
                  <a key={item.title} href={`#${item.target}`} className={linkClass}>
                    {item.title}
                  </a>
                );
              }

              return (
                <Link key={item.title} href={item.href} className={linkClass}>
                  {item.title}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button (plain text, no heavy icon chrome) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden text-sm text-neutral-600 hover:text-primary px-2 py-1"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-neutral-200 bg-background px-4 py-2 space-y-1"
        >
          {items.map((item) => {
            const isSection = item.type === 'section';
            const isHome = pathname === '/';
            const isPageActive =
              item.type === 'page' &&
              (item.href === '/' ? isHome : pathname.startsWith(item.href));

            const linkClass = cn(
              'block py-1.5 text-sm',
              isPageActive ? 'font-medium text-primary' : 'text-neutral-700 hover:text-primary'
            );

            if (isSection && isHome) {
              return (
                <a
                  key={item.title}
                  href={`#${item.target}`}
                  onClick={() => setMobileOpen(false)}
                  className={linkClass}
                >
                  {item.title}
                </a>
              );
            }

            return (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={linkClass}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
