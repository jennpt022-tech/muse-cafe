import { CafeImage } from '../components/CafeImage';
import { FaqSection } from '../components/FaqSection';
import {
  IMAGES,
  PAGE_PATHS,
  STORY_PILLARS,
  type MenuCategory,
  type PageId,
} from '../data/museData';
import { PAGE_FAQS } from '../data/seoData';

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
          We opened Muse Cafe near Birla College so you never have to cross town
          for a proper V60 pourover, freshly whisked matcha, or scratch-baked
          sourdough.
        </p>

        <div className="w-full h-80 md:h-[400px] rounded-3xl overflow-hidden border border-sand/20 mt-2 bg-surface">
          <CafeImage
            src={IMAGES.archedPatio.src}
            alt={IMAGES.archedPatio.alt}
            width={IMAGES.archedPatio.width}
            height={IMAGES.archedPatio.height}
            className="w-full h-full object-cover"
            fallbackTitle="Muse Cafe Arched Patio"
            eager
          />
        </div>
      </section>

      <section
        aria-labelledby="craft-pillars-heading"
        className="flex flex-col gap-5"
      >
        <h2
          id="craft-pillars-heading"
          className="font-headline text-2xl font-bold border-b border-sand/15 pb-3"
        >
          Built for Slow Mornings &amp; Community Hangouts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STORY_PILLARS.map((pillar) => (
            <a
              key={pillar.title}
              href={`${PAGE_PATHS.menu}?category=${pillar.targetCategory}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('menu', pillar.targetCategory);
              }}
              className="group text-left bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-2 hover:border-apricot/40 hover:-translate-y-0.5 transition-all"
            >
              <span className="font-mono text-xs text-apricot uppercase tracking-wider">
                {pillar.label}
              </span>
              <h3 className="font-headline text-xl font-bold text-sand group-hover:text-apricot transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-sand/75 text-pretty leading-relaxed">
                {pillar.description}
              </p>
            </a>
          ))}
        </div>
      </section>

      <p className="text-sm text-sand/75 text-pretty">
        Stop by today—see our{' '}
        <a
          href={PAGE_PATHS.contact}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
          className="text-apricot hover:underline underline-offset-4"
        >
          Muse Cafe Kalyan address and timings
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
          reserve your favorite table
        </a>
        .
      </p>
      <FaqSection
        id="about-faq"
        heading="Why choose Muse Cafe in Kalyan West?"
        items={PAGE_FAQS.about ?? []}
      />
    </div>
  );
}
