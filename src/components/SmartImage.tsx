import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  scale?: number;
  filter?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = '50% 50%',
  scale = 1,
  filter,
  loading = 'lazy',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18181B] via-[#121215] to-[#0A0A0C] text-[#C9A45C]/70 ${className}`}
      >
        <Shirt className="h-8 w-8 stroke-[1.25] mb-2" aria-hidden="true" />
        <span className="text-xs text-[#A1A1A6] px-4 text-center">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        style={{
          objectPosition,
          transformOrigin: objectPosition,
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          filter,
        }}
      />
    </div>
  );
}
