import { CafeImage } from '../components/CafeImage';
import {
  HOUSE_FAVORITES,
  IMAGES,
  type MenuCategory,
  type PageId,
} from '../data/kafiData';

interface HomePageProps {
  onNavigate: (page: PageId, category?: MenuCategory) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div id="lookbook" className="flex flex-col gap-12">
      <section className="flex flex-col items-center text-center gap-6">
        <span className="font-mono text-xs uppercase tracking-widest text-apricot">
          Kalyan West · Open Till 11:30 PM
        </span>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-balance leading-[1.1]">
          Good coffee. Late nights.
        </h1>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('menu', 'all')}
            className="bg-terracotta text-charcoal font-semibold text-sm px-6 py-3 min-h-[44px] rounded-full hover:bg-terracotta/90 transition-colors cursor-pointer whitespace-nowrap"
          >
            View Menu
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reservation')}
            className="border border-sand/40 text-sand font-semibold text-sm px-6 py-3 min-h-[44px] rounded-full hover:bg-surface transition-colors cursor-pointer whitespace-nowrap"
          >
            Reserve
          </button>
        </div>

        <div className="w-full h-80 md:h-[420px] rounded-3xl overflow-hidden border border-sand/20 mt-2 bg-surface">
          <CafeImage
            src={IMAGES.nightPatio}
            alt="Kafi House evening patio with warm fairy lights and palms"
            className="w-full h-full object-cover"
            fallbackTitle="Kafi House Evening Patio"
            eager
          />
        </div>
      </section>

      <section
        id="photo-grid"
        aria-label="House favorites"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {HOUSE_FAVORITES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate('menu', item.category)}
            className="group text-left bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-2 hover:border-apricot/40 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between gap-4 w-full">
              <h2 className="font-headline text-xl font-semibold text-sand group-hover:text-apricot transition-colors">
                {item.name}
              </h2>
              <span className="font-mono text-sm font-semibold text-apricot tabular-nums shrink-0">
                {item.price}
              </span>
            </div>
            <p className="text-sm text-sand/75 leading-relaxed">
              {item.description}
            </p>
          </button>
        ))}
      </section>
    </div>
  );
}
