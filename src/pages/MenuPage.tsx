import { CafeImage } from '../components/CafeImage';
import {
  IMAGES,
  MENU_SECTIONS,
  MENU_TABS,
  type MenuCategory,
} from '../data/kafiData';

interface MenuPageProps {
  activeCategory: MenuCategory;
  onCategoryChange: (category: MenuCategory) => void;
}

export function MenuPage({ activeCategory, onCategoryChange }: MenuPageProps) {
  const visibleSections =
    activeCategory === 'all'
      ? MENU_SECTIONS
      : MENU_SECTIONS.filter((section) => section.id === activeCategory);

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-apricot">
            All-Day Menu · Kalyan West
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-balance leading-[1.1]">
            Poured &amp; plated fresh.
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap gap-2"
        >
          {MENU_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab.id)}
                className={`font-semibold text-sm px-4 py-2 min-h-[40px] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-terracotta text-charcoal'
                    : 'bg-surface text-sand border border-sand/15 hover:border-apricot/40'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="w-full h-72 rounded-3xl overflow-hidden border border-sand/20 bg-surface">
        <CafeImage
          src={IMAGES.icedDuo}
          alt="Iced coffee and ceremonial matcha latte at Kafi House"
          className="w-full h-full object-cover"
          fallbackTitle="Iced Coffee & Matcha Bar"
          eager
        />
      </div>

      <div className="flex flex-col gap-10">
        {visibleSections.map((section) => (
          <section
            key={section.id}
            aria-labelledby={`menu-${section.id}`}
            className="flex flex-col gap-4"
          >
            <h2
              id={`menu-${section.id}`}
              className="font-headline text-2xl font-bold border-b border-sand/15 pb-3"
            >
              {section.title}
            </h2>
            <div
              className={`grid grid-cols-1 gap-4 ${
                section.columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {section.items.map((item) => (
                <article
                  key={item.id}
                  className="bg-surface rounded-2xl p-5 border border-sand/15 flex justify-between items-baseline gap-4 hover:border-sand/30 transition-colors"
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-semibold text-sand">{item.name}</h3>
                    <p className="text-sm text-sand/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-apricot tabular-nums shrink-0">
                    {item.price}
                  </span>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
