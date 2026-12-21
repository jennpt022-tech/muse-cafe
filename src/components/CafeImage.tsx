import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface CafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export function CafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Kafi House',
  eager = false,
}: CafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface via-charcoal to-[#3a251c] text-sand/75 ${className}`}
      >
        <Coffee className="h-8 w-8 text-apricot" strokeWidth={1.5} />
        <span className="font-headline text-sm tracking-wide text-sand/80">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
