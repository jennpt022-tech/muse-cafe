import { CAFE_INFO, PAGE_PATHS, type PageId } from '../data/museData';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer id="footer" className="border-t border-sand/15 mt-auto">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-6 flex flex-wrap justify-between items-center gap-4 font-mono text-xs text-sand/70 tabular-nums">
        <a
          href={PAGE_PATHS.contact}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
          className="hover:text-apricot transition-colors"
        >
          {CAFE_INFO.footerLeft}
        </a>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href={PAGE_PATHS.menu}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('menu');
            }}
            className="hover:text-apricot transition-colors"
          >
            Cafe Menu
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={PAGE_PATHS.blog}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog');
            }}
            className="hover:text-apricot transition-colors"
          >
            Coffee Blog
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={CAFE_INFO.socialHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-apricot transition-colors"
          >
            {CAFE_INFO.footerRight}
          </a>
        </div>
      </div>
    </footer>
  );
}
