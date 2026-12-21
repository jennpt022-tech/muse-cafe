import { CAFE_INFO, type PageId } from '../data/kafiData';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer id="footer" className="border-t border-sand/15 mt-auto">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-6 flex flex-wrap justify-between items-center gap-4 font-mono text-xs text-sand/70 tabular-nums">
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
          className="hover:text-apricot transition-colors"
        >
          {CAFE_INFO.footerLeft}
        </a>
        <span>{CAFE_INFO.footerRight}</span>
      </div>
    </footer>
  );
}
