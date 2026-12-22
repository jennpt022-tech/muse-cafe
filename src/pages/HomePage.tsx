import { CafeImage } from '../components/CafeImage';
import { FaqSection } from '../components/FaqSection';
import {
  HOUSE_FAVORITES,
  IMAGES,
  PAGE_PATHS,
  type MenuCategory,
  type PageId,
} from '../data/museData';
import { PAGE_FAQS } from '../data/seoData';

interface HomePageProps {
  onNavigate: (page: PageId, category?: MenuCategory) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div id="lookbook" className="flex flex-col gap-12">
      <section className="flex flex-col items-center text-center gap-6">
        <span className="font-mono text-xs uppercase tracking-widest text-apricot">
          Muse Cafe · Kalyan West · Open Till 11:30 PM
        </span>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-balance leading-[1.1]">
          Good coffee. Late nights.
        </h1>
        <p className="text-base text-sand/80 max-w-xl text-pretty leading-relaxed">
          A cozy cafe in Kalyan for specialty coffee, whisked matcha, fresh
          plates, and unhurried patio evenings near Birla College.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={PAGE_PATHS.menu}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('menu', 'all');
            }}
            className="bg-terracotta text-charcoal font-semibold text-sm px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-terracotta/90 transition-colors whitespace-nowrap"
          >
            View Menu
          </a>
          <a
            href={PAGE_PATHS['book-a-table']}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('book-a-table');
            }}
            className="border border-sand/40 text-sand font-semibold text-sm px-6 py-3 min-h-[44px] inline-flex items-center justify-center rounded-full hover:bg-surface transition-colors whitespace-nowrap"
          >
            Reserve
          </a>
        </div>

        <div className="w-full h-80 md:h-[420px] rounded-3xl overflow-hidden border border-sand/20 mt-2 bg-surface">
          <CafeImage
            src={IMAGES.eveningPatio.src}
            alt={IMAGES.eveningPatio.alt}
            width={IMAGES.eveningPatio.width}
            height={IMAGES.eveningPatio.height}
            className="w-full h-full object-cover"
            fallbackTitle="Muse Cafe Evening Patio"
            eager
          />
        </div>
      </section>

      <section
        id="photo-grid"
        aria-labelledby="house-favorites-heading"
        className="flex flex-col gap-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-sand/15 pb-3">
          <h2
            id="house-favorites-heading"
            className="font-headline text-2xl font-bold text-sand"
          >
            House Favorites at Muse Cafe
          </h2>
          <a
            href={PAGE_PATHS.menu}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('menu', 'all');
            }}
            className="text-sm font-medium text-apricot hover:underline underline-offset-4"
          >
            Explore full Kalyan cafe menu
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HOUSE_FAVORITES.map((item) => (
            <a
              key={item.id}
              href={`${PAGE_PATHS.menu}?category=${item.category}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('menu', item.category);
              }}
              className="group text-left bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-2 hover:border-apricot/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center justify-between gap-4 w-full">
                <h3 className="font-headline text-xl font-semibold text-sand group-hover:text-apricot transition-colors">
                  {item.name}
                </h3>
                <span className="font-mono text-sm font-semibold text-apricot tabular-nums shrink-0">
                  {item.price}
                </span>
              </div>
              <p className="text-sm text-sand/75 leading-relaxed">
                {item.description}
              </p>
            </a>
          ))}
        </div>

        <p className="text-sm text-sand/75 pt-2 text-pretty">
          Planning a quiet work session or evening meetup? Read our{' '}
          <a
            href={PAGE_PATHS.blog}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog');
            }}
            className="text-apricot hover:underline underline-offset-4"
          >
            Kalyan coffee and cafe guides
          </a>
          , learn{' '}
          <a
            href={PAGE_PATHS.about}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="text-apricot hover:underline underline-offset-4"
          >
            our story behind Muse Cafe
          </a>
          , or check{' '}
          <a
            href={PAGE_PATHS.contact}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="text-apricot hover:underline underline-offset-4"
          >
            directions and opening hours in Kalyan West
          </a>
          .
        </p>
      </section>

      <FaqSection
        id="home-faq"
        heading="What should you know before visiting Muse Cafe in Kalyan?"
        items={PAGE_FAQS.home ?? []}
      />
    </div>
  );
}
