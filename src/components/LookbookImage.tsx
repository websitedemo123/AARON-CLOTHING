import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface LookbookImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  fallbackColor?: string;
}

export function LookbookImage({
  src,
  alt,
  className = '',
  objectPosition = 'object-center',
  fallbackTitle,
  fallbackColor = '#27272A',
}: LookbookImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-neutral-100 text-neutral-600 px-6 text-center ${className}`}
        style={{
          backgroundImage: `radial-gradient(circle at 30% 20%, ${fallbackColor}18, transparent 60%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <Shirt className="w-8 h-8 mb-2 text-neutral-400" strokeWidth={1.25} />
        <span className="font-serif text-sm font-medium text-neutral-700">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`object-cover ${objectPosition} ${className}`}
    />
  );
}
