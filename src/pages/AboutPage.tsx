import { CafeImage } from '../components/CafeImage';
import {
  IMAGES,
  STORY_PILLARS,
  type MenuCategory,
  type PageId,
} from '../data/kafiData';

interface AboutPageProps {
  onNavigate: (page: PageId, category?: MenuCategory) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col items-center text-center gap-6">
        <span className="font-mono text-xs uppercase tracking-widest text-apricot">
          Our Story · Kalyan West
        </span>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-balance leading-[1.1]">
          Not Bandra. Right here in Kalyan.
        </h1>
        <p className="text-base text-sand/80 max-w-prose text-pretty leading-relaxed">
          We opened Kafi House near Birla College so you never have to cross
          town for a proper V60 pourover, freshly whisked matcha, or
          scratch-baked sourdough.
        </p>

        <div className="w-full h-80 md:h-[400px] rounded-3xl overflow-hidden border border-sand/20 mt-2 bg-surface">
          <CafeImage
            src={IMAGES.archedPatio}
            alt="Arched entrance and palm patio at Kafi House"
            className="w-full h-full object-cover"
            fallbackTitle="Arched Patio Entrance"
            eager
          />
        </div>
      </section>

      <section
        aria-label="What we craft"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {STORY_PILLARS.map((pillar) => (
          <button
            key={pillar.title}
            type="button"
            onClick={() => onNavigate('menu', pillar.targetCategory)}
            className="group text-left bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-2 hover:border-apricot/40 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span className="font-mono text-xs text-apricot uppercase tracking-wider">
              {pillar.label}
            </span>
            <h2 className="font-headline text-xl font-bold text-sand group-hover:text-apricot transition-colors">
              {pillar.title}
            </h2>
            <p className="text-sm text-sand/75 text-pretty leading-relaxed">
              {pillar.description}
            </p>
          </button>
        ))}
      </section>
    </div>
  );
}
