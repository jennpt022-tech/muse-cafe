import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CafeImage } from '../components/CafeImage';
import {
  BLOG_ARTICLES,
  IMAGES,
  PAGE_PATHS,
  type BlogArticle,
  type MenuCategory,
  type PageId,
} from '../data/museData';

interface BlogPageProps {
  onNavigate: (page: PageId, category?: MenuCategory) => void;
}

export function BlogPage({ onNavigate }: BlogPageProps) {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null
  );

  useEffect(() => {
    if (!selectedArticle) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedArticle]);

  const featured = BLOG_ARTICLES.find((a) => a.featured) ?? BLOG_ARTICLES[0];
  const rest = BLOG_ARTICLES.filter((a) => a.id !== featured.id);

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3">
        <span className="font-mono text-xs uppercase tracking-widest text-apricot">
          The Muse Cafe Journal
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1]">
          Brew notes &amp; cafe guides in Kalyan.
        </h1>
      </section>

      <article
        role="button"
        tabIndex={0}
        onClick={() => setSelectedArticle(featured)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSelectedArticle(featured);
          }
        }}
        className="group bg-surface rounded-3xl border border-sand/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-apricot/40 transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-apricot"
      >
        <div className="lg:col-span-6 h-72 lg:h-full lg:min-h-[340px] bg-charcoal">
          <CafeImage
            src={featured.image?.src ?? IMAGES.berryMatcha.src}
            alt={featured.image?.alt ?? featured.title}
            width={featured.image?.width ?? IMAGES.berryMatcha.width}
            height={featured.image?.height ?? IMAGES.berryMatcha.height}
            className="w-full h-full object-cover"
            fallbackTitle="Berry Matcha at Muse Cafe"
            eager
          />
        </div>
        <div className="lg:col-span-6 p-8 flex flex-col justify-center gap-4">
          <span className="font-mono text-xs text-apricot uppercase tracking-wider">
            {featured.category} · {featured.readTime}
          </span>
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-balance group-hover:text-apricot transition-colors">
            {featured.title}
          </h2>
          <p className="text-sm text-sand/80 text-pretty leading-relaxed">
            {featured.excerpt}
          </p>
        </div>
      </article>

      <section
        aria-labelledby="more-guides-heading"
        className="flex flex-col gap-5"
      >
        <h2
          id="more-guides-heading"
          className="font-headline text-2xl font-bold border-b border-sand/15 pb-3"
        >
          More Coffee, Date-Night &amp; Hangout Guides
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => setSelectedArticle(article)}
              className="group text-left bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-2 hover:border-apricot/40 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span className="font-mono text-xs text-apricot">
                {article.category} · {article.readTime}
              </span>
              <h3 className="font-headline text-xl font-bold text-sand group-hover:text-apricot transition-colors">
                {article.title}
              </h3>
              <p className="text-sm text-sand/75 text-pretty leading-relaxed">
                {article.excerpt}
              </p>
            </button>
          ))}
        </div>
      </section>

      <p className="text-sm text-sand/75 text-pretty">
        Ready to try our pours in person? Browse the{' '}
        <a
          href={PAGE_PATHS.menu}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('menu', 'all');
          }}
          className="text-apricot hover:underline underline-offset-4"
        >
          Muse Cafe menu in Kalyan
        </a>{' '}
        or{' '}
        <a
          href={PAGE_PATHS['book-a-table']}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('book-a-table');
          }}
          className="text-apricot hover:underline underline-offset-4"
        >
          book a table for brunch or evening coffee
        </a>
        .
      </p>

      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal/85 backdrop-blur-sm"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-surface border border-sand/20 rounded-3xl p-6 sm:p-8 flex flex-col gap-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-apricot">
                  {selectedArticle.category} · {selectedArticle.readTime}
                </span>
                <h2
                  id="article-modal-title"
                  className="font-headline text-2xl sm:text-3xl font-bold text-balance text-sand"
                >
                  {selectedArticle.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-sand/20 text-sand/80 hover:text-sand hover:bg-charcoal transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedArticle.image && (
              <div className="w-full h-60 rounded-2xl overflow-hidden border border-sand/15 bg-charcoal">
                <CafeImage
                  src={selectedArticle.image.src}
                  alt={selectedArticle.image.alt}
                  width={selectedArticle.image.width}
                  height={selectedArticle.image.height}
                  className="w-full h-full object-cover"
                  fallbackTitle={selectedArticle.title}
                />
              </div>
            )}

            <div className="flex flex-col gap-4 text-sm sm:text-base text-sand/85 leading-relaxed">
              {selectedArticle.body.map((paragraph, idx) => (
                <p key={idx} className="text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t border-sand/15 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {selectedArticle.notes.map((note) => (
                <div key={note.label} className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-apricot uppercase">
                    {note.label}
                  </span>
                  <span className="text-sm text-sand font-medium tabular-nums">
                    {note.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  const page = selectedArticle.relatedPage;
                  const cat = selectedArticle.relatedCategory;
                  setSelectedArticle(null);
                  onNavigate(page, cat);
                }}
                className="bg-terracotta text-charcoal font-semibold text-sm px-5 py-2.5 min-h-[42px] rounded-full hover:bg-terracotta/90 transition-colors cursor-pointer"
              >
                {selectedArticle.relatedCta}
              </button>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="border border-sand/30 text-sand font-semibold text-sm px-5 py-2.5 min-h-[42px] rounded-full hover:bg-charcoal transition-colors cursor-pointer"
              >
                Back to Journal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
