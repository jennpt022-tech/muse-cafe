import { PAGE_PATHS, type PageId } from '../data/museData';

interface NotFoundPageProps {
  onNavigate: (page: PageId) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="flex flex-col items-center justify-center text-center gap-6 py-16 md:py-24">
      <span className="font-mono text-xs uppercase tracking-widest text-apricot">
        404 · Page Not Found
      </span>
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-balance leading-[1.1]">
        Looks like this table is empty.
      </h1>
      <p className="text-base text-sand/80 max-w-md text-pretty leading-relaxed">
        The page you were looking for may have moved. Head back to Muse Cafe in
        Kalyan to explore our menu, coffee guides, or reserve a table.
      </p>

      <nav
        aria-label="Recovery navigation"
        className="flex flex-wrap justify-center gap-3 pt-2"
      >
        <a
          href={PAGE_PATHS.home}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="bg-terracotta text-charcoal font-semibold text-sm px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-terracotta/90 transition-colors whitespace-nowrap"
        >
          Back to Home
        </a>
        <a
          href={PAGE_PATHS.menu}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('menu');
          }}
          className="border border-sand/40 text-sand font-semibold text-sm px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-surface transition-colors whitespace-nowrap"
        >
          View Menu
        </a>
        <a
          href={PAGE_PATHS.blog}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('blog');
          }}
          className="border border-sand/40 text-sand font-semibold text-sm px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-surface transition-colors whitespace-nowrap"
        >
          Read Blog
        </a>
        <a
          href={PAGE_PATHS['book-a-table']}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('book-a-table');
          }}
          className="bg-apricot text-charcoal font-semibold text-sm px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-apricot/90 transition-colors whitespace-nowrap"
        >
          Book a Table
        </a>
      </nav>
    </section>
  );
}
