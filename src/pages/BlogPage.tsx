import { CafeImage } from '../components/CafeImage';
import { FaqSection } from '../components/FaqSection';
import {
  BLOG_ARTICLES,
  IMAGES,
  PAGE_PATHS,
  getBlogPostPath,
  type MenuCategory,
  type PageId,
} from '../data/museData';
import { PAGE_FAQS } from '../data/seoData';

interface BlogPageProps {
  onNavigate: (page: PageId, category?: MenuCategory) => void;
  onOpenPost: (slug: string) => void;
}

export function BlogPage({ onNavigate, onOpenPost }: BlogPageProps) {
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

      <a
        href={getBlogPostPath(featured.id)}
        onClick={(e) => {
          e.preventDefault();
          onOpenPost(featured.id);
        }}
        className="group bg-surface rounded-3xl border border-sand/15 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch hover:border-apricot/40 transition-colors"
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
          <h2 className="font-headline text-2xl sm:text-3xl font-bold text-balance text-sand group-hover:text-apricot transition-colors">
            {featured.title}
          </h2>
          <p className="text-sm text-sand/80 text-pretty leading-relaxed">
            {featured.excerpt}
          </p>
          <span className="text-sm font-medium text-apricot group-hover:underline underline-offset-4">
            Read full guide
          </span>
        </div>
      </a>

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
            <a
              key={article.id}
              href={getBlogPostPath(article.id)}
              onClick={(e) => {
                e.preventDefault();
                onOpenPost(article.id);
              }}
              className="group text-left bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-2 hover:border-apricot/40 hover:-translate-y-0.5 transition-all"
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
              <span className="text-xs font-medium text-apricot pt-1 group-hover:underline underline-offset-4 mt-auto">
                Read article
              </span>
            </a>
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
      <FaqSection
        id="blog-faq"
        heading="What will you find on the Muse Cafe Kalyan blog?"
        items={PAGE_FAQS.blog ?? []}
      />
    </div>
  );
}
