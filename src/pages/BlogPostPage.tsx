import { ArrowLeft } from 'lucide-react';
import { CafeImage } from '../components/CafeImage';
import {
  BLOG_ARTICLES,
  PAGE_PATHS,
  getBlogPostPath,
  type BlogArticle,
  type MenuCategory,
  type PageId,
} from '../data/museData';

interface BlogPostPageProps {
  article: BlogArticle;
  onNavigate: (page: PageId, category?: MenuCategory) => void;
  onOpenPost: (slug: string) => void;
}

export function BlogPostPage({
  article,
  onNavigate,
  onOpenPost,
}: BlogPostPageProps) {
  const relatedPosts = BLOG_ARTICLES.filter((item) => item.id !== article.id).slice(
    0,
    3
  );

  return (
    <article className="flex flex-col gap-10">
      <div className="flex flex-col gap-5 max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-sand/70">
          <a
            href={PAGE_PATHS.home}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="hover:text-apricot transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={PAGE_PATHS.blog}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog');
            }}
            className="hover:text-apricot transition-colors"
          >
            Blog
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-sand/90 truncate max-w-[260px] sm:max-w-none">
            {article.category}
          </span>
        </nav>

        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-apricot">
            {article.category} · {article.readTime} · {article.publishedDate}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-balance leading-[1.12]">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-sand/80 leading-relaxed text-pretty">
            {article.excerpt}
          </p>
        </div>
      </div>

      {article.image && (
        <div className="w-full h-72 sm:h-96 md:h-[420px] rounded-3xl overflow-hidden border border-sand/20 bg-surface">
          <CafeImage
            src={article.image.src}
            alt={article.image.alt}
            width={article.image.width}
            height={article.image.height}
            className="w-full h-full object-cover"
            fallbackTitle={article.title}
            eager
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 flex flex-col gap-5 text-base sm:text-[17px] text-sand/85 leading-[1.75]">
          {article.body.map((paragraph, idx) => (
            <p key={idx} className="text-pretty">
              {paragraph}
            </p>
          ))}

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <a
              href={PAGE_PATHS[article.relatedPage]}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(article.relatedPage, article.relatedCategory);
              }}
              className="bg-terracotta text-charcoal font-semibold text-sm px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-terracotta/90 transition-colors whitespace-nowrap"
            >
              {article.relatedCta}
            </a>
            <a
              href={PAGE_PATHS.blog}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
              className="border border-sand/30 text-sand font-semibold text-sm px-5 py-3 min-h-[44px] inline-flex items-center gap-2 rounded-full hover:bg-surface transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              All guides
            </a>
          </div>
        </div>

        <aside className="lg:col-span-4 bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-4">
          <h2 className="font-headline text-xl font-bold text-sand">
            Quick Notes
          </h2>
          <dl className="flex flex-col gap-4">
            {article.notes.map((note) => (
              <div
                key={note.label}
                className="flex flex-col gap-1 border-t border-sand/10 pt-3 first:border-t-0 first:pt-0"
              >
                <dt className="font-mono text-xs uppercase tracking-wider text-apricot">
                  {note.label}
                </dt>
                <dd className="text-sm font-medium text-sand tabular-nums">
                  {note.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section
        aria-labelledby="more-from-journal"
        className="border-t border-sand/15 pt-10 flex flex-col gap-5"
      >
        <h2
          id="more-from-journal"
          className="font-headline text-2xl font-bold text-sand"
        >
          More from the Muse Cafe Journal
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedPosts.map((post) => (
            <a
              key={post.id}
              href={getBlogPostPath(post.id)}
              onClick={(e) => {
                e.preventDefault();
                onOpenPost(post.id);
              }}
              className="group text-left bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-2 hover:border-apricot/40 hover:-translate-y-0.5 transition-all"
            >
              <span className="font-mono text-xs text-apricot">
                {post.category} · {post.readTime}
              </span>
              <h3 className="font-headline text-lg font-bold text-sand group-hover:text-apricot transition-colors">
                {post.title}
              </h3>
              <p className="text-sm text-sand/75 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </a>
          ))}
        </div>
      </section>
    </article>
  );
}
