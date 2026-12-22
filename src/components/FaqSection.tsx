import type { FaqItem } from '../data/seoData';

interface FaqSectionProps {
  id: string;
  heading: string;
  items: FaqItem[];
}

export function FaqSection({ id, heading, items }: FaqSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="flex flex-col gap-5 border-t border-sand/15 pt-10"
    >
      <h2
        id={`${id}-heading`}
        className="font-headline text-2xl font-bold text-sand"
      >
        {heading}
      </h2>
      <div
        className={`grid grid-cols-1 gap-4 ${
          items.length === 1
            ? 'max-w-2xl'
            : items.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-3'
        }`}
      >
        {items.map((item) => (
          <article
            key={item.question}
            className="bg-surface rounded-2xl p-6 border border-sand/15 flex flex-col gap-2"
          >
            <h3 className="font-headline text-base font-bold text-apricot text-balance leading-snug">
              {item.question}
            </h3>
            <p className="text-sm text-sand/80 leading-relaxed text-pretty">
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
