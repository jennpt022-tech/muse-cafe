import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CAFE_INFO, PAGE_PATHS, type PageId } from '../data/museData';

interface SiteHeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: Exclude<PageId, 'not-found' | 'book-a-table'>; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'about', label: 'About Us' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Location & Contact' },
];

export function SiteHeader({ currentPage, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPage]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const isReservation = currentPage === 'book-a-table';

  return (
    <header className="border-b border-sand/15 bg-charcoal/95 sticky top-0 z-40 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-4 md:py-5 flex items-center justify-between gap-6">
        <a
          href={PAGE_PATHS.home}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-headline text-2xl font-bold text-sand whitespace-nowrap shrink-0 hover:text-apricot transition-colors"
        >
          {CAFE_INFO.wordmark}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-sand/80"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.id;
            return (
              <a
                key={link.id}
                href={PAGE_PATHS[link.id]}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-sand underline-offset-8 ${
                  active
                    ? 'text-apricot font-semibold hover:text-apricot underline decoration-apricot/60'
                    : 'hover:underline decoration-sand/30'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PAGE_PATHS['book-a-table']}
            aria-current={isReservation ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('book-a-table');
            }}
            className={`font-semibold text-sm px-5 py-2.5 min-h-[40px] inline-flex items-center justify-center rounded-full whitespace-nowrap shrink-0 transition-colors ${
              isReservation
                ? 'bg-terracotta text-charcoal hover:bg-terracotta/90'
                : 'bg-apricot text-charcoal hover:bg-apricot/90'
            }`}
          >
            Book a Table
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-sand/20 text-sand hover:bg-surface transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-sand/15 bg-charcoal px-6 py-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = currentPage === link.id;
            return (
              <a
                key={link.id}
                href={PAGE_PATHS[link.id]}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className={`py-3 px-3 rounded-xl text-base font-medium transition-colors min-h-[44px] flex items-center ${
                  active
                    ? 'bg-surface text-apricot font-semibold'
                    : 'text-sand/85 hover:bg-surface/70 hover:text-sand'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
